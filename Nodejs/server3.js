const http = require('http')
const fs = require('fs')
const server = http.createServer((req,res)=>{
  const data = fs.readFileSync('code1.html','utf8')
  res.end(data)
})


server.listen(3000,()=>{
    console.log("Server is running on port 3000")
})