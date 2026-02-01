//to control all the workout routes,since in the routes file we have defined just the routes related to workouts
 const Workout=require('../models/workout');
 const mongoose=require('mongoose');

 //get all workouts

 const getWorkouts=async(req,res)=>{
    const workouts=await Workout.find({}).sort({createdAt:-1});//-1 for descending order and curly braces for object passed to find all documents
    res.status(200).json(workouts);
 }

 //get a single workout

 const getWorkout=async(req,res)=>{
    const id=req.params.id;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:'No such workout'});
    }
    const workout=await Workout.findById(id);
    if(!workout){
        return res.status(404).json({error:'No such workout'});
    }
     res.status(200).json(workout);
 }
 
 //post a workout   

 const createWorkout=async (req,res)=>{
    const {title,reps,load}=req.body;
    try{
        const workout=await Workout.create({title,reps,load});
        res.status(200).json(workout);
    }catch(errr){
        console.log(errr);
    }
    
}

 //delete a workout
const deleteWorkout=async(req,res)=>{
    const id =req.params.id;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:'No such workout'});
    }
    const workout=await Workout.findOneAndDelete({_id:id});
    if(!workout){
        return res.status(404).json({error:'No such workout'})
    }
    res.status(200).json(workout);
    
}
    
 //update a workout

 const updateWorkout= async(req,res)=>{
    const id=req.params.id;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:'No such workout'});
    }
    const workout=await Workout.findOneAndUpdate({_id:id},req.body,{new:true});//to return the updated document
    if(!workout){
        return res.status(404).json({error:'No such workout'})
    }
    res.status(200).json(workout);
 }
 module.exports={createWorkout,getWorkouts,getWorkout,deleteWorkout,updateWorkout};