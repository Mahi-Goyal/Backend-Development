const http = require('http');
function data(req, res) {
    res.write("Hello World");
    res.end();
}

const server = http.createServer(data);

server.listen(3000);