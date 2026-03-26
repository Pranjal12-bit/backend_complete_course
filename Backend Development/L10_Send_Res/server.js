import express from "express";
import path from "path";
const app = express();
const products = [
  { title: "IPhone", price: 75000 },
  { title: "onePlus", price: 45000 },
  { title: "Samsung", price: 16000 },
];
app.get("/", (req, res) => {
  //   res.json({
  //     message: "Fetched all products successfully",
  //     products: products,
  //     success: true,
  //   });
  //   res.send("<h1>This is your response</h1>");
  //Sending HTML File as response
  const dir = path.resolve();
  const url = path.join(dir, "./index.html");
  console.log(url);
  res.sendFile(url);
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server is listening at port ${port}`);
});
