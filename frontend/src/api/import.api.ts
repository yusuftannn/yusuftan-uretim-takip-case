import { api } from "../lib/axios";

export const importApi = {
  preview: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    return api.post("/import/csv", formData);
  },

  validate: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    return api.post("/import/validate", formData);
  },

  save: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    return api.post("/import/save", formData);
  },

  sync: () => {
    return api.post("/import/sync");
  },
};