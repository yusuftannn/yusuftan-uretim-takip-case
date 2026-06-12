import { useState } from "react";

import CsvUpload from "../components/import/CsvUpload";
import ImportActions from "../components/import/ImportActions";
import ValidationSummary from "../components/import/ValidationSummary";
import PreviewTable from "../components/import/PreviewTable";

import { useImport } from "../hooks/useImport";

export default function ImportPage() {
  const [saveResult, setSaveResult] = useState("");

  const {
    setFile,
    file,
    preview,
    validation,
    syncResult,
    previewFile,
    validateFile,
    saveFile,
    syncData,
    syncLoading,
  } = useImport();

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">CSV Import</h1>

      <CsvUpload onChange={(file) => setFile(file)} />

      <ImportActions
        hasFile={!!file}
        onPreview={previewFile}
        onValidate={validateFile}
        syncLoading={syncLoading}
        onSave={async () => {
          const result = await saveFile();

          if (result?.message) {
            setSaveResult(result.message);
          }
        }}
        onSync={syncData}
      />

      {saveResult && (
        <div
          className="
          p-4
          rounded-lg
          border
          border-green-300
          bg-green-50
          text-green-800
        "
        >
          {saveResult}
        </div>
      )}

      {syncLoading && (
        <div
          className="
      rounded-xl
      bg-blue-50
      p-4
      border
      border-blue-200
      "
        >
          Senkronizasyon devam ediyor...
        </div>
      )}

      {syncResult && !syncLoading && (
        <div
          className="
      rounded-xl
      bg-white
      p-4
      shadow
      "
        >
          <h3 className="font-semibold mb-3">Sync Result</h3>

          <div className="flex gap-8">
            <div>
              <p className="text-sm text-gray-500">Success</p>

              <p className="text-2xl font-bold text-green-600">
                {syncResult.success_count}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Failed</p>

              <p className="text-2xl font-bold text-red-600">
                {syncResult.failed_count}
              </p>
            </div>
          </div>
        </div>
      )}
      <ValidationSummary data={validation} />
      <PreviewTable data={preview} />
    </div>
  );
}
