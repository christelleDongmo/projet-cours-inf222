const express=require("express");
const courseRoutes=require("./routes/courses.routes");
const app=express();

app.use(express.json());
app.use("/courses",courseRoutes);

module.exports=app;