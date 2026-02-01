 const express=require('express');
const { create } = require('../models/workout');
 const router=express.Router();
 const {createWorkout,getWorkouts,getWorkout,deleteWorkout,updateWorkout}=require('../controllers/workout');

 //Get all workouts
 router.get('/',getWorkouts);

 //Get a single workout
    router.get('/:id',getWorkout);

//post workout
router.post('/',createWorkout);
//delete a workout
router.delete('/:id',deleteWorkout);
//update a workout
router.patch('/:id',updateWorkout);
 module.exports=router;