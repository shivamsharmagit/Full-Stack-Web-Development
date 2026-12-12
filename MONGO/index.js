const mongoose = require("mongoose");

// mongoose.connect('mongodb://127.0.0.1:27017/test'); isi ko likhne ka
//ek aur tarika neeche likha hai

main()
	.then(() => {
		console.log("connection successful");
	})
	.catch((err) => console.log(err));

async function main() {
	await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema = new mongoose.Schema({
	name: String,
	email: String,
	age: Number,
});

const User = mongoose.model("User", userSchema);

User.findOneAndDelete({name: "Eve"}).then((res)=>{
  console.log(res);
})




// User.findByIdAndUpdate({_id:"6b1cf81220c0732efb06c85b"}, { age: 56 },{new:true}).then((res) => {
// 	console.log(res);
// })
// .catch((err) => {
//   console.log(err);
// });
// User.findOne({ _id: "6b1cf81220c0732efb06c85c" })
// 	.then((res) => {
// 		console.log(res);
// 	})
// 	.catch((err) => {
// 		console.log(err);
// 	});

// const user1 = new User({
// 	name: "Adam",
// 	email: "adam@yahoo.in",
// 	age: 48,
// });

// User.insertMany([
// 	{ name: "Tony", email: "tony@gmail.com", age: 50 },
// 	{ name: "Peter", email: "peter@gmail.com", age: 30 },
// 	{ name: "Bruce", email: "bruce@gmail.com", age: 47 },
// ]).then((res) => {
// 	console.log(res);
// });

// const user2 = new User({
//   name:"Eve",
//   email: "eve@yahoo.in",
//   age: 48,
// });

// user2.save()
// .then((res)=>{
//   console.log(res);
// })
// .catch((err) => {
//   console.log(err);
// })
