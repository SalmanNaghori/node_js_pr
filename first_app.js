const http=require('http');


const server=http.createServer((req,res)=>{
    res.setHeader('Content-Type','text/html');
    res.write('<html>');
    res.write('<boody>');
    res.write('navigation bar');
    res.write('<head><title>My First Page</title></head>');

    res
    res.write('<h1>Hello World</h1>');
        res.write('</html>');
   return res.end();

});

server.listen(3000,()=>{
    console.log('Server is running on http://localhost:3000');
})