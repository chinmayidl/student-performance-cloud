import { useEffect, useState } from "react";
import API from "../services/api";
import MainLayout from "../layouts/MainLayout";

const Dashboard = () => {

const [students,setStudents] = useState([]);

useEffect(()=>{
fetchStudents();
},[]);

const fetchStudents = async ()=>{
const res = await API.get("/students");
setStudents(res.data);
};

const total = students.length;

const atRisk = students.filter(
student => student.prediction < 40
).length;

return (

<MainLayout>

<h1 className="text-2xl font-bold mb-6">
Dashboard
</h1>

<div className="grid grid-cols-3 gap-6">

<div className="bg-blue-500 text-white p-6 rounded shadow">
<h3>Total Students</h3>
<p className="text-3xl font-bold">
{total}
</p>
</div>

<div className="bg-green-500 text-white p-6 rounded shadow">
<h3>Predictions</h3>
<p className="text-3xl font-bold">
{total}
</p>
</div>

<div className="bg-red-500 text-white p-6 rounded shadow">
<h3>At Risk</h3>
<p className="text-3xl font-bold">
{atRisk}
</p>
</div>

</div>

</MainLayout>

);

};

export default Dashboard;