import requests
from typing import Dict, List, Any
from collections import Counter
from backend.app.models import Session, Player


def fetch_user_team(team_id: int) -> Dict[str, Any]:
    entry_url = f"https://fantasy.premierleague.com/api/entry/{team_id}/"
    try:
        entry_response = requests.get(entry_url)
        entry_response.raise_for_status()
        entry_data = entry_response.json()
    except requests.exceptions.RequestException as e:
        raise Exception(f"Failed to fetch team data for team ID {team_id}: {e}")

    current_event = entry_data.get('current_event')
    if not current_event:
        static_data = requests.get("https://fantasy.premierleague.com/api/bootstrap-static/").json()
        current_event = next((e['id'] for e in static_data.get('events', []) if e['is_current']), None)
        if not current_event:
            raise Exception("Could not determine current gameweek")

    picks_url = f"https://fantasy.premierleague.com/api/entry/{team_id}/event/{current_event}/picks/"
    try:
        picks_response = requests.get(picks_url)
        picks_response.raise_for_status()
        picks_data = picks_response.json()
    except requests.exceptions.RequestException as e:
        raise Exception(f"Failed to fetch squad data for team ID {team_id}: {e}")

    squad_player_ids = [pick['element'] for pick in picks_data.get('picks', [])]

    return {
        'manager_name': f"{entry_data.get('player_first_name', '')} {entry_data.get('player_last_name', '')}",
        'team_name': entry_data.get('name', ''),
        'current_event': current_event,
        'bank': entry_data.get('last_deadline_bank', 0) / 10.0,
        'total_transfers': entry_data.get('total_transfers', 0),
        'squad_player_ids': squad_player_ids
    }


def enrich_squad_with_db_data(player_ids: List[int]) -> List[Dict[str, Any]]:
    session = Session()
    players = session.query(Player).filter(Player.id.in_(player_ids)).all()
    return [{
        'player_id': p.id,
        'web_name': p.web_name,
        'position_id': p.position_id,
        'team_id': p.team_id,
        'now_cost': p.now_cost,
        'player_score': p.player_score,
        'is_injured': p.is_injured
    } for p in players]


def suggest_transfers(team_ids: List[int], bank: float = 0.0, max_transfers: int = 10) -> List[Dict[str, Any]]:
    session = Session()
    team = session.query(Player).filter(Player.id.in_(team_ids)).all()
    transfers = []
    for out_player in team:
        budget = bank + out_player.now_cost
        team_counts = Counter(p.team_id for p in team if p.id != out_player.id)
        candidates = session.query(Player).filter(
            Player.position_id == out_player.position_id,
            Player.now_cost <= budget,
            Player.id.notin_(team_ids),
            Player.is_injured == False
        ).all()
        for in_player in candidates:
            if team_counts[in_player.team_id] >= 3:
                continue
            transfers.append({
                "out": {"id": out_player.id, "name": out_player.web_name, "cost": out_player.now_cost, "score": out_player.player_score},
                "in": {"id": in_player.id, "name": in_player.web_name, "cost": in_player.now_cost, "score": in_player.player_score},
                "improvement": in_player.player_score - out_player.player_score
            })
    return sorted(transfers, key=lambda x: x["improvement"], reverse=True)[:max_transfers]


if __name__ == "__main__":
    import sys
    if len(sys.argv) < 2:
        print("Usage: python -m backend.app.services.transfers <team_id>")
        sys.exit(1)

    team_id = int(sys.argv[1])
    team_info = fetch_user_team(team_id)
    squad = enrich_squad_with_db_data(team_info['squad_player_ids'])

    print(f"\nTeam: {team_info['team_name']}")
    print(f"Manager: {team_info['manager_name']}")
    print(f"Gameweek: {team_info['current_event']}")
    print(f"Bank: £{team_info['bank']:.1f}m")
    print(f"Total Transfers: {team_info['total_transfers']}")
    print(f"\nSquad ({len(squad)} players):")
    for p in squad:
        injury = " [INJURED]" if p['is_injured'] else ""
        position = ['', 'GK', 'DEF', 'MID', 'FWD'][p['position_id']]
        print(f"  {p['web_name']} ({position}) - £{p['now_cost']:.1f}m - Score: {p['player_score']:.1f}{injury}")