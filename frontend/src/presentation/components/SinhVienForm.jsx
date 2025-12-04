export function SinhVienForm({ form, setForm, onSubmit, editing }) {
  return (
    <div style={{ marginBottom: 20, display: "flex", gap: 8 }}>
      <input
        placeholder="Tên"
        value={form.ten}
        onChange={(e) => setForm({ ...form, ten: e.target.value })}
      />
      <input
        type="number"
        placeholder="Tuổi"
        value={form.tuoi}
        onChange={(e) => setForm({ ...form, tuoi: e.target.value })}
      />
      <input
        placeholder="Địa chỉ"
        value={form.diaChi}
        onChange={(e) => setForm({ ...form, diaChi: e.target.value })}
      />
      <button onClick={onSubmit}>{editing ? "Cập nhật" : "Thêm mới"}</button>
    </div>
  );
}
