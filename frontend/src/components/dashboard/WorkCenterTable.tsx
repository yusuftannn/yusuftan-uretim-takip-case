import type { WorkCenter } from "../../types/dashboard";

type Props = {
  data: WorkCenter[];
};

export default function WorkCenterTable({
  data
}: Props) {

  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-4 text-lg font-semibold">
        Work Centers
      </h2>

      <table className="w-full">

        <thead>
          <tr className="border-b">
            <th className="py-2 text-left">
              Work Center
            </th>

            <th className="py-2 text-left">
              Avg OEE
            </th>

            <th className="py-2 text-left">
              Production
            </th>
          </tr>
        </thead>

        <tbody>

          {data.map(item => (

            <tr
              key={item.work_center}
              className="border-b"
            >
              <td className="py-2">
                {item.work_center}
              </td>

              <td className="py-2">
                {item.avg_oee}
              </td>

              <td className="py-2">
                {item.production_qty}
              </td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}