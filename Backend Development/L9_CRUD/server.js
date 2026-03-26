import express from "express";
const app = express();
app.get("/", (req, res) => {
  res.send("Welcome to Home Route");
});
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
//C = POST
//R = GET
//U = PUT
//D = DELETE
