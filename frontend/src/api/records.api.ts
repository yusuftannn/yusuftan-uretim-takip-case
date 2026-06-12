import { api } from "../lib/axios";

export const recordsApi = {
  getRecords: (params?: Record<string, unknown>) =>
    api.get("/dashboard/records", { params }),
};
