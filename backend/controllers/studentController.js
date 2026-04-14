const predict = require("../ml/predict")
const Student = require("../models/Student")

const addStudent = async (req,res)=>{

try{

const {

name,
attendance,
studyHours,
internalMarks,
assignment,
previousGrade

} = req.body

const prediction = await predict([
Number(attendance),
Number(studyHours),
Number(internalMarks),
Number(assignment),
Number(previousGrade)
])

const student = new Student({

name,
attendance,
studyHours,
internalMarks,
assignment,
previousGrade,
prediction

})

await student.save()

res.status(201).json(student)

}catch(error){

res.status(500).json(error)

}

}

// Get All Students

const getStudents = async (req,res)=>{

try{

const students = await Student.find()

res.json(students)

}catch(error){

res.status(500).json(error)

}

}

module.exports = {

addStudent,
getStudents

}