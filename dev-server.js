const http = require("node:http")
const fs = require("node:fs")
const path = require("node:path")

const indexHtml = fs.readFileSync(path.join(__dirname, "index.html"))
const port = Number(process.env.PORT) || 3000

http
  .createServer((request, response) => {
    if (request.url !== "/" && request.url !== "/index.html") {
      response.writeHead(404)
      response.end("Not Found")
      return
    }

    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
    response.end(indexHtml)
  })
  .listen(port, "0.0.0.0")
