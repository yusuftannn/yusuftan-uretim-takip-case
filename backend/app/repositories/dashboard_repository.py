from sqlalchemy import func

from app.models.production_record import (
    ProductionRecord
)


class DashboardRepository:

    @staticmethod
    def get_summary(db):

        return db.query(

            func.count(
                ProductionRecord.id
            ),

            func.sum(
                ProductionRecord.production_qty
            ),

            func.sum(
                ProductionRecord.scrap_qty
            ),
            func.sum(
                ProductionRecord.downtime
            ),

            func.avg(
                ProductionRecord.oee
            ).filter(
                ProductionRecord.oee <= 100
            ),

            func.avg(
                ProductionRecord.availability
            ),

            func.avg(
                ProductionRecord.performance
            ).filter(
                ProductionRecord.performance <= 200
            ),

            func.avg(
                ProductionRecord.quality
            )

        ).first()

    @staticmethod
    def get_max_values(db):

        return db.query(

            func.max(
                ProductionRecord.oee
            ),

            func.max(
                ProductionRecord.performance
            ),

            func.max(
                ProductionRecord.availability
            ),

            func.max(
                ProductionRecord.quality
            )

        ).first()
    
    @staticmethod
    def get_top_oee(db):

        return (
            db.query(
                ProductionRecord.record_id,
                ProductionRecord.oee,
                ProductionRecord.performance,
                ProductionRecord.stock_name
            )
            .order_by(
                ProductionRecord.oee.desc()
            )
            .limit(20)
            .all()
        )
    
    @staticmethod
    def get_record_by_id(
        db,
        record_id
    ):

        return (
            db.query(
                ProductionRecord
            )
            .filter(
                ProductionRecord.record_id
                == record_id
            )
            .first()
        )
   
    @staticmethod
    def get_abnormal_records(db):

        return (
            db.query(
                ProductionRecord.record_id,
                ProductionRecord.performance,
                ProductionRecord.oee,
                ProductionRecord.production_qty,
                ProductionRecord.working_time
            )
            .filter(
                ProductionRecord.performance > 1000
            )
            .limit(20)
            .all()
        )
    
    @staticmethod
    def get_oee_trend(db):

        return (

            db.query(

                ProductionRecord.production_date,

                func.avg(
                    ProductionRecord.oee
                ).label("avg_oee")

            )

            .filter(
                ProductionRecord.oee <= 100
            )

            .group_by(
                ProductionRecord.production_date
            )

            .order_by(
                ProductionRecord.production_date
            )

            .all()
        )
    
    @staticmethod
    def get_work_centers(db):

        return (

            db.query(

                ProductionRecord.work_center_name,

                func.avg(
                    ProductionRecord.oee
                ).filter(
                    ProductionRecord.oee <= 100
                ).label("avg_oee"),

                func.sum(
                    ProductionRecord.production_qty
                ).label("production_qty"),

                func.sum(
                    ProductionRecord.scrap_qty
                ).label("scrap_qty")

            )

            .group_by(
                ProductionRecord.work_center_name
            )

            .all()
        )
    
    @staticmethod
    def get_top_loss_machines(db):

        return (

            db.query(

                ProductionRecord.station_name,

                func.sum(
                    ProductionRecord.unplanned_downtime
                ).label(
                    "total_unplanned_downtime"
                )

            )

            .filter(
                ProductionRecord.station_name.isnot(None),
                ProductionRecord.station_name != "nan"
            )

            .group_by(
                ProductionRecord.station_name
            )

            .order_by(
                func.sum(
                    ProductionRecord.unplanned_downtime
                ).desc()
            )

            .limit(10)

            .all()
        )
    
    @staticmethod
    def get_shift_performance(db):

        return (

            db.query(

                ProductionRecord.shift,

                func.avg(
                    ProductionRecord.oee
                ).label(
                    "avg_oee"
                )

            )

            .filter(
                ProductionRecord.oee <= 100
            )

            .group_by(
                ProductionRecord.shift
            )

            .all()

        )
    
    @staticmethod
    def get_records(
        db,
        start_date=None,
        end_date=None,
        shift=None,
        station=None,
        stock=None,
        oee_min=None,
        oee_max=None,
        has_issue=None
    ):

        query = db.query(
            ProductionRecord
        )

        if start_date:
            query = query.filter(
                ProductionRecord.production_date
                >= start_date
            )

        if end_date:
            query = query.filter(
                ProductionRecord.production_date
                <= end_date
            )

        if shift:
            query = query.filter(
                ProductionRecord.shift == shift
            )

        if station:
            query = query.filter(
                ProductionRecord.station_name
                == station
            )

        if stock:
            query = query.filter(
                ProductionRecord.stock_name
                .contains(stock)
            )

        if oee_min:
            query = query.filter(
                ProductionRecord.oee >= oee_min
            )

        if oee_max:
            query = query.filter(
                ProductionRecord.oee <= oee_max
            )

        if has_issue:

            query = query.filter(

                (ProductionRecord.oee > 100)

                |

                (ProductionRecord.performance > 200)

                |

                (
                    ProductionRecord.scrap_qty
                    >
                    ProductionRecord.production_qty
                )
            )

        return (
            query
            .limit(500)
            .all()
        )
    
    @staticmethod
    def get_quality_distribution(db):

        low = (
            db.query(ProductionRecord)
            .filter(ProductionRecord.quality < 50)
            .count()
        )

        medium = (
            db.query(ProductionRecord)
            .filter(
                ProductionRecord.quality >= 50,
                ProductionRecord.quality < 90
            )
            .count()
        )

        high = (
            db.query(ProductionRecord)
            .filter(ProductionRecord.quality >= 90)
            .count()
        )

        return {
            "low": low,
            "medium": medium,
            "high": high
        }