import express from "express";
import cors from "cors";

import { db } from "./infrastructure/db.js";
import { SinhVienMySQL } from "./infrastructure/SinhVienMySQL.js";
import { SinhVienController } from "./controllers/SinhVienController.js";

const app = express();
app.use(cors());
app.use(express.json());

const repo = new SinhVienMySQL(db);
const ctrl = SinhVienController(repo);

app.post("/sinhvien", ctrl.create);
app.get("/sinhvien", ctrl.getAll);
app.put("/sinhvien/:id", ctrl.update);
app.delete("/sinhvien/:id", ctrl.delete);

app.listen(4000, () => console.log("Server chạy cổng 4000"));
