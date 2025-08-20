const http = require('http');
const fs = require('fs');
function data(req, res) {
    fs.readFile('./Experiment 1/sample.txt', 'utf8', (err, data) => {
        if(err){
            res.write("error is: ", err.message);
        }
        res.write(data);
        res.end();
    })
}

const server = http.createServer(data);

server.listen(3000);