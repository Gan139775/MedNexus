"""SQLite / SQLAlchemy database setup and initial tool catalog seeding."""

from datetime import datetime, timezone
from sqlalchemy import Column, DateTime, Integer, String, Text, create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from app.utils.config import settings

connect_args = {"check_same_thread": False} if settings.DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(settings.DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class ToolRecord(Base):
    __tablename__ = "tools"

    id = Column(String(64), primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    category = Column(String(120), nullable=False)
    website = Column(String(255), nullable=False)
    purpose = Column(String(255), nullable=False)
    short_description = Column(Text, nullable=False)
    demo_title = Column(String(160), nullable=False)


class DemoAuditLog(Base):
    __tablename__ = "demo_audit_logs"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    tool_id = Column(String(64), nullable=False, index=True)
    mode = Column(String(64), nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))


def init_db(seed_items: list[dict]) -> None:
    """Create database tables and ensure the five tools are seeded."""
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        for item in seed_items:
            existing = db.query(ToolRecord).filter(ToolRecord.id == item["id"]).first()
            if not existing:
                db.add(
                    ToolRecord(
                        id=item["id"],
                        name=item["name"],
                        category=item["category"],
                        website=item["website"],
                        purpose=item["purpose"],
                        short_description=item["short_description"],
                        demo_title=item["demo_title"],
                    )
                )
        db.commit()
    finally:
        db.close()


def log_demo_run(tool_id: str, mode: str) -> None:
    """Record an anonymized demo execution count (never stores patient/user inputs)."""
    db = SessionLocal()
    try:
        db.add(DemoAuditLog(tool_id=tool_id, mode=mode))
        db.commit()
    except Exception:
        db.rollback()
    finally:
        db.close()
