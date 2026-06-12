import { useState } from "react";
import { importApi } from "../api/import.api";
import type {
  PreviewResponse,
  ValidationResponse,
} from "../types/import.types";

export function useImport() {
  const [file, setFile] = useState<File | null>(null);

  const [preview, setPreview] = useState<PreviewResponse | null>(null);

  const [validation, setValidation] = useState<ValidationResponse | null>(null);
  const [syncLoading, setSyncLoading] = useState(false);
  const [syncResult, setSyncResult] = useState<{
    success_count: number;
    failed_count: number;
  } | null>(null);

  const previewFile = async () => {
    if (!file) return;

    const res = await importApi.preview(file);

    setPreview(res.data);
  };

  const validateFile = async () => {
    if (!file) return;

    const res = await importApi.validate(file);

    setValidation(res.data);
  };

  const saveFile = async () => {
    if (!file) return null;

    const res = await importApi.save(file);

    return res.data;
  };

  const syncData = async () => {
    setSyncLoading(true);

    try {
      const res = await importApi.sync();

      setSyncResult(res.data);

      return res.data;
    } finally {
      setSyncLoading(false);
    }
  };

  return {
    file,
    setFile,

    preview,
    validation,
    syncResult,
    syncLoading,
    previewFile,
    validateFile,
    saveFile,
    syncData,
  };
}
