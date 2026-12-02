import AdoptionService from "../services/adoption.service.js";

const adoptionService = new AdoptionService();

export default class AdoptionController {
  static async getAdoptions(req, res) {
    try {
      const adoptions = await adoptionService.getAllAdoptions();
      res.json({ status: "success", payload: adoptions });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }

  static async getAdoptionById(req, res) {
    try {
      const { aid } = req.params;
      const adoption = await adoptionService.getAdoptionById(aid);
      if (!adoption) {
        return res
          .status(404)
          .json({ status: "error", message: "Adopcion no encontrada" });
      }
      res.json({ status: "success", payload: adoption });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }

  static async createAdoption(req, res) {
    try {
      const { owner, pet } = req.body;
      if (!owner || !pet) {
        return res.status(400).json({
          status: "error",
          message: "Debe enviar owner y pet",
        });
      }
      const adoption = await adoptionService.createAdoption({ owner, pet });
      res.status(201).json({ status: "success", payload: adoption });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }
}
