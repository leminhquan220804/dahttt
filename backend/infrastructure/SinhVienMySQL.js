import { SinhVienRepository } from "../interfaces/SinhVienRepository.js";

export class SinhVienMySQL extends SinhVienRepository {
  constructor(db) {
    super();
    this.db = db;
  }

  create(data) {
    const sql = "INSERT INTO SinhVien (ten, tuoi, diaChi) VALUES (?, ?, ?)";
    return this.db.query(sql, [data.ten, data.tuoi, data.diaChi]);
  }

  findAll() {
    const sql = "SELECT * FROM SinhVien";
    return this.db.query(sql);
  }

  update(id, data) {
    const sql =
      "UPDATE SinhVien SET ten = ?, tuoi = ?, diaChi = ? WHERE id = ?";
    return this.db.query(sql, [data.ten, data.tuoi, data.diaChi, id]);
  }

  delete(id) {
    const sql = "DELETE FROM SinhVien WHERE id = ?";
    return this.db.query(sql, [id]);
  }
}
