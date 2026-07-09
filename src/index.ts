import express, { Router } from "express";

import urlRoutes from "./routes/url.routes.js";

const app = express();
app.use(express.json());

app.use("/", urlRoutes);

app.listen(3000, () => {
  console.log("Server is listening on Port 3000");
});
