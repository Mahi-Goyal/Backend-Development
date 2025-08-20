const fs = require('fs');

fs.readFile('./Experiment 1/sample.txt', 'utf8', (err, data) => {
    if (err) {
        console.error("error is: ", err.message);
        return;
    }
    console.log(data);
});
