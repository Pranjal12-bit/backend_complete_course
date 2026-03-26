import http, { Server } from "http";
const server = http.createServer((req, res) => {
  if (req.url === "/wdm") res.end("Welcom to web dev mastery");
  else if (req.url === "/srk")
    res.end("We are not able to show anything about srk");
  else res.end("Invalid request");
  // res.end("<h1>Your request has been accepted</h1>");
});
const port = 3000;
server.listen(port, () => console.log(`Server is running on port ${port}`));
