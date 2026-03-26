import http from "http";
const server = http.createServer((req, res) => {
  res.end("You requested for something");
});
const PORT = 3000;
server.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
