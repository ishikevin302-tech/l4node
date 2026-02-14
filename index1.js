var http = require('http');
http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.write('Hello World! my names is kevin');
  res.end();
}).listen(3000);

console.log('server is running at http://127.0.0.1:3000/');
