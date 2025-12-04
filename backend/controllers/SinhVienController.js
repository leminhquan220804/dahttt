import { createSinhVienUC } from "../usecases/createSinhVien.js";
import { getAllSinhVienUC } from "../usecases/getAllSinhVien.js";
import { updateSinhVienUC } from "../usecases/updateSinhVien.js";
import { deleteSinhVienUC } from "../usecases/deleteSinhVien.js";

export const SinhVienController = (repo) => ({
  create: async (req, res) => {
    const sv = await createSinhVienUC(repo, req);
    res.json({ message: "create", data: sv });
  },

  getAll: async (req, res) => {
    const data = await getAllSinhVienUC(repo);
    res.json(data);
  },

  update: async (req, res) => {
    const id = req.params.id;
    const sv = await updateSinhVienUC(repo, id, req.body);
    res.json({ message: "update", data: sv });
  },

  delete: async (req, res) => {
    const id = req.params.id;
    const sv = await deleteSinhVienUC(repo, id);
    res.json({ message: "delete", data: sv });
  }
});
