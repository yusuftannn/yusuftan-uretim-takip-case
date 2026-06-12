import { useQuery } from "@tanstack/react-query";

import { dashboardApi } from "../api/dashboard.api";

import type {
  DashboardSummary,
  OEETrend,
  WorkCenter,
  TopLossMachine,
} from "../types/dashboard";

export function useDashboard() {
  const summaryQuery = useQuery<DashboardSummary>({
    queryKey: ["summary"],
    queryFn: async () => {
      const res = await dashboardApi.getSummary();
      return res.data;
    },
  });

  const trendQuery = useQuery<OEETrend[]>({
    queryKey: ["oee-trend"],
    queryFn: async () => {
      const res = await dashboardApi.getOeeTrend();
      return res.data;
    },
  });

  const centerQuery = useQuery<WorkCenter[]>({
    queryKey: ["work-centers"],
    queryFn: async () => {
      const res = await dashboardApi.getWorkCenters();
      return res.data;
    },
  });

  const lossQuery = useQuery<TopLossMachine[]>({
    queryKey: ["loss-machines"],
    queryFn: async () => {
      const res = await dashboardApi.getTopLossMachines();
      return res.data;
    },
  });

  const shiftQuery = useQuery({
    queryKey: ["shift-performance"],
    queryFn: async () => {
      const res = await dashboardApi.getShiftPerformance();

      return res.data;
    },
  });

  const qualityQuery = useQuery({
    queryKey: ["quality-distribution"],
    queryFn: async () => {
      const res = await dashboardApi.getQualityDistribution();

      return res.data;
    },
  });

  return {
    summary: summaryQuery.data,
    trend: trendQuery.data ?? [],
    centers: centerQuery.data ?? [],
    losses: lossQuery.data ?? [],
    shiftPerformance: shiftQuery.data,
    qualityDistribution: qualityQuery.data,
    isLoading:
      summaryQuery.isLoading ||
      trendQuery.isLoading ||
      centerQuery.isLoading ||
      lossQuery.isLoading ||
      shiftQuery.isLoading ||
      qualityQuery.isLoading,
  };
}
