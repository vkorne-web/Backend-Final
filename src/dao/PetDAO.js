import Pet from "../models/Pet.js";

export default class PetDAO {
  async getAll() {
    return Pet.find().lean();
  }

  async getById(id) {
    return Pet.findById(id).lean();
  }

  async create(pet) {
    const newPet = await Pet.create(pet);
    return newPet.toObject();
  }

  async update(id, data) {
    return Pet.findByIdAndUpdate(id, data, { new: true }).lean();
  }

  async insertMany(pets) {
    return Pet.insertMany(pets);
  }
}
