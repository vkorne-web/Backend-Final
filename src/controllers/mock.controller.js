import mockingModule from "../utils/mocking.js";
import PetService from "../services/pet.service.js";
import UserService from "../services/user.service.js";

const petService = new PetService();
const userService = new UserService();

export default class MockController {
  /**
   * GET /api/mocks/mockingpets
   * Devuelve 100 mascotas mock (endpoint migrado del primer desafío).
   */
  static mockingPets(req, res) {
    try {
      const pets = mockingModule.generatePets(100);
      res.json({ status: "success", payload: pets });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }

  /**
   * GET /api/mocks/mockingusers
   * Genera 50 usuarios mock con el formato que entregaría Mongo.
   */
  static async mockingUsers(req, res) {
    try {
      const users = await mockingModule.generateUsers(50);
      res.json({ status: "success", payload: users });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }

  /**
   * POST /api/mocks/generateData
   * Recibe { users, pets } y los inserta en la base de datos.
   */
  static async generateData(req, res) {
    try {
      const usersQty = Number(req.body.users) || 0;
      const petsQty = Number(req.body.pets) || 0;

      if (petsQty < 0 || usersQty < 0) {
        return res
          .status(400)
          .json({ status: "error", message: "Cantidades invalidas" });
      }

      const createdUsers = [];
      const insertedUsers = await Promise.all(
        (await mockingModule.generateUsers(usersQty)).map((u) =>
          userService.createUser(u)
        )
      );
      createdUsers.push(...insertedUsers);

      let insertedPets = [];
      if (petsQty > 0) {
        const pets = mockingModule.generatePets(petsQty);
        insertedPets = await petService.createPets(pets);
      }

      res.status(201).json({
        status: "success",
        message: "Datos generados e insertados correctamente",
        users: createdUsers.length,
        pets: insertedPets.length,
      });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }
}
