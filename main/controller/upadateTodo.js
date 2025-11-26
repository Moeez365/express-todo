import Todo from "../models/todo.js";

export const updateTodo = async (req, res) => {
  try {
    const todoId = req.params.id;
    const todo = await Todo.findByIdAndUpdate(todoId, req.body, { new: true });

    return res.status(201).json(todo);
  } catch (error) {
    console.error("Startup error:", error);
  }
};
