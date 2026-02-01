//schema
const mongoose=require('mongoose');
const Schema=mongoose.Schema;
const workoutSchema=new Schema({
    title:{
        type:String,
        required:true
    },
    reps:{
        type:Number,
        required:true
    },
    load:{
        type:Number,
        required:true
    }
},{timestamps:true});//second argument to automatically create createdAt and updatedAt fields

//create model
module.exports=mongoose.model('Workout',workoutSchema);
