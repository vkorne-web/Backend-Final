import { Router } from "express";
import AdoptionController from "../controllers/adoption.controller.js";

const router = Router();

router.get("/", AdoptionController.getAdoptions);
router.get("/:aid", AdoptionController.getAdoptionById);
router.post("/", AdoptionController.createAdoption);

export default router;
