import express from "express";
const app = express();
app.get("/", (req, res) => {
  res.send("Welcome to home route");
});
app.get("/srk", (req, res) => {
  res.send("Here is some info about srk");
});
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
