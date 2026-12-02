import { faker } from "@faker-js/faker";
import { createHash } from "./hashing.js";

/**
 * Módulo de Mocking.
 * Genera usuarios con el formato que entregaría una petición de Mongo.
 */
export class MockingModule {
  /**
   * Genera un usuario mock.
   * - password: "coder123" encriptada con bcrypt
   * - role: "user" | "admin"
   * - pets: array vacío
   */
  async generateUser() {
    const password = await createHash("coder123");
    return {
      _id: faker.database.mongodbObjectId(),
      first_name: faker.person.firstName(),
      last_name: faker.person.lastName(),
      email: faker.internet.email().toLowerCase(),
      password,
      role: faker.helpers.arrayElement(["user", "admin"]),
      pets: [],
    };
  }

  /**
   * Genera `quantity` usuarios mock.
   * @param {number} quantity
   */
  async generateUsers(quantity) {
    const users = [];
    for (let i = 0; i < quantity; i++) {
      users.push(await this.generateUser());
    }
    return users;
  }

  /**
   * Genera una mascota mock (sin _id: lo asigna Mongo al insertar).
   */
  generatePet() {
    return {
      name: faker.animal.dog(),
      specie: faker.animal.type(),
      birthDate: faker.date.past({ years: 5 }),
      adopted: false,
      owner: null,
      image: faker.image.urlLoremFlickr({ category: "animal" }),
    };
  }

  /**
   * Genera `quantity` mascotas mock.
   * @param {number} quantity
   */
  generatePets(quantity) {
    const pets = [];
    for (let i = 0; i < quantity; i++) {
      pets.push(this.generatePet());
    }
    return pets;
  }
}

const mockingModule = new MockingModule();

export default mockingModule;
