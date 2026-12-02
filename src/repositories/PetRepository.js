export default class PetRepository {
  constructor(dao) {
    this.dao = dao;
  }

  async getAllPets() {
    return this.dao.getAll();
  }

  async getPetById(id) {
    return this.dao.getById(id);
  }

  async createPet(pet) {
    return this.dao.create(pet);
  }

  async updatePet(id, data) {
    return this.dao.update(id, data);
  }
}
