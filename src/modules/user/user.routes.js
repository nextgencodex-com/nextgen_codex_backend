import { Router } from "express";
import userController from "./user.controller.js";
import verifyToken from "../../middlewares/jwt.middleware.js";

const router = Router();

// Admin only: these routes read and change user accounts
router.use(verifyToken);

// User routes
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);
router.post("/", userController.createUser);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

export default router;
