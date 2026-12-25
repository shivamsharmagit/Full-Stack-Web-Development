const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
//database ko connect karne se phele mongo db ki services ko start kar lein
//and mongo shell mai jakar test jarur kar lein

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust"; //wanderlust cause hum iss database se connect karna chahte hai

main()
	.then(() => {
		console.log("connected to DB");
	})
	.catch((err) => {
		console.log(err);
	});
//database abhi mongo ke andr save nhi hua hoga cause abhi koi models and collections nahi banaye hai naa hi kisi naye data ko insert kiya hai
async function main() {
	await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true })); //taki saara data jo request ke andr aa rha hai woh parse ho paye
app.use(methodOverride("_method"));

app.get("/", (req, res) => {
	res.send("Hi I am root");
});

//Index Route
app.get("/listings", async (req, res) => {
	const allListings = await Listing.find({});
	res.render("listings/index.ejs", { allListings }); //views naam ka folder and usme listings naam ka cause jab aur users naam ka collection baneynge toh user se related views ko alag se rakh rahe hoenge
	//har ek different type ke model ke liye separate segregation ho jayega
});

//New Route
app.get("/listings/new", (req, res) => {
	//"/listings/new" jab yeh url mai search ho rha hai tab dikkat ho rahi hai cause show route mai /listings/:id phele likha hua hai toh iss new ko
	//app.js id samajh rha hai new id ko db mai search kiya jaa rha hai aur woh mill nhi rhi hai toh new route ko show route se upr
	//rakhenge taki koi confusion naa rhe
	res.render("listings/new.ejs");
});

//Show Route
app.get("/listings/:id", async (req, res) => {
	let { id } = req.params;
	const listing = await Listing.findById(id); // abb jo bhi data aayega usse pass kar denge show.ejs ko
	res.render("listings/show.ejs", { listing });
});

//Create Route
app.post("/listings", async (req, res) => {
	//async type ka function cause database ke andr changes karne wale hai
	//sabse phele now req ki body se object nikalne wale hai
	// let {title, description, image, price, country, location} = req.body; //this is one of doing this
	//another way is in saare variables ko jo new.ejs ke andr hai inhe object ka field bna dein object ki key bna dein
	// let listing = req.body.listing;
	const newListing = new Listing(req.body.listing);
	await newListing.save();
	res.redirect("/listings"); //now a javascript object print ho gyi hai directly ise  model ke document ke andr instance ke andr convert kar skte hai how is that ise pass kar
	//denge new listing ke andr toh humare pass ek instance aa jayegi toh ek nayi listing ko create karenge and ek variable ke andr store kra denge
});

//Edit Route
app.get("/listings/:id/edit", async (req, res) => {
	//yha se render karayenge edit wale form ko
	let { id } = req.params;
	const listing = await Listing.findById(id);
	res.render("listings/edit.ejs", { listing });
});


//Update Route
app.put("/listings/:id", async(req,res) =>{
	let{id} = req.params;
	await Listing.findByIdAndUpdate(id, {...req.body.listing})//req.body.listing is a js object jiske andr sare ke sare parameters hain
	//destructure karke unn parameters ko individual values ke andr convert karenge jisko nayi updated value ke andr pass kar denge
	res.redirect(`/listings/${id}`);
});


//Delete Route
app.delete("/listings/:id", async (req,res) =>{
	let{id} = req.params;
	let deletedListing = await Listing.findByIdAndDelete(id);
	console.log(deletedListing);
	res.redirect("/listings");
})

// app.get("/testListing", async(req,res)=>{
//     let sampleListing = new Listing({
//         title: "My New Villa",
//         description: "By the beach",
//         price: 1200,
//         location: "Calangute, Goa",
//         country: "India",
//     });

//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("successful testing");
// });

app.listen(8080, () => {
	console.log("server is listening on port 8080");
});
