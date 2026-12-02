import PetService from "../services/pet.service.js";
import PetDTO from "../dto/PetDTO.js";

const petService = new PetService();

export default class PetController {
  static async getPets(req, res) {
    try {
      const pets = await petService.getAllPets();
      res.json({ status: "success", payload: pets.map((p) => new PetDTO(p)) });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }

  static async getPetById(req, res) {
    try {
      const { pid } = req.params;
      const pet = await petService.getPetById(pid);
      if (!pet) {
        return res
          .status(404)
          .json({ status: "error", message: "Mascota no encontrada" });
      }
      res.json({ status: "success", payload: new PetDTO(pet) });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }

  static async createPet(req, res) {
    try {
      const pet = await petService.createPet(req.body);
      res.status(201).json({ status: "success", payload: new PetDTO(pet) });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }
}
