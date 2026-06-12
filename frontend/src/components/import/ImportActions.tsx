type Props = {
  hasFile: boolean;
  onPreview: () => void;
  onValidate: () => void;
  onSave: () => void;
  onSync: () => void;
  syncLoading: boolean;
};

export default function ImportActions({
  hasFile,
  onPreview,
  onValidate,
  onSave,
  onSync,
  syncLoading,
}: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        disabled={!hasFile}
        onClick={onPreview}
        className="
          px-5
          py-2.5
          rounded-lg
          bg-slate-600
          text-white
          font-medium
          shadow-sm
          hover:bg-slate-700
          transition
          disabled:opacity-50
          disabled:cursor-not-allowed
          cursor-pointer
        "
      >
        Önizle
      </button>

      <button
        disabled={!hasFile}
        onClick={onValidate}
        className="
          px-5
          py-2.5
          rounded-lg
          bg-amber-500
          text-white
          font-medium
          shadow-sm
          hover:bg-amber-600
          transition
          disabled:opacity-50
          disabled:cursor-not-allowed
          cursor-pointer
        "
      >
        Validate
      </button>

      <button
        onClick={onSave}
        disabled={!hasFile}
        className="
          px-5
          py-2.5
          rounded-lg
          bg-green-600
          text-white
          font-medium
          shadow-sm
          hover:bg-green-700
          transition
          disabled:opacity-50
          disabled:cursor-not-allowed
          cursor-pointer
        "
      >
        Kaydet
      </button>

      <button
        onClick={onSync}
        disabled={syncLoading || !hasFile}
        className="
          px-5
          py-2.5
          rounded-lg
          bg-blue-600
          text-white
          font-medium
          shadow-sm
          hover:bg-blue-700
          transition
          disabled:opacity-50
          disabled:cursor-not-allowed
          cursor-pointer
        "
      >
        {syncLoading ? "Sync Ediliyor..." : "Sync"}
      </button>
    </div>
  );
}
