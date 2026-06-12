from datetime import datetime

from app.models.production_record import ProductionRecord


class ImportService:

    @staticmethod
    def dataframe_to_records(df):

        records = []

        for _, row in df.iterrows():

            try:

                production_date = datetime.strptime(
                    str(row["Tarih"]),
                    "%m/%d/%Y"
                ).date()

            except Exception:

                production_date = None

            record = ProductionRecord(

                record_id=int(row["record_id"]),

                production_date=production_date,

                work_order_no=str(
                    row["İş Emri No"]
                ),

                work_center_no=str(
                    row["İş Merkezi No"]
                ),

                work_center_name=str(
                    row["İşmerkezi Adı"]
                ),

               station_name=(
                    None
                    if str(row["İş İstasyon Adı"]) == "nan"
                    else str(row["İş İstasyon Adı"])
                ),

                stock_name=(
                    None
                    if str(row["Stok Adı"]) == "nan"
                    else str(row["Stok Adı"])
                ),

                shift=int(
                    row["Vardiya"]
                ) if str(row["Vardiya"]) != "nan"
                else None,

                availability=float(
                    row["A (Kullanılırlık)"]
                ),

                performance=float(
                    row["P (Performans)"]
                ),

                quality=float(
                    row["Q (Kalite)"]
                ),

                oee=float(
                    row["OEE"]
                ),

                working_time=float(
                    row["Çalışma Süresi"]
                ),

                downtime=float(
                    row["Duruş Süresi"]
                ),

                planned_downtime=float(
                    row["Planlı Duruş Süresi"]
                ),

                unplanned_downtime=float(
                    row["Plansız Duruş Süresi"]
                ),

                production_qty=int(
                    row["Üretilen Miktar"]
                ),

                scrap_qty=int(
                    row["Hatalı Üretilen Miktar"]
                ),

                status="IMPORTED"
            )

            records.append(record)

        return records