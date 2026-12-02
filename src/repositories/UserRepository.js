export default class UserRepository {
  constructor(dao) {
    this.dao = dao;
  }

  async getAllUsers() {
    return this.dao.getAll();
  }

  async getUserById(id) {
    return this.dao.getById(id);
  }

  async getUserByEmail(email) {
    return this.dao.getByEmail(email);
  }

  async createUser(user) {
    return this.dao.create(user);
  }

  async updateUser(id, data) {
    return this.dao.update(id, data);
  }

  async deleteUser(id) {
    return this.dao.delete(id);
  }
}

