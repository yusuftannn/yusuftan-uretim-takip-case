import { useMemo, useState } from "react";

type RecordItem = {
  record_id: number;

  date: string;

  station: string;

  stock: string;

  shift: number;

  oee: number;

  production_qty: number;
};

type Props = {
  data: RecordItem[];
};

const PAGE_SIZE = 10;

export default function RecordsTable({ data }: Props) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(data.length / PAGE_SIZE);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;

    const end = start + PAGE_SIZE;

    return data.slice(start, end);
  }, [data, page]);

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left">ID</th>

              <th className="px-4 py-3 text-left">Date</th>

              <th className="px-4 py-3 text-left">Station</th>

              <th className="px-4 py-3 text-left">Stock</th>

              <th className="px-4 py-3 text-left">Shift</th>

              <th className="px-4 py-3 text-left">OEE</th>

              <th className="px-4 py-3 text-left">Production</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.record_id} className="border-b hover:bg-slate-50">
                <td className="px-4 py-3">{item.record_id}</td>

                <td className="px-4 py-3">{item.date}</td>

                <td className="px-4 py-3">{item.station}</td>

                <td className="px-4 py-3">
                  {item.stock === "nan" ? "-" : item.stock}
                </td>

                <td className="px-4 py-3">{item.shift}</td>

                <td className="px-4 py-3">{item.oee}</td>

                <td className="px-4 py-3">{item.production_qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-4 py-3 border-t">
        <span className="text-sm text-gray-500">
          Page {page} / {totalPages || 1}
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="px-3 py-2 rounded-lg border disabled:opacity-50"
          >
            Previous
          </button>

          <button
            onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={page === totalPages}
            className="px-3 py-2 rounded-lg border disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
