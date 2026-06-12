import { api } from "../lib/axios";

export const dashboardApi = {
  getSummary() {
    return api.get("/dashboard/summary");
  },

  getOeeTrend() {
    return api.get("/dashboard/oee-trend");
  },

  getWorkCenters() {
    return api.get("/dashboard/work-centers");
  },

  getTopLossMachines() {
    return api.get("/dashboard/top-loss-machines");
  },

  getShiftPerformance: () => api.get("/dashboard/shift-performance"),

  getQualityDistribution: () =>
  api.get(
    "/dashboard/quality-distribution"
  ),
};
