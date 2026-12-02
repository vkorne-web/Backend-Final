import AdoptionDAO from "../dao/AdoptionDAO.js";
import AdoptionRepository from "../repositories/AdoptionRepository.js";

const adoptionDAO = new AdoptionDAO();
export const adoptionRepository = new AdoptionRepository(adoptionDAO);

export default class AdoptionService {
  async getAllAdoptions() {
    return adoptionRepository.getAllAdoptions();
  }

  async getAdoptionById(id) {
    return adoptionRepository.getAdoptionById(id);
  }

  async createAdoption(adoption) {
    return adoptionRepository.createAdoption(adoption);
  }
}
