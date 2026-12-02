import Adoption from "../models/Adoption.js";

export default class AdoptionDAO {
  async getAll() {
    return Adoption.find().populate("owner").populate("pet").lean();
  }

  async getById(id) {
    return Adoption.findById(id)
      .populate("owner")
      .populate("pet")
      .lean();
  }

  async create(adoption) {
    const newAdoption = await Adoption.create(adoption);
    return newAdoption.toObject();
  }
}
