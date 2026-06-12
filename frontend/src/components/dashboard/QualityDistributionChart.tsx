import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

type Props = {
  data?: {
    low: number;
    medium: number;
    high: number;
  };
};

const COLORS = ["#ef4444", "#f59e0b", "#22c55e"];

export default function QualityDistributionChart({ data }: Props) {
  if (!data) return null;

  const chartData = [
    {
      name: "Low (<50)",
      value: data.low,
    },
    {
      name: "Medium (50-80)",
      value: data.medium,
    },
    {
      name: "High (80+)",
      value: data.high,
    },
  ];

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 text-lg font-semibold">Quality Distribution</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
            >
              {chartData.map((_, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="flex flex-col justify-center gap-4">
          <div className="rounded-lg border p-4">
            <p className="text-sm text-gray-500">Low Quality</p>

            <p className="text-2xl font-bold text-red-500">{data.low}</p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm text-gray-500">Medium Quality</p>

            <p className="text-2xl font-bold text-yellow-500">{data.medium}</p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm text-gray-500">High Quality</p>

            <p className="text-2xl font-bold text-green-500">{data.high}</p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Total Records</p>

            <p className="text-2xl font-bold">
              {data.low + data.medium + data.high}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
