export const createSinhVienUC = async (repo, req) => {
  const data = req.body;
  return repo.create(data);
};
