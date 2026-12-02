import UserDAO from "../dao/UserDAO.js";
import UserRepository from "../repositories/UserRepository.js";

const userDAO = new UserDAO();
export const userRepository = new UserRepository(userDAO);

export default class UserService {
  async getAllUsers() {
    return userRepository.getAllUsers();
  }

  async getUserById(id) {
    return userRepository.getUserById(id);
  }

  async getUserByEmail(email) {
    return userRepository.getUserByEmail(email);
  }

  async createUser(user) {
    return userRepository.createUser(user);
  }
}

