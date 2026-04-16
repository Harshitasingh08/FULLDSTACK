import {
	BrowserRouter as Router,
	Routes,
	Route,
	Navigate,
	Link,
} from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Profile from "./components/Profile";
import MyAds from "./components/MyAds";
import "./App.css";

function App() {
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// Check if user is authenticated by checking for token in localStorage
		const token = localStorage.getItem("token");
		if (token) {
			setIsAuthenticated(true);
		}
		setLoading(false);
	}, []);

	const handleGlobalLogout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		setIsAuthenticated(false);
	};

	if (loading) {
		return (
			<div className="doodle-bg min-h-screen flex items-center justify-center">
				<div className="glass-card p-8 rounded-2xl shadow-2xl text-center max-w-md mx-auto">
					<div className="ad-doodle w-20 h-20 mx-auto mb-4 animate-pulse"></div>
					<div className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-2">Loading Culex...</div>
					<div className="text-gray-600">University Marketplace</div>
				</div>
			</div>
		);
	}

	return (
	<Router>
			<div className="doodle-bg min-h-screen">
				{/* Global Navbar */}
				<nav className="glass-card backdrop-blur-md bg-white/80 sticky top-0 z-50 shadow-xl">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="flex justify-between items-center py-4 md:py-6">
							<Link to="/" className="flex items-center space-x-2">
								<div className="ad-doodle w-12 h-12"></div>
								<h1 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
									Culex
								</h1>
							</Link>
							<div className="hidden md:flex items-center space-x-4">
								<Link to="/" className="px-4 py-2 rounded-full font-semibold text-purple-700 hover:bg-purple-100 transition-all">Home</Link>
								{isAuthenticated ? (
									<>
										<Link to="/my-ads" className="px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all">My Ads</Link>
										<Link to="/profile" className="px-4 py-2 rounded-full font-semibold text-gray-700 hover:bg-gray-100 transition-all">Profile</Link>
									</>
								) : (
									<>
										<Link to="/login" className="px-4 py-2 rounded-full font-semibold text-indigo-600 hover:bg-indigo-50 transition-all">Login</Link>
										<Link to="/register" className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all">Register</Link>
									</>
								)}
								<button
									onClick={handleGlobalLogout}
									className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all hidden lg:block"
								>
									Logout
								</button>
							</div>
							<button className="md:hidden p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
								<svg className="w-6 h-6" fill="white" viewBox="0 0 20 20">
									<path d="M3 5h12M3 10h12M3 15h12"/>
								</svg>
							</button>
						</div>
					</div>
				</nav>

				<Routes>
					<Route path="/" element={<Dashboard isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />} />
					<Route path="/login" element={!isAuthenticated ? <Login setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/" />} />
					<Route path="/register" element={!isAuthenticated ? <Register setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/" />} />
					<Route path="/dashboard" element={<Dashboard isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />} />
					<Route path="/profile" element={isAuthenticated ? <Profile isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/login" />} />
					<Route path="/my-ads" element={isAuthenticated ? <MyAds /> : <Navigate to="/login" />} />
				</Routes>
			</div>
		</Router>
	);
}

export default App;
