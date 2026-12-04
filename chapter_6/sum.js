const sumRequestHandler = (req, res) => {
  console.log("In sum request handler", req.url);
  const body = [];
  let result;
  req.on("data", (chunk) => body.push(chunk));
  req.on("end", () => {
    const bodyString = Buffer.concat(body).toString();
    const params = new URLSearchParams(bodyString);
    const bodyObj = Object.fromEntries(params);
    console.log("bodyObj:", bodyObj);
    result = parseInt(bodyObj.first) + parseInt(bodyObj.second);
    console.log("Result:", result);
  });
  res.setHeader("Content-type", "text/html");
  res.write(`<html>
            <head><title>Calculator</title></head>
            <body><h1>Your Sum is ${result}</h1>
            </body>
        </html>`);
  return res.end();
};

exports.sumRequestHandler = sumRequestHandler;
