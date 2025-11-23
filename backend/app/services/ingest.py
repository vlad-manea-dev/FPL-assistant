import requests
from backend.app.models import Session, Player, PlayerHistory

def fetch_data():
    session = Session()

    # Get rid of existing data in db
    print("getting rid of old data")
    session.query(PlayerHistory).delete()
    session.query(Player).delete()
    session.commit()

    # Fetch player data
    print("fetching player data")
    static_url = "https://fantasy.premierleague.com/api/bootstrap-static/"
    static_data = requests.get(static_url).json()

    for p in static_data['elements']:
        is_injured = p['status'] != 'a'

        cost_float = p['now_cost'] / 10.0

        player = Player(
            id=p['id'],
            web_name=p['web_name'],
            position_id=p['element_type'],
            team_id=p['team'],
            now_cost=cost_float,
            is_injured=is_injured,
            news=p['news'],
        )
        session.add(player)

    session.commit()
    print(f"Initialised {len(static_data['elements'])} players.")

    all_players = session.query(Player).all()

    print("Fetching player history")

    for i, p in enumerate(all_players):
        if i % 50 == 0:
            print(f"Processing player {i}/{len(all_players)}")

        try:
            url = f"https://fantasy.premierleague.com/api/element-summary/{p.id}/"
            resp = requests.get(url).json()

            history_list = resp.get('history', [])
            for h in history_list:
                history_entry = PlayerHistory(
                    player_id=p.id,
                    gameweek=h['round'],
                    total_points=h['total_points'],
                    minutes=h['minutes'],
                    goals=h['goals_scored'],
                    assists=h['assists']
                )
                session.add(history_entry)

            fixtures = resp.get('fixtures', [])
            next_3 = fixtures[:3]

            if next_3:
                total_diff = sum(f['difficulty'] for f in next_3)
                p.avg_fgd = total_diff / len(next_3)
            else:
                p.avg_fgd = 0.0

            # Calculate player score: avg(points_last5) * avg_fgd
            if history_list:
                last_5 = history_list[-5:]
                avg_points_last_5 = sum(h['total_points'] for h in last_5) / len(last_5)
                p.player_score = avg_points_last_5 * p.avg_fgd
            else:
                p.player_score = 0.0

        except Exception as e:
            print(f"Error fetching data for {p.web_name}: {e}")

    session.commit()
    print("--- Data Ingestion Complete ---")

if __name__ == "__main__":
    fetch_data()