import Todo from "../models/todo.js";

export const deleteTodo = async (req, res) => {
  try {
    const todoId = req.params.id;
    const todo = await Todo.findByIdAndDelete(todoId);

    return res.status(201).json(todo);
  } catch (error) {
    console.error("Startup error:", error);
  }
};
