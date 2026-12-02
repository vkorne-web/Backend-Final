import UserService from "../services/user.service.js";
import UserDTO from "../dto/UserDTO.js";

const userService = new UserService();

export default class UserController {
  static async getUsers(req, res) {
    try {
      const users = await userService.getAllUsers();
      res.json({ status: "success", payload: users.map((u) => new UserDTO(u)) });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }

  static async getUserById(req, res) {
    try {
      const { uid } = req.params;
      const user = await userService.getUserById(uid);
      if (!user) {
        return res
          .status(404)
          .json({ status: "error", message: "Usuario no encontrado" });
      }
      res.json({ status: "success", payload: new UserDTO(user) });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }
}
