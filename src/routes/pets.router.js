import { Router } from "express";
import PetController from "../controllers/pet.controller.js";

const router = Router();

router.get("/", PetController.getPets);
router.get("/:pid", PetController.getPetById);
router.post("/", PetController.createPet);

export default router;
