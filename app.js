 const { writeFileSync } = require('fs');   
    for(let i = 0; i < 2000; i++){
        writeFileSync('./content/big.txt', `hello world ${i}\n`, { flag: 'a'})
    }

    console.log('stream example')