import Todo from "../models/todo.js";

export const getTodo = async (req, res) => {
  try {
    const todo = await Todo.find();

    return res.status(201).json(todo);
  } catch (error) {
    console.error("Startup error:", error);
  }
};
