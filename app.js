const express = require('express');
const mongoose = require('mongoose');
const Listing = require('./models/listing.js');
const path = require('path');
const methodoverride = require('method-override');
const app = express();
const ejsMate = require('ejs-mate');

app.engine( "ejs" ,ejsMate);
app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname,"views"));
app.use(express.urlencoded({extended : true}));
app.use(methodoverride('_method'));
app.use(express.static(path.join(__dirname,"/public")));

 
const MongoUrl = 'mongodb://127.0.0.1:27017/wanderlust';

async function main() {
    await mongoose.connect(MongoUrl); 
    console.log("MongoDB connected");
}

main().catch(err => console.log("DB connection error:", err));

app.get('/',(req , res)=>{
    res.send("root ...")
})

// /reading..
app.get('/listings' ,async (req, res)=>{
    const alllist = await Listing.find();
    res.render('listings/index.ejs',{alllist});
})

app.get('/testlisting' ,async (req , res)=>{
    const list1 = new Listing({
        title :"My villa ",
        description:"new villa",
        location:"Goa",
        price: 450000,
        country: "India",
    });

    await list1.save();

    console.log("sample was saved ..");
    res.send(" successfull");

})
// creating...
app.get('/listings/new' ,(req,res)=>{
    res.render('listings/new.ejs');
}) 

app.post('/listings' , async (req , res)=>{
    // let { title , description, price , location , country }= req.body;
    let newlisting = new Listing(req.body.listing);
    await newlisting.save();
    res.redirect('/listings');

})
app.get('/listings/:id' , async(req , res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs" , {listing});
});


// update.....
app.get('/listings/:id/edit' ,async (req ,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs" , {listing});
})


app.put("/listings/:id" ,async (req , res)=>{
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id , {...req.body.listing});
    res.redirect(`/listings/${id}`);
})

// delete....

app.delete('/listings/:id' ,async (req , res)=>{
    let {id }= req.params;
    let del_list = await Listing.findByIdAndDelete(id);
    console.log(del_list);
    res.redirect('/listings');
})

app.listen(8080 , (req ,res)=>{
    console.log(" server is listening .....");
})