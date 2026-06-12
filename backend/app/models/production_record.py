from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import Float
from sqlalchemy import String
from sqlalchemy import Date

from app.database.database import Base


class ProductionRecord(Base):
    __tablename__ = "production_records"

    id = Column(Integer, primary_key=True, index=True)

    record_id = Column(Integer, unique=True)

    production_date = Column(Date)

    work_order_no = Column(String)

    work_center_no = Column(String)

    work_center_name = Column(String)

    station_name = Column(String)

    stock_name = Column(String)

    shift = Column(Integer)

    availability = Column(Float)

    performance = Column(Float)

    quality = Column(Float)

    oee = Column(Float)

    working_time = Column(Float)

    downtime = Column(Float)

    planned_downtime = Column(Float)

    unplanned_downtime = Column(Float)

    production_qty = Column(Integer)

    scrap_qty = Column(Integer)

    status = Column(
        String,
        default="PENDING"
    )