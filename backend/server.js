require('dotenv').config();
const express=require('express');
const routes=require('./routes/workouts');
const mongoose=require('mongoose');//use below the routes
const app=express();

//middlewares
app.use(express.json());// to access req.body

//custom middleware
app.use((req,res,next)=>{
    console.log(req.path,req.method);
    next();
})

//PORT
const PORT=5000 || process.env.PORT;

//Routes
app.use('/api/workouts',routes);

//connect to db
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('Connected to DB');
    //Listen to PORT only after successful connection to DB
        app.listen(PORT,()=>{
        console.log('Listening on',PORT);

});
}).catch((err)=>{//asynchronous function hence then and catch
    console.log(err);
})

