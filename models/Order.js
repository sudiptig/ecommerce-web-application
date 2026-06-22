const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  userId:String,
  products:Array,
  totalPrice:Number,
  status:{
    type:String,
    default:"Pending"
  }
});

module.exports = mongoose.model("Order", OrderSchema);