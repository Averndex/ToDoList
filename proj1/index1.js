// const os = require('os')
// let res = os.platform()
// console.log(res)

// const my_math = require('./my_math')
// let rest = my_math.add(4, 5)
// let rest2 = my_math.minus(4, 5)
// console.log(rest, rest2)

//  const fs = require('fs')

// // let result = fs.readFile('some.txt', 'utf-8', (err, data)=>{
// // fs.writeFileSync('some.txt', data + '\ddddd', (err data) = >)
// // })
// // console.log(result)

// // fs.mkdirSync('text-files')
// fs.mkdir('text-files')

const http = require('http')
const fs = require('fs')

let server = http.createServer((req, res) => {
    res.writeHead(200,{'content-type': 'text/html; charset-utf-8'} ) 
    if(req.url == '/')
        fs.createReadStream('./index.html').pipe(res)
    else if(req.url =='/about')
        fs.createReadStream('./about.html').pipe(res)
    else
       fs.createReadStream('./error.html').pipe(res) 
})

const PORT = 3000
const HOST = 'localhost'

server.listen(PORT, HOST, () => {
    console.log(`сервер запущен: http://${HOST}:${PORT}`)
})