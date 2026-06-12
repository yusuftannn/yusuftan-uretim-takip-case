import { useState } from "react";
import { Upload, FileText } from "lucide-react";

type Props = {
  onChange: (file: File) => void;
};

export default function CsvUpload({
  onChange,
}: Props) {
  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      e.target.files?.[0];

    if (!file) return;

    setSelectedFile(file);
    onChange(file);
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <label
        htmlFor="csv-upload"
        className="
          flex
          flex-col
          items-center
          justify-center
          gap-3
          p-8
          border-2
          border-dashed
          border-slate-300
          rounded-xl
          cursor-pointer
          transition
          hover:border-blue-500
          hover:bg-blue-50
        "
      >
        <Upload
          size={40}
          className="text-slate-500"
        />

        <div className="text-center">
          <p className="font-medium text-slate-700">
            CSV dosyası seç
          </p>

          <p className="text-sm text-slate-500">
            Dosyayı seçmek için tıkla
          </p>
        </div>

        <input
          id="csv-upload"
          type="file"
          accept=".csv"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>

      {selectedFile && (
        <div
          className="
            mt-4
            flex
            items-center
            gap-3
            p-3
            rounded-lg
            bg-green-50
            border
            border-green-200
          "
        >
          <FileText
            size={20}
            className="text-green-600"
          />

          <div>
            <p className="font-medium text-green-800">
              {selectedFile.name}
            </p>

            <p className="text-sm text-green-600">
              {(
                selectedFile.size /
                1024
              ).toFixed(2)}{" "}
              KB
            </p>
          </div>
        </div>
      )}
    </div>
  );
}