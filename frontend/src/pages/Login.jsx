import { useNavigate } from "react-router-dom";

const Login = () => {

const navigate = useNavigate();

const handleLogin = () => {
navigate("/dashboard");
};

return (

<div className="flex items-center justify-center h-screen">

<div className="bg-white shadow p-6 rounded">

<h2 className="text-xl mb-4">Login</h2>

<input 
placeholder="Username"
className="border p-2 w-full mb-3"
/>

<input 
placeholder="Password"
type="password"
className="border p-2 w-full mb-3"
/>

<button 
onClick={handleLogin}
className="bg-blue-500 text-white p-2 w-full"
>
Login
</button>

</div>

</div>

);
};

export default Login;