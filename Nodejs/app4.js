const fs = require('fs')

// let data =fs.readFileSync('notes.txt', 'utf8')
// console.log(data);

// async
fs.readFile('notes.txt','utf8',(data,err)=>{
    if(err){
        console.log(err);
    }else{
        console.log(data);
    }
})