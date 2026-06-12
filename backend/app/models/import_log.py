from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import DateTime
from sqlalchemy import String

from datetime import datetime

from app.database.database import Base


class ImportLog(Base):

    __tablename__ = "import_logs"

    id = Column(
        Integer,
        primary_key=True
    )

    imported_rows = Column(
        Integer,
        default=0
    )

    inserted_rows = Column(
        Integer,
        default=0
    )

    updated_rows = Column(
        Integer,
        default=0
    )

    status = Column(
        String,
        default="SUCCESS"
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )