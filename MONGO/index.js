const mongoose = require('mongoose');

// mongoose.connect('mongodb://127.0.0.1:27017/test'); isi ko likhne ka 
//ek aur tarika neeche likha hai 

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}