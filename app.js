const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Asalam o Alikum from Areeba Asif Abbasi (PAF RECOMMENDED CANDIDATE) - Automatic CI/CD Pipeline Test!');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});