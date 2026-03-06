const http = require('http');
const os = require('os');
const fs = require('fs');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  if (req.url === '/') {
    res.end(`<h1> Welcome to Home</h1>`);
    console.log('Home page is visited');
  } else if (req.url === '/about') {
    res.end(`
      <h1>About Us</h1>
      <p>Crzy</p>
      <p> Platform: ${os.platform()}</p>
      <p> arch: ${os.arch()}</p>
      <p> total mem: ${os.totalmem()}</p>
      <p> version: ${os.version()}</p>
      `);
    console.log(`
      \n About Us!!
      Platform: ${os.platform()}
      arch: ${os.arch()}
      total mem: ${os.totalmem()}
      version: ${os.version()}
      `);
  } else if (req.url === '/profile') {
    fs.readFile("log.txt", "utf8", (err, data) =>{
      if(err){
        res.end('<h1>Error reading file </h1>');
      } else{
        res.end(`<pre>${data}</pre`);
      }
    });
    console.log(`${data}`);
  } else if (req.url === '/author') {
    res.end(`
      <h1> Package </h1>
      <p> author: ${packageinfo.author}</p>
      <p> liscense ${packageinfo.description}</p>
      `);
    console.log(`
      Package!!
      author: ${packageinfo.author}
      license ${packageinfo.description}
      `);
  } else{
    res.end('<h1> 404 </h1>');
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});