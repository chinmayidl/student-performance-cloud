import { useState } from "react";
import API from "../services/api";
import MainLayout from "../layouts/MainLayout";

const AddStudent = () => {

const [form,setForm] = useState({
name:"",
attendance:"",
studyHours:"",
internalMarks:"",
assignment:"",
previousGrade:""
});

const [prediction,setPrediction] = useState(null);

const handleChange = (e)=>{
setForm({
...form,
[e.target.name]:e.target.value
});
};
const handleSubmit = async (e)=>{
e.preventDefault();

try{

const res = await API.post("/students/add",form);

console.log("Response from backend:", res.data); // DEBUG

setPrediction(res.data.prediction);

}catch(error){

console.log("Error:", error); // DEBUG

}

};

return(

<MainLayout>

<h2 className="text-xl mb-4">Add Student</h2>

<form 
onSubmit={handleSubmit} 
className="grid grid-cols-2 gap-4 bg-white p-6 rounded shadow"
>

<input name="name" placeholder="Name" onChange={handleChange} className="border p-2"/>

<input name="attendance" placeholder="Attendance" onChange={handleChange} className="border p-2"/>

<input name="studyHours" placeholder="Study Hours" onChange={handleChange} className="border p-2"/>

<input name="internalMarks" placeholder="Internal Marks" onChange={handleChange} className="border p-2"/>

<input name="assignment" placeholder="Assignment" onChange={handleChange} className="border p-2"/>
<select 
name="previousGrade" 
onChange={handleChange} 
className="border p-2"
>

<option value="">Select Grade</option>
<option value="5">A</option>
<option value="4">B</option>
<option value="3">C</option>
<option value="2">D</option>
<option value="1">F</option>

</select>

<button className="col-span-2 bg-blue-500 text-white p-2 rounded">
Predict
</button>

</form>

{prediction && (

<div className="mt-6 bg-green-100 p-4 rounded">

<h3 className="text-lg font-bold">
Prediction Result
</h3>

<p className="text-2xl text-green-600">
{prediction}
</p>

</div>

)}

</MainLayout>

);

};

export default AddStudent;