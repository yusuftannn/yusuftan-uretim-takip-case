from sqlalchemy.orm import Session

from app.models.production_record import ProductionRecord


class ProductionRepository:

    @staticmethod
    def bulk_insert(
        db: Session,
        records: list
    ):
        db.bulk_save_objects(records)

        db.commit()

    @staticmethod
    def find_by_record_id(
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
    def sync_records(
        db,
        records
    ):
        inserted = 0
        updated = 0

        for record in records:

            existing = (
                ProductionRepository
                .find_by_record_id(
                    db,
                    record.record_id
                )
            )

            if existing:

                existing.production_date = (
                    record.production_date
                )

                existing.shift = (
                    record.shift
                )

                existing.oee = (
                    record.oee
                )

                existing.production_qty = (
                    record.production_qty
                )

                existing.scrap_qty = (
                    record.scrap_qty
                )

                existing.performance = (
                    record.performance
                )

                existing.availability = (
                    record.availability
                )

                existing.quality = (
                    record.quality
                )

                existing.station_name = (
                    record.station_name
                )

                existing.stock_name = (
                    record.stock_name
                )

                updated += 1

            else:

                db.add(record)

                inserted += 1

        db.commit()

        return {
            "inserted": inserted,
            "updated": updated
        }
    
    @staticmethod
    def get_existing_record_ids(db):

        result = (
            db.query(
                ProductionRecord.record_id
            )
            .all()
        )

        return {
            row[0]
            for row in result
        }