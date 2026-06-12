from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.services.csv_import_service import CsvImportService
from app.services.validation_service import ValidationService
from app.services.import_service import ImportService

from app.repositories.production_repository import (
    ProductionRepository
)
from app.services.sync_service import (
    SyncService
)
from app.repositories.import_log_repository import (
    ImportLogRepository
)

router = APIRouter(
    prefix="/import",
    tags=["Import"]
)

@router.post("/csv")
async def upload_csv(
    file: UploadFile = File(...)
):

    return CsvImportService.preview(
        file.file
    )

@router.post("/validate")
async def validate_csv(

    file: UploadFile = File(...)
):

    df, encoding = (
        CsvImportService.load_dataframe(
            file.file
        )
    )

    total_rows = len(df)

    validation_errors = []

    warning_count = 0
    error_count = 0

    # Satır bazlı validasyonlar
    for _, row in df.iterrows():

        row_errors = (
            ValidationService.validate_row(
                row.to_dict()
            )
        )

        for error in row_errors:

            if error["severity"] == "ERROR":
                error_count += 1

            if error["severity"] == "WARNING":
                warning_count += 1

        if row_errors:

            validation_errors.append({
                "record_id": int(row["record_id"]),
                "errors": row_errors
            })

    # Dataset bazlı validasyonlar
    duplicate_errors = (
        ValidationService.validate_duplicates(
            df
        )
    )

    validation_errors.extend(
        duplicate_errors
    )

    error_count += len(duplicate_errors)

    return {
        "success": True,
        "encoding": encoding,
        "total_rows": total_rows,
        "invalid_rows": len(validation_errors),
        "valid_rows": total_rows - len(validation_errors),
        "error_count": error_count,
        "warning_count": warning_count,
        "errors": validation_errors[:50]
    }

@router.post("/save")
async def save_csv(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    df, encoding = (
        CsvImportService.load_dataframe(
            file.file
        )
    )

    records = (
        ImportService.dataframe_to_records(
            df
        )
    )

    existing_ids = (
        ProductionRepository
        .get_existing_record_ids(db)
    )

    new_records = [

        record

        for record in records

        if record.record_id
        not in existing_ids
    ]

    skipped_rows = (
        len(records)
        - len(new_records)
    )

    if new_records:

        ProductionRepository.bulk_insert(
            db,
            new_records
        )

    return {
        "success": True,
        "imported_rows":
            len(new_records),

        "skipped_rows":
            skipped_rows,

        "message":
            f"{len(new_records)} kayıt eklendi, "
            f"{skipped_rows} kayıt atlandı."
    }

@router.post("/sync")
async def sync_data(
    db: Session = Depends(get_db)
):

    return await SyncService.sync_records(
        db
    )

@router.get("/history")
def get_import_history(

    db: Session = Depends(get_db)
):

    rows = (
        ImportLogRepository
        .get_all(db)
    )

    return [

        {
            "id": row.id,

            "imported_rows":
            row.imported_rows,

            "inserted_rows":
            row.inserted_rows,

            "updated_rows":
            row.updated_rows,

            "status":
            row.status,

            "created_at":
            row.created_at
        }

        for row in rows
    ]