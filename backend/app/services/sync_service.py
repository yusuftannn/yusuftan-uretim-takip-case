import os
import httpx

from app.models.sync_log import SyncLog
from app.models.production_record import (
    ProductionRecord
)


class SyncService:

    @staticmethod
    async def sync_records(db):

        records = (
            db.query(
                ProductionRecord
            )
            .filter(
                ProductionRecord.status
                == "IMPORTED"
            )
            .all()
        )

        success_count = 0
        failed_count = 0

        for record in records:

            payload = {
                "oe_value": record.oee,
                "machine_count": 1,
                "shift": record.shift,
                "total_production_units":
                    record.production_qty,
                "production_date":
                    str(record.production_date)
            }

            try:

                async with httpx.AsyncClient() as client:

                    response = await client.post(
                        os.getenv(
                            "TARGET_API_URL"
                        ),
                        headers={
                            "X-Production-Key":
                            os.getenv(
                                "PRODUCTION_API_KEY"
                            )
                        },
                        json=payload
                    )

                if response.status_code == 200:

                    success_count += 1

                    record.status = "SYNCED"

                    db.add(
                        SyncLog(
                            record_id=record.record_id,
                            status="SUCCESS",
                            response=response.text
                        )
                    )

                else:

                    failed_count += 1

                    db.add(
                        SyncLog(
                            record_id=record.record_id,
                            status="FAILED",
                            response=response.text
                        )
                    )

            except Exception as e:

                failed_count += 1

                db.add(
                    SyncLog(
                        record_id=record.record_id,
                        status="FAILED",
                        response=str(e)
                    )
                )

        db.commit()

        return {
            "success_count":
            success_count,

            "failed_count":
            failed_count
        }