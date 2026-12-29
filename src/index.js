import "dotenv/config";
import express from "express";
import { bootstrap } from "./app.controller.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

bootstrap(app, express)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  });
