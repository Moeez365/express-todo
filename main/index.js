import express from "express";
import { db } from "./db/db.js";
import { router } from "./router/router.js";

const app = express();
app.use(express.json());

app.use(router);
const PORT = process.env.PORT || 3000;

db();
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
