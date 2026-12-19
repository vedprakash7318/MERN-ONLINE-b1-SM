const http = require('http')
const fs = require('fs')
const qs = require('querystring')
const server = http.createServer((req,res)=>{
    if(req.url=='/' && req.method=='GET'){
        res.end(fs.readFileSync('employee.html','utf8'))
    }else if(req.url=='/save' && req.method=='POST'){
        let body =''   
        req.on('data',(d)=>body+=d)
        req.on('end',()=>{
            const data = qs.parse(body)
            let existingUser= fs.readFileSync('employees.json','utf8')
            existingUser = JSON.parse(existingUser)
            existingUser.push(data)
            fs.writeFileSync('employees.json',JSON.stringify(existingUser,null,2))
            res.end("Data saved Successfully")
        })
    }else if(req.url=='/login' && req.method=='GET'){
        res.end(fs.readFileSync('login.html','utf8'))
    }else if(req.url=='/login-b' && req.method=='POST'){
        let body =''
        req.on('data',(d)=>body+=d)
        req.on('end',()=>{
            const data = qs.parse(body)
            let existingUser= fs.readFileSync('employees.json','utf8')
            existingUser = JSON.parse(existingUser)
            let user = existingUser.find((user)=>user.email==data.email && user.password==data.password)
            if(user){
                let html = `
                <h1>Welcome ${user.name}</h1>
                <h2>Email: ${user.email}</h2>
                <h2>Gender: ${user.gender ?? "NA"}</h2>
                `
                res.end(html)
            }else{
                res.end("Login Failed")
            }
        })
    }
})


server.listen(3000,()=>{
    console.log("Server is running");
    
})