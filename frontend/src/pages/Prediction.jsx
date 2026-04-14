import { useEffect, useState } from "react";
import API from "../services/api";
import MainLayout from "../layouts/MainLayout";

const Prediction = () => {

const [students,setStudents] = useState([]);

useEffect(()=>{

const fetchData = async ()=>{

try{

const res = await API.get("/students");

setStudents(res.data);

}catch(error){

console.log(error);

}

};

fetchData();

},[]);

return(

<MainLayout>

<h2 className="text-xl mb-4">Prediction Page</h2>

<div className="bg-white p-4 rounded shadow">

<table className="w-full border">

<thead>

<tr className="bg-gray-200">

<th className="p-2">Name</th>
<th className="p-2">Prediction</th>

</tr>

</thead>

<tbody>

{students.map((s)=>(
<tr key={s._id}>

<td className="border p-2">{s.name}</td>
<td className="border p-2">{s.prediction}</td>

</tr>
))}

</tbody>

</table>

</div>

</MainLayout>

);

};

export default Prediction;