const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const listingSchema=new Schema({
    title:{
        type:String,
        required:true
    },
    description:String,
    image:{
        filename:{
        type:String,
        default:"https://www.google.com/imgres?q=trees&imgurl=https%3A%2F%2Fs3-eu-west-1.amazonaws.com%2Fblog-ecotree%2Fblog%2F0001%2F01%2Fad46dbb447cd0e9a6aeecd64cc2bd332b0cbcb79.jpeg&imgrefurl=https%3A%2F%2Fecotree.green%2Fen%2Fblog%2Fwhat-is-a-tree&docid=fIHVXVCpTHa0AM&tbnid=uRrQ9G2NBicDRM&vet=12ahUKEwjdwKSftuKPAxV9yTgGHaXCMkwQM3oECBsQAA..i&w=1023&h=680&hcb=2&ved=2ahUKEwjdwKSftuKPAxV9yTgGHaXCMkwQM3oECBsQAA"
    },
       url:{
        type:String,
        default:"https://www.google.com/imgres?q=trees&imgurl=https%3A%2F%2Fs3-eu-west-1.amazonaws.com%2Fblog-ecotree%2Fblog%2F0001%2F01%2Fad46dbb447cd0e9a6aeecd64cc2bd332b0cbcb79.jpeg&imgrefurl=https%3A%2F%2Fecotree.green%2Fen%2Fblog%2Fwhat-is-a-tree&docid=fIHVXVCpTHa0AM&tbnid=uRrQ9G2NBicDRM&vet=12ahUKEwjdwKSftuKPAxV9yTgGHaXCMkwQM3oECBsQAA..i&w=1023&h=680&hcb=2&ved=2ahUKEwjdwKSftuKPAxV9yTgGHaXCMkwQM3oECBsQAA"
       }
    },
    price:Number,
    location:String,
    country:String,
    reviews:[
        {
           type:Schema.Types.ObjectId,
           ref:"Review",
        },
    ],
});

const Listing=mongoose.model("Listing", listingSchema);
module.exports=Listing;