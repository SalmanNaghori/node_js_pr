const http = require('http');

const server = http.createServer((req, res) => {
    console.log('Request URL:', req.url);
    console.log('Request Method:', req.method);
    // console.log('Request Headers:', req.headers);
    if(req.url==='/home'){
        res.write('<h1> Welcome to mytra home page</h1>');
        // ;
    return res.end();
    } 

    res.write(`
       <html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Myntra</title>
</head>
<body>
    <head>
      <nav>
        <ul>
            <li><a href="/home">Home</a></li>
            <li><a href="/men">Men</a></li>
            <li><a href="/women">Women</a></li>
            <li><a href="/kids">Kids</a></li>
            <li><a href="/cart">Cart</a></li>
        </ul>
      </nav>  
    </head>
</body>
</html>
        `);
        res.end();

});



server.listen(3001, () => {
    console.log('Server is running on http://localhost:3001');
});