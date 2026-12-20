const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
	from: {
		type: String,
		required: true,
	},
	to: {
		type: String,
		required: true,
	},
	msg: {
		type: String,
		maxLength: 50,
	},
	created_at: {
		type: Date,
		required: true,
	},//updated at ka bhi option hota hai create it as homework problem
});

const Chat = mongoose.model("Chat", chatSchema);

module.exports = Chat;
