import type { DashboardSummary } from "../../types/dashboard";

type Props = {
  summary: DashboardSummary;
};

export default function KPIGrid({ summary }: Props) {
  const cards = [
    {
      title: "Total Production",
      value: summary.total_production,
    },
    {
      title: "Avg OEE",
      value: summary.avg_oee,
    },
    {
      title: "Total Scrap",
      value: summary.total_scrap,
    },
    {
      title: "Total Downtime",
      value: summary.total_downtime,
    },
    {
      title: "Quality",
      value: summary.avg_quality,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-5">
      {cards.map((card) => (
        <div key={card.title} className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm text-gray-500">{card.title}</p>

          <h2 className="mt-2 text-3xl font-bold">{card.value}</h2>
        </div>
      ))}
    </div>
  );
}
