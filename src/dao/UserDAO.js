import User from "../models/User.js";

export default class UserDAO {
  async getById(id) {
    return User.findById(id).populate("pets").lean();
  }

  async getByEmail(email) {
    return User.findOne({ email }).lean();
  }

  async create(user) {
    const newUser = await User.create(user);
    return newUser.toObject();
  }

  async update(id, data) {
    return User.findByIdAndUpdate(id, data, { new: true }).lean();
  }

  async delete(id) {
    return User.findByIdAndDelete(id).lean();
  }

  async getAll() {
    return User.find().lean();
  }
}
