import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import {listTodos, createUserTodos, toggleTodo, getById, deleteByIdC} from "../controllers/todo.controllers.js"
import { requireRole } from "../middleware/role.middleware.js";

const router = Router();

router.use(requireAuth);

router.use(requireRole("user","admin","staff"));

router.get("/",listTodos);
router.post("/",createUserTodos);
router.patch("/:id/toggle",toggleTodo);
router.get("/:id", getById);
router.delete("/delete/:id", deleteByIdC);

export default  router;