const express = require('express');
const app = express();

app.use (express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));

app.get('/', (req, res) =>{
    res.sendFile(__dirname + '/public/login.html');
});

// app.post('/login/', (req, res) =>{
//     console.log(req.body);
//     res.send('Login');
// });

app.use(express.urlencoded({extended: true}));
app.post('/login', (req, res) =>{
    console.log(req.body);
    res.send('Form data received');
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});