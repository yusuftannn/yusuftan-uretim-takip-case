from app.models.import_log import ImportLog


class ImportLogRepository:

    @staticmethod
    def create(
        db,
        imported_rows,
        inserted_rows,
        updated_rows
    ):

        log = ImportLog(

            imported_rows=imported_rows,

            inserted_rows=inserted_rows,

            updated_rows=updated_rows
        )

        db.add(log)

        db.commit()

        return log

    @staticmethod
    def get_latest(db):

        return (
            db.query(ImportLog)
            .order_by(
                ImportLog.created_at.desc()
            )
            .first()
        )

    @staticmethod
    def get_all(db):

        return (
            db.query(ImportLog)
            .order_by(
                ImportLog.created_at.desc()
            )
            .all()
        )