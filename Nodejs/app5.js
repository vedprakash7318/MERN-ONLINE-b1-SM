const fs = require('fs')

// fs.appendFileSync('notes.txt', '\nHow are You?')


// async 

fs.appendFile('notes.txt','\tthis is data',(err)=>{
    if(err){
        console.log('Unable to write to file')
    }else{
        console.log('Data is written to file')
    }
})
