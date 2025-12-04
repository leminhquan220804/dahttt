export function SinhVienList({ list, onEdit, onDelete }) {
  return (
    <table
      border="1"
      cellPadding="8"
      style={{ borderCollapse: "collapse", width: "100%" }}
    >
      <thead>
        <tr>
          <th>ID</th>
          <th>Tên</th>
          <th>Tuổi</th>
          <th>Địa chỉ</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {list.map((sv) => (
          <tr key={sv.id}>
            <td>{sv.id}</td>
            <td>{sv.ten}</td>
            <td>{sv.tuoi}</td>
            <td>{sv.diaChi}</td>
            <td>
              <button onClick={() => onEdit(sv)}>Sửa</button>
              <button onClick={() => onDelete(sv.id)}>Xóa</button>
            </td>
          </tr>
        ))}
        {list.length === 0 && (
          <tr>
            <td colSpan="5" style={{ textAlign: "center" }}>
              Chưa có sinh viên nào
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
