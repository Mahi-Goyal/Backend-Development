const fs = require('fs');

const ReadStream = fs.createReadStream('./Experiment 2/input.txt');
ReadStream.setEncoding('UTF8');
ReadStream.on('error', (err) => {
    console.log(err.stack);
})

const WriteStream = fs.createWriteStream('./Experiment 2/output.txt');
ReadStream.pipe(WriteStream);

