type Props = {
  shift: string;
  stock: string;

  oeeMin: string;
  oeeMax: string;

  startDate: string;
  endDate: string;

  issuesOnly: boolean;

  onShiftChange: (value: string) => void;

  onStockChange: (value: string) => void;

  onOeeMinChange: (value: string) => void;

  onOeeMaxChange: (value: string) => void;

  onStartDateChange: (value: string) => void;

  onEndDateChange: (value: string) => void;

  onIssuesOnlyChange: (value: boolean) => void;
};

export default function RecordsFilters({
  shift,
  stock,

  oeeMin,
  oeeMax,

  startDate,
  endDate,

  issuesOnly,

  onShiftChange,
  onStockChange,

  onOeeMinChange,
  onOeeMaxChange,

  onStartDateChange,
  onEndDateChange,

  onIssuesOnlyChange,
}: Props) {
  return (
    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-500">Shift</label>

          <select
            value={shift}
            onChange={(e) => onShiftChange(e.target.value)}
            className="h-10 min-w-[140px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
          >
            <option value="">All Shifts</option>
            <option value="1">Shift 1</option>
            <option value="2">Shift 2</option>
            <option value="3">Shift 3</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-500">Stock</label>

          <input
            value={stock}
            onChange={(e) => onStockChange(e.target.value)}
            placeholder="Search stock..."
            className="h-10 min-w-[220px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-500">
            Start Date
          </label>

          <input
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-500">End Date</label>

          <input
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-500">Min OEE</label>

          <input
            type="number"
            value={oeeMin}
            onChange={(e) => onOeeMinChange(e.target.value)}
            placeholder="0"
            className="h-10 w-28 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-500">Max OEE</label>

          <input
            type="number"
            value={oeeMax}
            onChange={(e) => onOeeMaxChange(e.target.value)}
            placeholder="100"
            className="h-10 w-28 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
          />
        </div>

        <label className="flex h-10 items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={issuesOnly}
            onChange={(e) => onIssuesOnlyChange(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600"
          />
          Issues Only
        </label>
      </div>
    </div>
  );
}
