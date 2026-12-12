const mongoose = require("mongoose");

main()
	.then(() => {
		console.log("connection successful");
	})
	.catch((err) => console.log(err));

async function main() {
	await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}

const bookSchema = new mongoose.Schema({
	title: {
		type: String,
		required: true, //matlb humesha title ki value available
		//hogi hi hogi
	},
	author: {
		type: String,
	},
	price: {
		type: Number,
	},
	discount: {
		type: Number,
		default: 0,
	},
	category: {
		type: String,
		enum: ["fiction", "non-fiction"],
	},
	genre: [String],
});

const Book = mongoose.model("Book", bookSchema);

Book.findByIdAndUpdate(
	"6b1d4abc63f3daee24a12b0d",
	{ price: -100 },
	{ runValidators: true },
)
	.then((res) => {
		console.log(res);
	})
	.catch((err) => {
		console.log(err);
	});

// let book1 = new Book({
// 	title: "Marvel Comics v2",
// 	//  jab title hta diya toh message mai
// 	//aya book validation failed yani schema ke andr kuch rules define
// 	//kiye the jine follow nhi kar paye that's why validation failed
// 	price: 600,
// 	genre: ["comics", "superheroes","fiction"],
// });

// book1
// 	.save()
// 	.then((res) => {
// 		console.log(res);
// 	})
// 	.catch((err) => {
// 		console.log(err);
// 	});
