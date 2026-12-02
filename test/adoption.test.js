import { expect } from "chai";
import mongoose from "mongoose";
import request from "supertest";
import { faker } from "@faker-js/faker";

import app from "../src/app.js";
import { connectTestDB, disconnectTestDB } from "./helpers/db.js";
import User from "../src/models/User.js";
import Pet from "../src/models/Pet.js";
import Adoption from "../src/models/Adoption.js";
import { createHash } from "../src/utils/hashing.js";
describe("Tests funcionales - Router adoption.router.js", () => {
  let ownerId;
  let petId;

  before(async () => {
    await connectTestDB();
  });

  beforeEach(async () => {
    await Promise.all([
      User.deleteMany({}),
      Pet.deleteMany({}),
      Adoption.deleteMany({}),
    ]);

    const password = await createHash("coder123");
    const user = await User.create({
      first_name: "Test",
      last_name: "Owner",
      email: faker.internet.email().toLowerCase(),
      password,
      role: "user",
      pets: [],
    });
    ownerId = user._id.toString();

    const pet = await Pet.create({
      name: "Firulais",
      specie: "dog",
      birthDate: faker.date.past(),
      adopted: false,
    });
    petId = pet._id.toString();
  });

  after(async () => {
    await disconnectTestDB();
  });

  describe("GET /api/adoptions", () => {
    it("debe devolver un array vacio cuando no hay adopciones", async () => {
      const res = await request(app).get("/api/adoptions");
      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal("success");
      expect(res.body.payload).to.be.an("array").that.is.empty;
    });

    it("debe devolver las adopciones existentes", async () => {
      await Adoption.create({ owner: ownerId, pet: petId });
      const res = await request(app).get("/api/adoptions");
      expect(res.status).to.equal(200);
      expect(res.body.payload).to.be.an("array").with.lengthOf(1);
      expect(res.body.payload[0]).to.have.property("owner");
      expect(res.body.payload[0]).to.have.property("pet");
    });
  });

  describe("GET /api/adoptions/:aid", () => {
    it("debe devolver una adopcion existente por ID", async () => {
      const adoption = await Adoption.create({ owner: ownerId, pet: petId });
      const res = await request(app).get(`/api/adoptions/${adoption._id}`);
      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal("success");
      expect(res.body.payload._id).to.equal(adoption._id.toString());
    });

    it("debe devolver 404 si la adopcion no existe", async () => {
      const fakeId = new mongoose.Types.ObjectId().toString();
      const res = await request(app).get(`/api/adoptions/${fakeId}`);
      expect(res.status).to.equal(404);
      expect(res.body.status).to.equal("error");
    });
  });

  describe("POST /api/adoptions", () => {
    it("debe crear una adopcion correctamente (caso de exito)", async () => {
      const res = await request(app)
        .post("/api/adoptions")
        .send({ owner: ownerId, pet: petId });

      expect(res.status).to.equal(201);
      expect(res.body.status).to.equal("success");
      expect(res.body.payload).to.have.property("_id");
      expect(res.body.payload.owner.toString()).to.equal(ownerId);
      expect(res.body.payload.pet.toString()).to.equal(petId);

      const count = await Adoption.countDocuments();
      expect(count).to.equal(1);
    });

    it("debe devolver 400 si falta owner o pet (caso de error)", async () => {
      const res = await request(app)
        .post("/api/adoptions")
        .send({ owner: ownerId });

      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal("error");
    });

    it("debe devolver 400 si el body esta vacio (caso de error)", async () => {
      const res = await request(app).post("/api/adoptions").send({});
      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal("error");
    });
  });
});

