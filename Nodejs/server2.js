const http = require('http')

const server = http.createServer((req,res)=>{
    res.write("hello from noejs Code\n")
    res.end("Server end")
})


server.listen(4000,()=>{
    console.log('server is running on port 4000')
})