const fs = require('fs');
const path = require('path');

const userRequestHandler=(req, res) => {
    const routes = {
        '/': { file: 'nav_bar.html', contentType: 'text/html' },
        '/nav_bar.css': { file: 'nav_bar.css', contentType: 'text/css' },
        '/nav_bar.js': { file: 'nav_bar.js', contentType: 'text/javascript' },
    };
    const route = routes[new URL(req.url, 'http://localhost').pathname];
    console.log('pathname:', new URL(req.url, 'http://localhost').pathname);
    console.log('Request URL:', req.url);

    if (!route) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not found');
        return;
    }

    fs.readFile(path.join(__dirname, '..', route.file), (error, content) => {
        if (error) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Unable to load page');
            return;
        }

        res.writeHead(200, { 'Content-Type': route.contentType });
        res.end(content);
    });
};

module.exports=userRequestHandler;