from sqlalchemy import create_engine, Column, Integer, String, Float, ForeignKey, Boolean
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
    predicted_points = Column(Float, default=0) # avg(points_last5) * avg_fgd
    is_injured = Column(Boolean, default=False)
    news = Column(String)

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

    player = relationship("Player", back_populates="history")

engine = create_engine("sqlite:///fpl.db")
Base.metadata.create_all(engine)
Session = sessionmaker(bind=engine)