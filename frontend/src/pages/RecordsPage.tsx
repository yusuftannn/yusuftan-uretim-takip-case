import { useState } from "react";

import RecordsFilters from "../components/records/RecordsFilters";
import RecordsTable from "../components/records/RecordsTable";

import { useRecords } from "../hooks/useRecords";

export default function RecordsPage() {
  const [shift, setShift] = useState("");

  const [stock, setStock] = useState("");

  const [startDate, setStartDate] = useState("");

  const [endDate, setEndDate] = useState("");

  const [oeeMin, setOeeMin] = useState("");

  const [oeeMax, setOeeMax] = useState("");

  const [issuesOnly, setIssuesOnly] = useState(false);

  const { data, isLoading } = useRecords({
    shift: shift ? Number(shift) : undefined,

    stock: stock || undefined,

    start_date: startDate || undefined,

    end_date: endDate || undefined,

    oee_min: oeeMin ? Number(oeeMin) : undefined,

    oee_max: oeeMax ? Number(oeeMax) : undefined,

    has_issue: issuesOnly ? true : undefined,
  });

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Production Records</h1>

      <RecordsFilters
        shift={shift}
        stock={stock}
        startDate={startDate}
        endDate={endDate}
        oeeMin={oeeMin}
        oeeMax={oeeMax}
        issuesOnly={issuesOnly}
        onShiftChange={setShift}
        onStockChange={setStock}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onOeeMinChange={setOeeMin}
        onOeeMaxChange={setOeeMax}
        onIssuesOnlyChange={setIssuesOnly}
      />

      <div className="bg-white rounded-xl shadow p-4 mb-4">
        <span className="text-gray-600">Total Records:</span>

        <span className="ml-2 font-bold">{data?.length || 0}</span>
      </div>

      {isLoading ? (
        <div className="bg-white rounded-xl shadow p-8 text-center">
          Loading...
        </div>
      ) : (
        <RecordsTable data={data || []} />
      )}
    </div>
  );
}
