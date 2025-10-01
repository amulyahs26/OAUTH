import React, { useEffect, useState } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route, Link, useNavigate} from "react-router-dom";


function Login() {
    return (
        <div>
            <h2>Login page</h2>
            <a href="http://localhost:5000/auth/google">
            <button>Login with Google</button>
            </a>
        </div>
    )
}

function Dashboard() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:5000/auth/user", { withCredentials: true})
        .then(res => setUser(res.data))
        .catch(() => navigate("/login"));
    }, [navigate]);

    return ( 
        <div>
            <h2>Dashboard</h2>
            { user ? (
                <>
                    <p>Welcome, {user.displayName}</p>
                    <a href = "http://localhost:5000/auth/logout"><button>logout</button></a>
                </>
            ) : <p>Loading...</p>}
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
        <nav>
            <Link to="/login">Login</Link> | <Link to="/dashboard">Dashboard</Link>
        </nav>
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        </BrowserRouter>
    )
}

export default App;