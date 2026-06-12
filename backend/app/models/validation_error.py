from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import DateTime

from datetime import datetime

from app.database.database import Base


class ValidationError(Base):
    __tablename__ = "validation_errors"

    id = Column(Integer, primary_key=True)

    record_id = Column(Integer)

    error_code = Column(String)

    field_name = Column(String)

    message = Column(String)

    severity = Column(String)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )