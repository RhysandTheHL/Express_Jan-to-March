Laboratory Activity: Express.js Fundamentals
Objective
At the end of this activity, students should be able to:
- Install and set up Express.js
- Create a basic server
- Use HTTP methods (GET, POST, PUT, DELETE)
- Implement basic routing
- Use route parameters
- Use query parameters
Part 1 – Setup (Individual Activity)
1. Create a new folder named: express-activity
2. Open terminal inside the folder.
3. Initialize Node project:
npm init -y
4. Install Express:
npm install express
5. Create a file named server.js
Part 2 – Basic Server
Create a basic Express server that:
- Runs on port 3000
- Displays &#39;Welcome to Express Activity&#39; when accessing http://localhost:3000/
Use: app.get()
Part 3 – HTTP Methods Practice
Create the following routes:
- GET /student → Display &#39;List of students&#39;
- POST /student → Display &#39;Student created&#39;
- PUT /student → Display &#39;Student updated&#39;
- DELETE /student → Display &#39;Student deleted&#39;
Test using Browser (GET) and Postman (POST, PUT, DELETE).
Part 4 – Route Parameters
Create route: /students/:id
Example: http://localhost:3000/students/101
Output: Student ID: 101
Use: req.params.id
Part 5 – Multiple Route Parameters

Create route: /students/:studentId/courses/:courseId
Example: http://localhost:3000/students/101/courses/ITEC321
Output:
Student ID: 101
Course ID: ITEC321
Part 6 – Query Parameters
Create route: /search
Example: http://localhost:3000/search?name=Vincent&amp;course=ITEC321
Output:
Name: Vincent
Course: ITEC321
Use: req.query.name and req.query.course
Challenge Task (Higher Points)
Create route: /calculator
Example: http://localhost:3000/calculator?num1=10&amp;num2=5&amp;operation=add
Operations:
- add
- subtract
- multiply
- divide
Expected Output:
Result: 15
