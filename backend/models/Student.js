const mongoose = require("mongoose")

const studentSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

attendance:{
type:Number,
required:true
},

studyHours:{
type:Number,
required:true
},

internalMarks:{
type:Number,
required:true
},

assignment:{
type:Number,
required:true
},

previousGrade:{
type:Number,
required:true
},

prediction:{
type:String,
default:"Pending"
}

},{timestamps:true})

module.exports = mongoose.model("Student", studentSchema)