const express = require("express");
const router = express.Router();

const foodController = require("../controllers/foodController");

router.post("/add-food", foodController.addFood);

router.get("/available-food", foodController.getAvailableFood);

router.post("/accept-pickup", foodController.acceptPickup);

router.get("/pickups", foodController.getPickups);

router.get("/stats", foodController.getStats);

router.get("/volunteer/:id", foodController.getVolunteerPickups);

router.put("/complete-pickup/:id", foodController.completePickup);

module.exports = router;