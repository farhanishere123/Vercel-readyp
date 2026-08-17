const fs=require('fs');
if(!fs.existsSync('index.html')) throw new Error('index.html is missing');
console.log('Turf Trap static build OK');
