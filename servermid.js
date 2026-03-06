const express = require('express');
const app = express();

app.use (express.json());

app.post('/login/', (req, res) =>{
    console.log(req.body);
    res.send('Login');
});


server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});