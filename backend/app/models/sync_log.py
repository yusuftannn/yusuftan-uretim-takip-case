from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import DateTime

from datetime import datetime

from app.database.database import Base


class SyncLog(Base):

    __tablename__ = "sync_logs"

    id = Column(
        Integer,
        primary_key=True
    )

    record_id = Column(Integer)

    status = Column(String)

    response = Column(String)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )