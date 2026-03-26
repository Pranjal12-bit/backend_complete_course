import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import userRouter from "./Routes/user.js";
import productRouter from "./Routes/product.js";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "Node_JS_Mastery_Course",
  })
  .then(() => {
    console.log("MongoDB Connected successfully");
  })
  .catch((error) => {
    console.log(error);
  });
const port = process.env.PORT;
//home route
app.get("/", (req, res) => {
  res.json({
    message: "This is home route",
  });
});
//user router
app.use("/api/user", userRouter);
//product router
app.use("/api/product", productRouter);
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
