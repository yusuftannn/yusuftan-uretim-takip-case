type ValidationError = {
  record_id: number;
  errors: {
    error_code: string;
    message: string;
    severity: string;
  }[];
};

type Props = {
  data: ValidationError[];
};

export default function ValidationTable(
  { data }: Props
) {
  return (
    <div className="bg-white p-4 rounded-xl">
      <h2>Validation Report</h2>

      <table className="w-full mt-4">

        <thead>
          <tr>
            <th>Record</th>
            <th>Error</th>
            <th>Severity</th>
          </tr>
        </thead>

        <tbody>

          {data.map((item) =>
            item.errors.map((err) => (

              <tr
                key={
                  `${item.record_id}-${err.error_code}`
                }
              >
                <td>{item.record_id}</td>
                <td>{err.message}</td>
                <td>{err.severity}</td>
              </tr>

            ))
          )}

        </tbody>

      </table>
    </div>
  );
}