require('dotenv').config({path:'./.env'})

const port = process.env.PORT || 3000

const http = require('http')

const server = http.createServer((req, res)=>{
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html;charset=utf-8');
    res.end('le serveur Node.js dit <b>YOOOOOOO !!!</b>')

})

server.listen(port, ()=>{
    console.log(`Le server ecoute sur http:localhost:${port}/`)
})