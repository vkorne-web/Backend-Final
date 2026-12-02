export default class AdoptionRepository {
  constructor(dao) {
    this.dao = dao;
  }

  async getAllAdoptions() {
    return this.dao.getAll();
  }

  async getAdoptionById(id) {
    return this.dao.getById(id);
  }

  async createAdoption(adoption) {
    return this.dao.create(adoption);
  }
}
