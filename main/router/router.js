import express from "express";
import { addTodo } from "../controller/addTodo.js";
import { getTodo } from "../controller/getTodo.js";
import { deleteTodo } from "../controller/deleteTodo.js";
import { updateTodo } from "../controller/upadateTodo.js";

export const router = express.Router();

router.post("/add-todo", addTodo);
router.get("/get-todo", getTodo);
router.get("/delete-todo/:id", deleteTodo)
router.post("/update-todo/:id", updateTodo)