import { useEffect, useState } from "react";
import {
  loadSinhVien,
  createSinhVienUC,
  updateSinhVienUC,
  deleteSinhVienUC
} from "../usecases/sinhVienUsecases.js";
import { SinhVienForm } from "./components/SinhVienForm.jsx";
import { SinhVienList } from "./components/SinhVienList.jsx";

function App() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ ten: "", tuoi: "", diaChi: "" });
  const [editingId, setEditingId] = useState(null);

  const refresh = async () => {
    const data = await loadSinhVien();
    setList(data);
  };

  const handleSubmit = async () => {
    if (editingId) {
      await updateSinhVienUC(editingId, form);
    } else {
      await createSinhVienUC(form);
    }
    setForm({ ten: "", tuoi: "", diaChi: "" });
    setEditingId(null);
    refresh();
  };

  const handleEdit = (sv) => {
    setEditingId(sv.id);
    setForm({ ten: sv.ten, tuoi: sv.tuoi, diaChi: sv.diaChi });
  };

  const handleDelete = async (id) => {
    await deleteSinhVienUC(id);
    refresh();
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <h2>Quản lý Sinh viên (React Clean Architecture)</h2>
      <SinhVienForm
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        editing={!!editingId}
      />
      <SinhVienList list={list} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default App;
