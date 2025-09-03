import express from "express";

import factorialRoutes from "./routes/factorialRoutes.js"

const app = express();


app.use(express.json())

app.use("/api/factorial", factorialRoutes)

app.get("/", (_req, res) => {
  res.send("Server is running");
});

export default app;