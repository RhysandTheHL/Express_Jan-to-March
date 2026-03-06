//FEB 20, 2026
const express = require('express');
const app = express();

const hostname = "127.0.0.1";
const port = 3000;

app.get('/',(req,res) =>{
    res.send('Get request to the Homepage');
});

app.get('/about',(req,res) =>{
    res.send('About Page');
});

app.post('/',(req,res)=>{
    res.send(`POST request to the homepage`);
});

app.get('/users/:userId/books/:bookId',(req,res)=>{        
    res.send(`User ID:${req.params.userId},
            Book ID:${req.params.bookId}`);
});

app.get('/search',(req,res)=>{
    res.send(`User:${req.query.user},
        Book:${req.query.book ||'none'}`);
});
  
app.use((req,res)=>{
    res.status(404).send('404-Page not found')
});

app.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}`);
});


//MARCH 6 DISCUSSION
// const express = require('express');
// const app = express();

app.use((req, res, next) => {
    console.log('middleware');
    next();
});

app.use((req, res, next) => {
    console.log('middleware checkpoint');
    next();
});

app.get('/', (req, res) => {
    console.log('final');
    res.send('Hello World');
});
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});