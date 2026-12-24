
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from Areeba asif Abbasi (PAF RECOMMENDED CANDIDATE) - DevOps Lecture 08 CI/CD Assignment!');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
