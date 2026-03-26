import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import path from "path";
const app = express();
cloudinary.config({
  cloud_name: "",
  api_key: "",
  api_secret: "",
});
app.use(express.urlencoded({ extended: true }));
mongoose
  .connect("", {
    dbName: "Node_JS_Mastery_Course",
  })
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log(error);
  });
app.get("/", (req, res) => {
  res.render("index.ejs", { url: null });
});
const storage = multer.diskStorage({
  destination: "./public/uploads",
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

const upload = multer({ storage: storage });
const imageSchema = new mongoose.Schema({
  filename: String,
  public_id: String,
  imageUrl: String,
});
const File = mongoose.model("cloudinary", imageSchema);
app.post("/upload", upload.single("file"), async (req, res, next) => {
  // req.file is the `avatar` file
  // req.body will hold the text fields, if there were any
  const file = req.file.path;
  const cloudinaryRes = await cloudinary.uploader.upload(file, {
    folder: "Node_JS_Mastery_Course",
  });
  //save to database
  const db = await File.create({
    filename: file.originalname,
    public_id: cloudinaryRes.public_id,
    imageUrl: cloudinaryRes.secure_url,
  });
  res.render("index.ejs", { url: cloudinaryRes.secure_url });
  //res.json({ message: "file uploaded successfully", cloudinaryRes });
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
