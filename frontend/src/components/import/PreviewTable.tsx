type Props = {
  data: {
    preview: Record<string, unknown>[];
  } | null;
};

export default function PreviewTable({
  data,
}: Props) {
  if (!data?.preview?.length) {
    return null;
  }

  const columns =
    Object.keys(data.preview[0]);

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-xl font-semibold mb-4">
        CSV Önizleme
      </h2>

      <div className="overflow-auto">
        <table className="min-w-full border">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="border px-3 py-2 bg-gray-100 text-left"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.preview.map(
              (row, index) => (
                <tr key={index}>
                  {columns.map(
                    (column) => (
                      <td
                        key={column}
                        className="border px-3 py-2"
                      >
                        {String(
                          row[column] ?? ""
                        )}
                      </td>
                    )
                  )}
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}