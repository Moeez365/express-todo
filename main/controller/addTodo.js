import Todo from "../models/todo.js";

export const addTodo = async (req, res) => {
  try {
    const todo = new Todo(req.body);
    await todo.save();

    console.log(req.body);

    return res.status(201).json(todo);
  } catch (error) {
    console.error("Startup error:", error);
  }
};
