const fs = require('fs');

fs.readFile('log.txt', 'utf8', (err, data) => {
    if (err) throw err;
    const updateData = data.replace('This is newline', 'Hello World');
     
    fs.writeFile('log.txt', updateData, err => {
        if (err) throw err;
        console.log('File updated successfully');
     });
    });


//step 1: Creating a File

// fs.writeFile('log.txt','\n This is node.js', err =>{
//     if(err) throw err;
//     console.log('File Created');
// });

//step 2: Reading a File

// fs.readFile('log.txt','utf8', (err,data) =>{
//     if(err) throw err;
//     console.log(data);
// });

//step 3: Updating a File or Adding something to the file

// fs.appendFile('log.txt','\n This is newline', err =>{
//     if(err) throw err;
//     console.log('File Updated');
// });

//step 4: Relacing a specific line in a file

// fs.readFile('log.txt', 'utf8', (err, data) => {
//     if (err) throw err;
//     const updateData = data.replace('This is newline', 'Hello World');
     
//     fs.writeFile('log.txt', updateData, err => {
//         if (err) throw err;
//         console.log('File updated successfully');
//      });
//     });

// Step 5: creating a folder

// fs.mkdir('uploads', (err) => {
//     if (err) throw err;
//     console.log('folder created successfully');
// });

// Step 6: deleting a file
// fs.unlink('sample.txt', err =>{
//     if(err) throw err;
//     console.log('File Deleted successfully');
// });

