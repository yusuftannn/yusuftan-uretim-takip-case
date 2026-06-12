import pandas as pd

from app.core.column_mapping import COLUMN_MAPPING


class CsvImportService:

    @staticmethod
    def load_dataframe(file):

        encodings = [
            "utf-8",
            "utf-8-sig",
            "cp1254",
            "iso-8859-9",
            "latin1"
        ]

        df = None
        used_encoding = None

        for encoding in encodings:

            try:

                file.seek(0)

                df = pd.read_csv(
                    file,
                    encoding=encoding
                )

                used_encoding = encoding
                break

            except Exception:
                continue

        if df is None:
            raise Exception(
                "CSV dosyası okunamadı."
            )

        df.rename(
            columns=COLUMN_MAPPING,
            inplace=True
        )

        return df, used_encoding

    @staticmethod
    def preview(file):

        df, used_encoding = (
            CsvImportService.load_dataframe(
                file
            )
        )

        renamed_columns = []

        for old_name, new_name in COLUMN_MAPPING.items():

            if old_name != new_name:

                renamed_columns.append({
                    "old": old_name,
                    "new": new_name
                })

        return {
            "success": True,
            "encoding": used_encoding,
            "total_rows": len(df),
            "total_columns": len(df.columns),
            "columns": list(df.columns),
            "renamed_columns": renamed_columns,
            "preview": (
                df.head(10)
                .fillna("")
                .to_dict(orient="records")
            )
        }