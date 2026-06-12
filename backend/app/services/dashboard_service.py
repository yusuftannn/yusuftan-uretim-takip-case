from app.repositories.dashboard_repository import (
    DashboardRepository
)
from datetime import datetime

from app.repositories.import_log_repository import (
    ImportLogRepository
)

class DashboardService:

    @staticmethod
    def get_summary(db):

        result = (
            DashboardRepository.get_summary(
                db
            )
        )

        return {
        "total_records":
        result[0] or 0,

        "total_production":
        result[1] or 0,

        "total_scrap":
        result[2] or 0,

        "total_downtime":
        round(result[3] or 0, 2),

        "avg_oee":
        round(result[4] or 0, 2),

        "avg_availability":
        round(result[5] or 0, 2),

        "avg_performance":
        round(result[6] or 0, 2),

        "avg_quality":
        round(result[7] or 0, 2)
    }

    @staticmethod
    def get_max_values(db):

        result = (
            DashboardRepository.get_max_values(
                db
            )
        )

        return {

            "max_oee":
            round(result[0] or 0, 2),

            "max_performance":
            round(result[1] or 0, 2),

            "max_availability":
            round(result[2] or 0, 2),

            "max_quality":
            round(result[3] or 0, 2)
        }
    
    @staticmethod
    def get_top_oee(db):

        rows = (
            DashboardRepository.get_top_oee(
                db
            )
        )

        return [
            {
                "record_id": row.record_id,
                "oee": row.oee,
                "performance": row.performance,
                "stock_name": row.stock_name
            }
            for row in rows
        ]
    
    @staticmethod
    def get_record_by_id(
        db,
        record_id
    ):

        row = (
            DashboardRepository
            .get_record_by_id(
                db,
                record_id
            )
        )

        return {
            "record_id": row.record_id,
            "oee": row.oee,
            "performance": row.performance,
            "availability": row.availability,
            "quality": row.quality,
            "working_time": row.working_time,
            "production_qty": row.production_qty
        }
    
    @staticmethod
    def get_abnormal_records(db):

        rows = (
            DashboardRepository
            .get_abnormal_records(db)
        )

        return [
            {
                "record_id": row.record_id,
                "performance": row.performance,
                "oee": row.oee,
                "production_qty": row.production_qty,
                "working_time": row.working_time
            }
            for row in rows
        ]
    
    @staticmethod
    def get_oee_trend(db):

        rows = (
            DashboardRepository
            .get_oee_trend(db)
        )

        return [

            {
                "date":
                row.production_date,

                "avg_oee":
                round(
                    row.avg_oee,
                    2
                )
            }

            for row in rows
        ]
    
    @staticmethod
    def get_work_centers(db):

        rows = (
            DashboardRepository
            .get_work_centers(db)
        )

        return [

            {
                "work_center":
                row.work_center_name,

                "avg_oee":
                round(
                    row.avg_oee or 0,
                    2
                ),

                "production_qty":
                row.production_qty or 0,

                "scrap_qty":
                row.scrap_qty or 0
            }

            for row in rows
        ]
    
    @staticmethod
    def get_top_loss_machines(db):

        rows = (
            DashboardRepository
            .get_top_loss_machines(db)
        )

        return [

            {
                "station_name":
                row.station_name,

                "unplanned_downtime":
                round(
                    row.total_unplanned_downtime or 0,
                    2
                )
            }

            for row in rows
        ]
    
    @staticmethod
    def get_shift_performance(db):

        rows = (
            DashboardRepository
            .get_shift_performance(db)
        )

        return [

            {
                "shift": row.shift,
                "avg_oee": round(
                    row.avg_oee,
                    2
                )
            }

            for row in rows
        ]
    
    @staticmethod
    def get_records(
        db,
        start_date=None,
        end_date=None,
        shift=None,
        station=None,
        stock=None,
        oee_min=None,
        oee_max=None
    ):

        if start_date:
            start_date = (
                datetime.strptime(
                    start_date,
                    "%Y-%m-%d"
                ).date()
            )

        if end_date:
            end_date = (
                datetime.strptime(
                    end_date,
                    "%Y-%m-%d"
                ).date()
            )

        rows = (
            DashboardRepository.get_records(
                db,
                start_date,
                end_date,
                shift,
                station,
                stock,
                oee_min,
                oee_max
            )
        )

        return [
            {
                "record_id": row.record_id,
                "date": row.production_date,
                "station": row.station_name,
                "stock": row.stock_name,
                "shift": row.shift,
                "oee": row.oee,
                "production_qty": row.production_qty
            }
            for row in rows
        ]

    @staticmethod
    def get_last_import(db):

        log = (
            ImportLogRepository
            .get_latest(db)
        )

        if not log:
            return None

        return {

            "imported_rows":
            log.imported_rows,

            "inserted_rows":
            log.inserted_rows,

            "updated_rows":
            log.updated_rows,

            "created_at":
            log.created_at
        }
    
    @staticmethod
    def get_quality_distribution(db):

        return (
            DashboardRepository
            .get_quality_distribution(db)
        )