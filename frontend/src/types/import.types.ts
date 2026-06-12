export interface PreviewRow {
  [key: string]: string | number | null;
}

export interface PreviewResponse {
  success: boolean;
  encoding: string;
  total_rows: number;
  total_columns: number;
  columns: string[];
  renamed_columns: {
    old: string;
    new: string;
  }[];
  preview: PreviewRow[];
}

export interface ValidationError {
  error_code: string;
  field_name: string;
  severity: "ERROR" | "WARNING";
  message: string;
}

export interface ValidationRow {
  record_id: number;
  errors: ValidationError[];
}

export interface ValidationResponse {
  success: boolean;
  encoding: string;
  total_rows: number;
  invalid_rows: number;
  valid_rows: number;
  error_count: number;
  warning_count: number;
  errors: ValidationRow[];
}