export interface DashboardSummary {
  total_records: number;
  total_production: number;
  total_scrap: number;
  total_downtime: number;

  avg_oee: number;
  avg_availability: number;
  avg_performance: number;
  avg_quality: number;
}

export interface OEETrend {
  date: string;
  avg_oee: number;
}

export interface WorkCenter {
  work_center: string;
  avg_oee: number;
  production_qty: number;
  scrap_qty: number;
}

export interface TopLossMachine {
  station_name: string;
  unplanned_downtime: number;
}