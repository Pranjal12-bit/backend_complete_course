import express from "express";
import mongoose from "mongoose";
import { createdShortUrl, getOriginalUrl } from "./controllers/url.js";
import { Url } from "./Models/URL.js";
const app = express();
app.use(express.urlencoded({ extended: true }));
mongoose
  .connect("", {
    dbName: "NodeJs_Mastery_Course",
  })
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log(error);
  });
//rendering the ejs file
app.get("/", (req, res) => {
  res.render("index.ejs", { shortUrl: null });
});
//shorting url logic
app.post("/short", createdShortUrl);
app.get("/:shortCode", getOriginalUrl);
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
