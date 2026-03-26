import express from "express";
const app = express();
const port = 3000;
const products = [
  { title: "iphone", price: 9000 },
  {
    title: "samsung",
    price: 87600,
  },
];
app.get("/", (req, res) => {
  let name = "Sita Ram";
  res.render("index.ejs", { name, products });
});
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
