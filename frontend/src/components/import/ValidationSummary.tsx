import type { ValidationResponse } from "../../types/import.types";

type Props = {
  data: ValidationResponse | null;
};

export default function ValidationSummary({
  data,
}: Props) {
  if (!data) return null;

  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded shadow">
        <p className="text-sm text-gray-500">
          Toplam Satır
        </p>
        <h2 className="text-2xl font-bold">
          {data.total_rows}
        </h2>
      </div>

      <div className="bg-green-100 p-4 rounded">
        <p className="text-sm">
          Geçerli
        </p>
        <h2 className="text-2xl font-bold">
          {data.valid_rows}
        </h2>
      </div>

      <div className="bg-red-100 p-4 rounded">
        <p className="text-sm">
          Hatalı
        </p>
        <h2 className="text-2xl font-bold">
          {data.invalid_rows}
        </h2>
      </div>

      <div className="bg-yellow-100 p-4 rounded">
        <p className="text-sm">
          Uyarı
        </p>
        <h2 className="text-2xl font-bold">
          {data.warning_count}
        </h2>
      </div>
    </div>
  );
}