//models ke andr phela model listing.js, iske andr pura model banayenge fir is model ko schema ko
//export kar denge and ussse app.js ke andr use karenge

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
	title: {
		type: String,
		required: true,
	},
	description: String, //chahe toh kafi sari cheezon ko required khe sakte hai aur constraints bhi laga sakte hai
	//default image add kar sakte hai agar user ne image nahi dala toh
	image: {
		//mongoose doucmentation  mai schemas mai virtuals ke andr properties ko get and set karne ke liye
		//kuch kuch functions likh sakte hai to set value
		url: {
			type: String,
			default:
				"https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", //yeh apne liye hai think it as
			set: (v) =>
				v === ""
					? "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" //this is for user
					: v,
		},
	},
	price: Number,
	location: String,
	country: String,
}); //abb issi schema ko use karke ek model create karne wale hain

const Listing = mongoose.model("Listing", listingSchema); //then iss model ko export karne wale hai
//app.js ke andr
module.exports = Listing;
