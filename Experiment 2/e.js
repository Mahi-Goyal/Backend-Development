const fs = require('fs');

const ReadStream = fs.createReadStream('test.txt');
ReadStream.setEncoding('UTF8');
ReadStream.on('data', (parts) => {
    data = data + parts;
});
ReadStream.on('error', (err) => {
    console.log("error is: ", err.stack);
});
ReadStream.on('end', () => {
    console.log(data);
});
