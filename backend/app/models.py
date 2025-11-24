from sqlalchemy import create_engine, Column, Integer, String, Float, ForeignKey, Boolean, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker, relationship

Base = declarative_base()

class Player(Base):
    __tablename__ = "players"
    id = Column(Integer, primary_key=True)
    web_name = Column(String)
    position_id = Column(Integer)
    team_id = Column(Integer)
    now_cost = Column(Float)
    avg_fgd = Column(Float, default=3.0) # future game difficulty
    player_score = Column(Float, default=0) # avg(points_last5) * avg_fgd
    is_injured = Column(Boolean, default=False)
    news = Column(String)

    form = Column(Float)
    points_per_game = Column(Float)
    ict_index = Column(Float)
    influence = Column(Float)
    creativity = Column(Float)
    threat = Column(Float)
    expected_goals_per_90 = Column(Float)
    expected_assists_per_90 = Column(Float)
    expected_goals_conceded_per_90 = Column(Float)
    selected_by_percent = Column(Float)
    total_points = Column(Integer)
    minutes = Column(Integer)
    starts = Column(Integer)
    cost_change_start = Column(Integer)

    ml_score = Column(Float, default=0.0)
    ml_score_updated = Column(DateTime)

    history = relationship("PlayerHistory", back_populates="player")

class PlayerHistory(Base):
    __tablename__ = "player_history"
    id = Column(Integer, primary_key=True)
    player_id = Column(Integer, ForeignKey("players.id"))
    gameweek = Column(Integer)
    total_points = Column(Integer)
    minutes = Column(Integer)
    goals = Column(Integer)
    assists = Column(Integer)
    opponent_team = Column(Integer)
    was_home = Column(Boolean)
    influence = Column(Float)
    creativity = Column(Float)
    threat = Column(Float)
    ict_index = Column(Float)
    bps = Column(Integer)
    expected_goals = Column(Float)
    expected_assists = Column(Float)
    expected_goal_involvements = Column(Float)
    clean_sheets = Column(Integer)
    goals_conceded = Column(Integer)
    bonus = Column(Integer)
    saves = Column(Integer)
    player = relationship("Player", back_populates="history")

class Team(Base):
    __tablename__ = "teams"
    id = Column(Integer, primary_key=True)
    name = Column(String)
    short_name = Column(String)
    strength_overall_home = Column(Integer)
    strength_overall_away = Column(Integer)
    strength_attack_home = Column(Integer)
    strength_attack_away = Column(Integer)
    strength_defence_home = Column(Integer)
    strength_defence_away = Column(Integer)

engine = create_engine("sqlite:///fpl.db")
Base.metadata.create_all(engine)
Session = sessionmaker(bind=engine)