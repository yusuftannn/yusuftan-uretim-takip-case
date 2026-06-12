import KPIGrid from "../components/dashboard/KPIGrid";
import OEETrendChart from "../components/dashboard/OEETrendChart";
import WorkCenterTable from "../components/dashboard/WorkCenterTable";
import TopLossMachinesChart from "../components/dashboard/TopLossMachinesChart";
import QualityDistributionChart from "../components/dashboard/QualityDistributionChart";
import ShiftPerformanceChart from "../components/dashboard/ShiftPerformanceChart";
import { useDashboard } from "../hooks/useDashboard";

export default function DashboardPage() {
  const {
    summary,
    trend,
    centers,
    losses,
    shiftPerformance,
    qualityDistribution,
    isLoading,
  } = useDashboard();

  if (isLoading) {
    return <div className="p-10">Loading...</div>;
  }

  if (isLoading || !summary) {
    return <div className="p-10">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <h1 className="text-3xl font-bold">Üretim Performans Takip Uygulaması</h1>

        <KPIGrid summary={summary} />

        <OEETrendChart data={trend || []} />

        <ShiftPerformanceChart data={shiftPerformance || []} />

        <div className="grid gap-6 lg:grid-cols-2">
          <WorkCenterTable data={centers || []} />

          <TopLossMachinesChart data={losses || []} />
        </div>

        <QualityDistributionChart data={qualityDistribution} />
      </div>
    </div>
  );
}
