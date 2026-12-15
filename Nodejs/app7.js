const fs = require('fs')

fs.rename('demo.txt','demonew.txt',(err)=>{
    if(err){
        console.log(err)
    }else{
        console.log('File renamed successfully')
    }
})