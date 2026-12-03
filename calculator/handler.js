const { sumRequestHandler } = require("./sum");
const requestHandler = (req, res) => {
  console.log("Request URL:", req.url);
  if (req.url === "/") {
    res.setHeader("Content-type", "text/html");
    res.write(`<html>
            <head><title>Calculator</title></head>
            <body><h1>Welcome to the Calculator App</h1>
            <a href="/calculator"> Go to calculator</a>
            
            </body>
        </html>`);
    res.end();
  } else if (req.url.toLowerCase() === "/calculator") {
    res.setHeader("Content-type", "text/html");
    res.write(`<html>
            <head><title>Calculator</title></head>
            <body><h1>Here is the Calculator</h1>
            <form action ="/calculate-result" method="POST">
            <input type="text" placeholder="First Num" name="first"/>
            <input type="text" placeholder="Second Num" name="second"/>
            <input type="Submit" value ="Sum" />
            </form>
            </body>
        </html>`);
    res.end();
  } else if (
    req.url.toLowerCase() === "/calculate-result" &&
    req.method === "POST"
  ) {
    return sumRequestHandler(req, res);
  } else {
    res.setHeader("Content-type", "text/html");
    res.write(`<html>
            <head><title>Calculator</title></head>
            <body><h1>404 - Page does not exist</h1>
            <a href="/"> Go to Home</a>
            </body>
        </html>`);
    res.end();
  }
};

exports.requestHandler = requestHandler;
