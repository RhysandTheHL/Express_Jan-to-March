// const fs = require('fs');

// fs.mkdir('uploads', (err) => {
//     if (err) throw err;
//     console.log('folder created successfully');
// });

// fs.writeFile('sample.txt','\n damn to hell jhhhhhhjh.js', err =>{
//     if(err) throw err;
//     console.log('File Created');
// });

// fs.unlink('sample.txt', err =>{
//     if(err) throw err;
//     console.log('File Deleted successfully');
// });

const os = require('os');

console.log('Operating System Info:');
console.log(`Type: ${os.type()}`);
console.log(`Platform: ${os.platform()}`);
console.log(`Architecture: ${os.arch()}`);
console.log(`Total Memory: ${(os.totalmem() / 1024 ** 3).toFixed(2)} GB`);
console.log(`Free Memory: ${(os.freemem() / 1024 ** 3).toFixed(2)} GB`);
console.log(`Uptime: ${(os.uptime() / 3600).toFixed(2)} hours`);
console.log(`CPU Info: ${os.cpus().length} cores`);
console.log(`Hostname: ${os.hostname()}`);
console.log(
  `Network Interface: ${JSON.stringify(os.networkInterfaces(), null, 2)}`,
);
console;
