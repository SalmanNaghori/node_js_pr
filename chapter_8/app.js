const http = require("http");
const testingSyntax = require("./syntax");

const server = http.createServer((req, res) => {
  console.log("Request URL:", req.url);
  testingSyntax();
});

const PORT = 3001;

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
