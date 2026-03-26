import express from "express";
import mongoose from "mongoose";

import userRouter from "./routes/user.js";
import contactRouter from "./routes/contact.js";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//home route
app.get("/", (req, res) => {
  res.json({
    message: "This is home route",
  });
});

mongoose
  .connect("")
  .then(() => {
    console.log("MongoDB Connected successfully");
  })
  .catch((error) => {
    console.log(error);
  });
app.use("/api/user", userRouter);
app.use("/api/contact", contactRouter);
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
