import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

import type { OEETrend } from "../../types/dashboard";

type Props = {
  data: OEETrend[];
};

export default function OEETrendChart({
  data
}: Props) {

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold">
        OEE Trend
      </h2>

      <ResponsiveContainer
        width="100%"
        height={400}
      >
        <LineChart data={data}>
          <CartesianGrid />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />

          <Line
            dataKey="avg_oee"
            type="monotone"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}