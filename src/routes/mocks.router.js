import { Router } from "express";
import MockController from "../controllers/mock.controller.js";

const router = Router();

router.get("/mockingpets", MockController.mockingPets);
router.get("/mockingusers", MockController.mockingUsers);
router.post("/generateData", MockController.generateData);

export default router;
