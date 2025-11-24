// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Chatbot from "./pages/Chatbot";
import Recommendations from "./pages/Recommendations";
import Quiz from "./pages/Quiz";
import Admin from "./pages/Admin";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;


// src/pages/Login.js
import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // 🔑 PLACEHOLDER: Add your Firebase authentication code here
    console.log("Login attempted with:", email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-sky-400 to-purple-400">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-[400px] text-center">
        <div className="flex justify-center mb-6">
          <img
            src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
            alt="user"
            className="w-24 h-24 rounded-full"
          />
        </div>
        <h2 className="text-2xl font-semibold mb-6">User Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email Id"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none"
            required
          />
          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-500 cursor-pointer hover:underline">
          Forgot Username / Password?
        </p>
      </div>
    </div>
  );
}

export default Login;


// src/pages/Dashboard.js
function Dashboard() {
  return <h1 className="p-6 text-xl">Student Dashboard (Coming Soon)</h1>;
}
export default Dashboard;

// src/pages/Chatbot.js
function Chatbot() {
  return <h1 className="p-6 text-xl">AI Chatbot (Coming Soon)</h1>;
}
export default Chatbot;

// src/pages/Recommendations.js
function Recommendations() {
  return <h1 className="p-6 text-xl">Career Recommendations (Coming Soon)</h1>;
}
export default Recommendations;

// src/pages/Quiz.js
function Quiz() {
  return <h1 className="p-6 text-xl">Assessment Module (Coming Soon)</h1>;
}
export default Quiz;

// src/pages/Admin.js
function Admin() {
  return <h1 className="p-6 text-xl">Admin Panel (Coming Soon)</h1>;
}
export default Admin;
