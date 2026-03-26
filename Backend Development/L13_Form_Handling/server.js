import express, { urlencoded } from "express";
const app = express();
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.render("index.ejs");
});
app.post("/form-submit", (req, res) => {
  console.log(req.body);
  res.json({
    message: "Your form has been submitted",
    success: true,
  });
});
const port = 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
