const http = require('http')
const fs = require('fs')
const qs = require('querystring')
const nodemailer = require('nodemailer')

const t = nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:"vedprakashvp0123@gmail.com",
        pass:"your Password"
    }
})
const server = http.createServer((req, res) => {
    if(req.url=='/' && req.method=='GET'){
        res.end(fs.readFileSync('form.html','utf8'))
    }else if(req.url=='/save' && req.method=='POST'){
        let body=''
        req.on('data',(d)=>body+=d)
        req.on('end',async()=>{
            let user = qs.parse(body)
            await t.sendMail({
                from:'vedprakashvp0123@gmail.com',
                to:user.email,
                subject:"Test Email",
                text:"This is test email send by Nodejs code from online class"
            })
            res.end("Email sent")
        })
    }
})


server.listen(3000,()=>{
    console.log("Server is running");    
})
