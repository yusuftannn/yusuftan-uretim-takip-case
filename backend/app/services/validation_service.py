class ValidationService:

    @staticmethod
    def validate_row(row):

        errors = []

        errors.extend(
            ValidationService.validate_shift(row)
        )

        errors.extend(
            ValidationService.validate_production(row)
        )

        errors.extend(
            ValidationService.validate_oee_limits(row)
        )

        errors.extend(
            ValidationService.validate_oee_formula(row)
        )

        errors.extend(
            ValidationService
            .validate_working_time(row)
        )
        
        errors.extend(
            ValidationService
            .validate_performance(row)
        )

        return errors

    @staticmethod
    def validate_shift(row):

        errors = []

        shift = row.get("Vardiya")

        if shift not in [1, 2, 3]:

            errors.append({
                "error_code": "INVALID_SHIFT",
                "field_name": "Vardiya",
                "severity": "ERROR",
                "message": f"Geçersiz vardiya ({shift})"
            })

        return errors

    @staticmethod
    def validate_production(row):

        errors = []

        production = row.get(
            "Üretilen Miktar", 0
        )

        scrap = row.get(
            "Hatalı Üretilen Miktar", 0
        )

        try:
            production = float(production)
            scrap = float(scrap)
        except:
            return errors

        if production < 0:

            errors.append({
                "error_code": "NEGATIVE_PRODUCTION",
                "field_name": "Üretilen Miktar",
                "severity": "ERROR",
                "message": f"Negatif üretim ({production})"
            })

        if scrap > production:

            errors.append({
                "error_code": "SCRAP_GREATER_THAN_PRODUCTION",
                "field_name": "Hatalı Üretilen Miktar",
                "severity": "ERROR",
                "message": f"Fire ({scrap}) üretimden ({production}) büyük"
            })

        return errors

    @staticmethod
    def validate_oee_limits(row):

        errors = []

        oee = row.get("OEE", 0)

        try:
            oee = float(oee)
        except:
            return errors

        if oee > 100:

            errors.append({
                "error_code": "OEE_OVER_100",
                "field_name": "OEE",
                "severity": "WARNING",
                "message": f"OEE değeri 100'den büyük ({oee})"
            })

        if oee < 0:

            errors.append({
                "error_code": "OEE_NEGATIVE",
                "field_name": "OEE",
                "severity": "ERROR",
                "message": f"OEE negatif ({oee})"
            })

        return errors

    @staticmethod
    def validate_oee_formula(row):


        errors = []

        try:

            availability = float(
                row.get("A (Kullanılırlık)", 0)
            )

            performance = float(
                row.get("P (Performans)", 0)
            )

            quality = float(
                row.get("Q (Kalite)", 0)
            )

            oee = float(
                row.get("OEE", 0)
            )

            expected_oee = (
                availability *
                performance *
                quality
            ) / 10000

            difference = abs(
                expected_oee - oee
            )

            if difference > 1:

                errors.append({
                    "error_code": "OEE_FORMULA_MISMATCH",
                    "field_name": "OEE",
                    "severity": "ERROR",
                    "message": (
                        f"Beklenen OEE: "
                        f"{round(expected_oee,2)}, "
                        f"mevcut OEE: {oee}"
                    )
                })

        except Exception:
            pass

        return errors
    
    @staticmethod
    def validate_duplicates(df):

        duplicate_errors = []

        duplicated_rows = df[
            df.duplicated(
                subset=["record_id"],
                keep=False
            )
        ]

        for _, row in duplicated_rows.iterrows():

            duplicate_errors.append({
                "record_id": int(row["record_id"]),
                "errors": [
                    {
                        "error_code": "DUPLICATE_RECORD_ID",
                        "field_name": "record_id",
                        "severity": "ERROR",
                        "message":
                        f"Tekrarlanan record_id ({row['record_id']})"
                    }
                ]
            })

        return duplicate_errors
    
    @staticmethod
    def validate_working_time(row):

        errors = []

        working_time = row.get(
            "Çalışma Süresi",
            0
        )

        try:

            working_time = float(
                working_time
            )

            if (
                working_time > 0
                and
                working_time < 1
            ):

                errors.append({
                    "error_code":
                    "ABNORMAL_WORKING_TIME",

                    "field_name":
                    "Çalışma Süresi",

                    "severity":
                    "WARNING",

                    "message":
                    f"Çalışma süresi çok düşük ({working_time})"
                })

        except:
            pass

        return errors
    
    @staticmethod
    def validate_performance(row):

        errors = []

        performance = row.get(
            "P (Performans)",
            0
        )

        try:

            performance = float(
                performance
            )

            if performance > 200:

                errors.append({
                    "error_code":
                    "ABNORMAL_PERFORMANCE",

                    "field_name":
                    "P (Performans)",

                    "severity":
                    "WARNING",

                    "message":
                    f"Performans çok yüksek ({performance})"
                })

        except:
            pass

        return errors