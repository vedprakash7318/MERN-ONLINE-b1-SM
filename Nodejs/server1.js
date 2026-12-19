const http = require('http')

http.createServer((req,res)=>{
    res.end("Server is runnig")
}).listen(3000,()=>{
    console.log("Server is running");
})
