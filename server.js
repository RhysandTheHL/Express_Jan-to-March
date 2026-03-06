// // const http = require("http");

// // const server = http.createServer((req,res) => {
// //     res.statusCode =200;
// //     res.setHeader("Content-Type", "text/plain");
// //     res.end("Welcome to the Node.js Tutorial sabie");

// // });

// // server.listen(3000,()=> {
// //     console.log(
// //         "Server is running on http://localhost:3000"
// //     );
// // });

// const express = require('express');
// const app = express();

// // Middleware to parse JSON
// app.use(express.json());

// // ==============================
// // Part 2 – Basic Server
// // ==============================
// app.get('/', (req, res) => {
//   res.send('Welcome to Express Activity');
// });

// // ==============================
// // Part 3 – HTTP Methods Practice
// // ==============================
// app.get('/student', (req, res) => {
//   res.send('List of students');
// });

// app.post('/student', (req, res) => {
//   res.send('Student created');
// });

// app.put('/student', (req, res) => {
//   res.send('Student updated');
// });

// app.delete('/student', (req, res) => {
//   res.send('Student deleted');
// });

// // ==============================
// // Part 4 – Route Parameters
// // ==============================
// // app.get('/students/:id', (req, res) => {
// //   const id = req.params.id;
// //   res.send(Student ID: ${id});
// // });

// // ==============================
// // Part 5 – Multiple Route Parameters
// // ==============================
// app.get('/students/:studentId/courses/:courseId', (req, res) => {
//   const { studentId, courseId } = req.params;
//   res.send(Student ID: ${studentId}\nCourse ID: ${courseId});
// });

// // ==============================
// // Part 6 – Query Parameters
// // ==============================
// app.get('/search', (req, res) => {
//   const { name, course } = req.query;
//   res.send(Name: ${name}\nCourse: ${course});
// });

// // ==============================
// // Challenge Task – Calculator
// // ==============================
// app.get('/calculator', (req, res) => {
//   const num1 = parseFloat(req.query.num1);
//   const num2 = parseFloat(req.query.num2);
//   const operation = req.query.operation;

//   let result;

//   switch (operation) {
//     case 'add':
//       result = num1 + num2;
//       break;
//     case 'subtract':
//       result = num1 - num2;
//       break;
//     case 'multiply':
//       result = num1 * num2;
//       break;
//     case 'divide':
//       result = num2 !== 0 ? num1 / num2 : 'Cannot divide by zero';
//       break;
//     default:
//       return res.send('Invalid operation');
//   }

//   res.send(Result: ${result});
// });

// // ==============================
// // Server Listener
// // ==============================
// app.listen(3000, () => {
//   console.log('Server running on http://localhost:3000');
// });