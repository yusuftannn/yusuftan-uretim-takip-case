from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.services.dashboard_service import (
    DashboardService
)
from typing import Optional

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/summary")
async def get_summary(
    db: Session = Depends(get_db)
):

    return DashboardService.get_summary(
        db
    )

@router.get("/max-values")
async def get_max_values(
    db: Session = Depends(get_db)
):

    return DashboardService.get_max_values(
        db
    )

@router.get("/top-oee")
async def get_top_oee(
    db: Session = Depends(get_db)
):

    return DashboardService.get_top_oee(
        db
    )

@router.get("/record/{record_id}")
async def get_record(
    record_id: int,
    db: Session = Depends(get_db)
):

    return DashboardService.get_record_by_id(
        db,
        record_id
    )

@router.get("/abnormal-records")
async def get_abnormal_records(
    db: Session = Depends(get_db)
):

    return DashboardService.get_abnormal_records(
        db
    )

@router.get("/oee-trend")
async def get_oee_trend(
    db: Session = Depends(get_db)
):

    return DashboardService.get_oee_trend(
        db
    )

@router.get("/work-centers")
async def get_work_centers(
    db: Session = Depends(get_db)
):

    return DashboardService.get_work_centers(
        db
    )

@router.get("/top-loss-machines")
async def get_top_loss_machines(
    db: Session = Depends(get_db)
):

    return DashboardService.get_top_loss_machines(
        db
    )

@router.get("/shift-performance")
async def shift_performance(
    db: Session = Depends(get_db)
):

    return (
        DashboardService
        .get_shift_performance(db)
    )

@router.get("/records")
async def get_records(

    start_date: Optional[str] = None,
    end_date: Optional[str] = None,

    shift: Optional[int] = None,

    station: Optional[str] = None,

    stock: Optional[str] = None,

    oee_min: Optional[float] = None,
    oee_max: Optional[float] = None,

    db: Session = Depends(get_db)
):

    return DashboardService.get_records(
        db,
        start_date,
        end_date,
        shift,
        station,
        stock,
        oee_min,
        oee_max
    )

@router.get("/last-import")
async def get_last_import(

    db: Session = Depends(get_db)
):

    return (
        DashboardService
        .get_last_import(db)
    )

@router.get("/quality-distribution")
async def quality_distribution(
    db: Session = Depends(get_db)
):

    return (
        DashboardService
        .get_quality_distribution(db)
    )
