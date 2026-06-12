import { useQuery } from "@tanstack/react-query";
import { recordsApi } from "../api/records.api";

type Filters = {
  shift?: number;
  station?: string;
  stock?: string;

  start_date?: string;
  end_date?: string;

  oee_min?: number;
  oee_max?: number;

  has_issue?: boolean;
};

export function useRecords(
  filters: Filters
) {
  return useQuery({
    queryKey: [
      "records",
      filters
    ],

    queryFn: async () => {
      const res =
        await recordsApi.getRecords(
          filters
        );

      return res.data;
    }
  });
}