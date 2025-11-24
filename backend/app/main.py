from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.services.transfers import fetch_user_team, suggest_transfers

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/transfers/{team_id}")
def get_transfers(team_id: int):
    team_info = fetch_user_team(team_id)
    suggestions = suggest_transfers(team_info['squad_player_ids'], team_info['bank'])
    return {
        "team_name": team_info['team_name'],
        "manager_name": team_info['manager_name'],
        "bank": team_info['bank'],
        "suggestions": suggestions
    }
