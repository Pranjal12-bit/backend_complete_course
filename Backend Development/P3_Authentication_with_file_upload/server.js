import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import path from "path";
const app = express();
cloudinary.config({
  cloud_name: "ddukhbdtt",
  api_key: "639833615399395",
  api_secret: "gQaXGPhPcck1qCqXp9F8WDkCeo8",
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
  res.render("login.ejs", { url: null });
});
app.get("/register", (req, res) => {
  res.render("register.ejs", { url: null });
});
const storage = multer.diskStorage({
  destination: "./public/uploads",
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

const upload = multer({ storage: storage });
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  filename: String,
  public_id: String,
  imageUrl: String,
});
const User = mongoose.model("user", userSchema);
app.post("/register", upload.single("file"), async (req, res, next) => {
  // req.file is the `avatar` file
  // req.body will hold the text fields, if there were any
  const file = req.file.path;
  const { name, email, password } = req.body;
  const cloudinaryRes = await cloudinary.uploader.upload(file, {
    folder: "Node_JS_Mastery_Course",
  });
  //Registering user to database
  const db = await User.create({
    name,
    email,
    password,
    filename: file.originalname,
    public_id: cloudinaryRes.public_id,
    imageUrl: cloudinaryRes.secure_url,
  });
  res.redirect("/");
  //   res.render("register.ejs", { url: cloudinaryRes.secure_url });
  //res.json({ message: "file uploaded successfully", cloudinaryRes });
});
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  let user = await User.findOne({ email });
  if (!user) res.render("login.ejs");
  else if (user.password != password) {
    res.render("login.ejs");
  } else {
    res.render("profile.ejs", { user });
  }
});
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
