import express from "express";
import mongoose from "mongoose";
const app = express();
mongoose
  .connect("", {
    dbName: "NodeJs Mastery Course",
  })
  .then(() => {
    console.log("MongoDb Connected Successfully");
  })
  .catch((err) => {
    console.log(err);
  });
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
