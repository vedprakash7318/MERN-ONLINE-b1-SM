const fs = require('fs')

// fs.writeFileSync('demo.txt','This is demo dat from nodejs fs module')

// async 

fs.writeFile('notes.txt','This is notes from NodeJs Module',(data,err)=>{
    if(err){
        console.log(err)
    }else{
        console.log('File created successfully')
    }
})
