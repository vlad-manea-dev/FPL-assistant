import requests
from typing import Dict, List, Any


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


if __name__ == "__main__":
    import sys
    if len(sys.argv) < 2:
        print("Usage: python -m backend.app.services.transfers <team_id>")
        sys.exit(1)

    team_id = int(sys.argv[1])
    team_info = fetch_user_team(team_id)

    print(f"\nTeam: {team_info['team_name']}")
    print(f"Manager: {team_info['manager_name']}")
    print(f"Gameweek: {team_info['current_event']}")
    print(f"Bank: £{team_info['bank']:.1f}m")
    print(f"Total Transfers: {team_info['total_transfers']}")
    print(f"\nSquad Player IDs ({len(team_info['squad_player_ids'])} players):")
    print(team_info['squad_player_ids'])