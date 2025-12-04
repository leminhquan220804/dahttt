import { sinhVienApi } from "../infrastructure/sinhVienApi";
import { SinhVien } from "../domain/SinhVien";

export const loadSinhVien = async () => {
  const res = await sinhVienApi.getAll();
  return res.data.map(
    (sv) => new SinhVien(sv.id, sv.ten, sv.tuoi, sv.diaChi)
  );
};

export const createSinhVienUC = async (data) => {
  return sinhVienApi.create(data);
};

export const updateSinhVienUC = async (id, data) => {
  return sinhVienApi.update(id, data);
};

export const deleteSinhVienUC = async (id) => {
  return sinhVienApi.delete(id);
};
