const http = require('http')
const fs = require('fs')
const qs = require('querystring')
const server = http.createServer((req, res) => {
    if (req.url == '/' && req.method == 'GET') {
        res.end(fs.readFileSync('form.html', 'utf8'))
    } else if (req.url == '/save' && req.method == 'POST') {
        let body = ''
        req.on('data', (d) => body += d)
        req.on('end', () => {
            let finalData = qs.parse(body)
            console.log(finalData);

            fs.writeFile('user.json', JSON.stringify(finalData, null, 2), (data, err) => {
                if (err) {
                    console.log(err);
                } else {
                    res.end('Data Saved Successfully')
                }
            })
        })
    }
    else {
        res.end('Invalid Request')
    }
})


server.listen(3000, () => {
    console.log('Server is running on port 3000')
})