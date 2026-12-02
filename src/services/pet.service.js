import PetDAO from "../dao/PetDAO.js";
import PetRepository from "../repositories/PetRepository.js";

const petDAO = new PetDAO();
export const petRepository = new PetRepository(petDAO);

export default class PetService {
  async getAllPets() {
    return petRepository.getAllPets();
  }

  async getPetById(id) {
    return petRepository.getPetById(id);
  }

  async createPet(pet) {
    return petRepository.createPet(pet);
  }

  async createPets(pets) {
    return petDAO.insertMany(pets);
  }
}
