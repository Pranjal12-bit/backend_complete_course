import express from "express";
import mongoose from "mongoose";

import { userRegister } from "./controllers/user.js";
const app = express();
app.use(express.urlencoded({ extended: true }));
mongoose
  .connect("", {
    dbName: "NodeJs_Mastery_Course",
  })
  .then(() => {
    console.log("MongoDb connected successfully");
  })
  .catch((err) => {
    console.log(err);
  });
app.get("/", (req, res) => {
  res.render("index.ejs");
});
app.post("/form-submit", userRegister);
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
