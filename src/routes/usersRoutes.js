const express = require("express");
const usersController = require("../controllers/usersController");
const {
  validateUserCreate,
  validateUserUpdate
} = require("../middlewares/validateUser");

const router = express.Router();

router.get("/", usersController.list);
router.get("/:id", usersController.getById);
router.post("/", validateUserCreate, usersController.create);
router.put("/:id", validateUserUpdate, usersController.update);
router.patch("/:id", validateUserUpdate, usersController.update);
router.delete("/:id", usersController.remove);

module.exports = router;
