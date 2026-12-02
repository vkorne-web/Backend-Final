import jwt from "jsonwebtoken";
import UserService from "../services/user.service.js";
import { createHash, isValidPassword } from "../utils/hashing.js";
import { config } from "../config/config.js";
import UserDTO from "../dto/UserDTO.js";

const userService = new UserService();

function generateToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    config.jwtSecret,
    { expiresIn: config.jwtExpires }
  );
}

export default class SessionController {
  static async register(req, res) {
    try {
      const { first_name, last_name, email, password, role } = req.body;
      if (!first_name || !last_name || !email || !password) {
        return res
          .status(400)
          .json({ status: "error", message: "Datos incompletos" });
      }
      const exists = await userService.getUserByEmail(email);
      if (exists) {
        return res
          .status(400)
          .json({ status: "error", message: "El usuario ya existe" });
      }
      const hashed = await createHash(password);
      const newUser = await userService.createUser({
        first_name,
        last_name,
        email,
        password: hashed,
        role: role === "admin" ? "admin" : "user",
        pets: [],
      });
      const token = generateToken(newUser);
      res
        .status(201)
        .json({ status: "success", payload: new UserDTO(newUser), token });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res
          .status(400)
          .json({ status: "error", message: "Datos incompletos" });
      }
      const user = await userService.getUserByEmail(email);
      if (!user) {
        return res
          .status(401)
          .json({ status: "error", message: "Credenciales invalidas" });
      }
      const valid = await isValidPassword(password, user.password);
      if (!valid) {
        return res
          .status(401)
          .json({ status: "error", message: "Credenciales invalidas" });
      }
      const token = generateToken(user);
      res
        .cookie("token", token, { httpOnly: true })
        .json({ status: "success", payload: new UserDTO(user), token });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }

  static async current(req, res) {
    res.json({ status: "success", payload: new UserDTO(req.user) });
  }
}
