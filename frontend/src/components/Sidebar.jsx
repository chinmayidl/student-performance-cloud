import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-5">

      <h2 className="text-2xl font-bold mb-6">
        Dashboard
      </h2>

      <ul className="space-y-4">

        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>

        <li>
          <Link to="/add-student">Add Student</Link>
        </li>

        <li>
          <Link to="/prediction">Prediction</Link>
        </li>

        <li>
          <Link to="/result">Results</Link>
        </li>

      </ul>

    </div>
  );
};

export default Sidebar;