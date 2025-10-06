import express, { Application } from "express";
import router from "./app/router";

const app: Application = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use('/api/v1', router);

export default app;
