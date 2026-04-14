import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import Prediction from "./pages/Prediction";
import Result from "./pages/Result";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/add-student" element={<AddStudent/>}/>
        <Route path="/prediction" element={<Prediction/>}/>
        <Route path="/result" element={<Result/>}/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;