const fs = require('fs');
let data = '';
const ReadStream = fs.createReadStream('./Experiment 2/data.txt');
ReadStream.setEncoding('UTF8');

ReadStream.on('data', (parts) => {
    data = data + parts;
});
ReadStream.on('end', () =>
{
    console.log(data);
});
ReadStream.on('error', (err) => {
    console.log("error is: ", err.stack);
});
return;