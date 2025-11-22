import requests
import time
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
            name=p['web_name'],
            position_id=p['element_type'],
            team_id=p['team'],
            now_cost=cost_float,
            is_injured=is_injured,
            news=p['news'],
        )
        session.add(player)

    session.commit()
    print(f"Initialised {len(static_data['elements'])} players.")

