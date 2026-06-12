import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

type ShiftPerformance = {
  shift: number;
  avg_oee: number;
};

type Props = {
  data: ShiftPerformance[];
};

export default function ShiftPerformanceChart({
  data
}: Props) {
  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">

      <h2 className="text-xl font-semibold mb-4">
        Shift Performance
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>

          <XAxis dataKey="shift" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="avg_oee"
            radius={[6, 6, 0, 0]}
          />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}