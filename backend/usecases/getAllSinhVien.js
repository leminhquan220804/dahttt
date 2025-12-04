export const getAllSinhVienUC = async (repo) => {
  const [rows] = await repo.findAll();
  return rows;
};
