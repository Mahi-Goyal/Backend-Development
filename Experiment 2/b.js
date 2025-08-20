const fs = require('fs');
const data = "Hello, Node.js!!";

const WriteStream = fs.createWriteStream('./Experiment 2/output.txt');

WriteStream.write(data);
// WriteStream.setEncoding('UTF8');
WriteStream.on('error', (err) => 
{
    if(err)
    {
        console.log("error is: ", err.stack);
    }
});
WriteStream.end();
WriteStream.on('finish', ()=>
{
    console.log("Success!");
});
return;