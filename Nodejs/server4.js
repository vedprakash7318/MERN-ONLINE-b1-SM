const http = require('http')
const server = http.createServer((req,res)=>{
    // routing
    if(req.url=='/'){
        res.write("Home Page")
    }else if(req.url=='/about'){
        res.write("About Page")
    }else if(req.url=='/contact'){
        res.write("Contact Page")
    }else{
        res.write("404 Page Not Found")
    }
    res.end()
})
server.listen(3000,()=>{
    console.log('Server is running on port 3000')
})