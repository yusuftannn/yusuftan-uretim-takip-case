import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

import type { TopLossMachine } from "../../types/dashboard";

type Props = {
  data: TopLossMachine[];
};

export default function TopLossMachinesChart({
  data
}: Props) {

  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-4 text-lg font-semibold">
        Top Loss Machines
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <BarChart data={data}>
          <CartesianGrid />
          <XAxis dataKey="station_name" />
          <YAxis />
          <Tooltip />

          <Bar
            dataKey="unplanned_downtime"
          />
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}