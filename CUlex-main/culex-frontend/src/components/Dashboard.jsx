import { useState, useEffect, useRef, Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { mockAds } from '../data/mockAds.js';

const Dashboard = ({ isAuthenticated, setIsAuthenticated }) => {
	const navigate = useNavigate();
	const [user, setUser] = useState(null);
	const [ads, setAds] = useState([]);
	const [showAdForm, setShowAdForm] = useState(false);
	const [newAdData, setNewAdData] = useState({
		name: "",
		description: "",
		address: "",
		phoneNumber: "",
	});
	const [searchTerm, setSearchTerm] = useState('');
	const searchInputRef = useRef(null);

	const fetchAllAds = async (search = '') => {
		try {
			const token = localStorage.getItem("token");
			const url = `http://localhost:8080/api/ads${search ? `?search=${encodeURIComponent(search)}` : ''}`;
			const response = await axios.get(url, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setAds(response.data);
		} catch (error) {
			console.error("Failed to fetch ads:", error);
			// Fallback to mock
			let filteredMock = mockAds;
			if (search) {
				filteredMock = mockAds.filter(ad => 
					ad.name.toLowerCase().includes(search.toLowerCase()) ||
					ad.description.toLowerCase().includes(search.toLowerCase())
				);
			}
			setAds(filteredMock);
		}
	};

	const handleSearch = () => {
		const term = searchInputRef.current?.value?.toLowerCase().trim() || '';
		setSearchTerm(term);
		fetchAllAds(term);
	};

	useEffect(() => {
		if (isAuthenticated) {
			const userData = localStorage.getItem("user");
			if (userData) {
				const parsedUser = JSON.parse(userData);
				setUser(parsedUser);
			}
		}
		fetchAllAds('');
	}, [isAuthenticated]);

	const handleAdChange = (e) => {
		setNewAdData({
			...newAdData,
			[e.target.name]: e.target.value,
		});
	};

	const handleAdSubmit = async (e) => {
		e.preventDefault();
		try {
			const token = localStorage.getItem("token");
			await axios.post("http://localhost:8080/api/ads", newAdData, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setNewAdData({
				name: "",
				description: "",
				address: "",
				phoneNumber: "",
			});
			setShowAdForm(false);
			fetchAllAds(searchTerm);
		} catch (error) {
			console.error("Failed to post ad:", error);
			alert("Failed to post ad");
		}
	};

	const handleLogout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		setIsAuthenticated(false);
	};

	const handlePostAdClick = () => {
		if (!isAuthenticated) {
			navigate("/login");
		} else {
			setShowAdForm(true);
		}
	};

	return (
		<Fragment>
			{/* Hero */}
			<section className="relative overflow-hidden pt-20 pb-16 bg-gradient-to-br from-purple-50 via-white to-orange-50">
				<div className="absolute inset-0 hero-doodle"></div>
				<div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<div className="glass-card p-12 rounded-3xl shadow-2xl max-w-4xl mx-auto backdrop-blur-xl">
						<h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-gray-900 via-purple-900 to-orange-600 bg-clip-text text-transparent mb-6 leading-tight">
							Marketplace Deals <span className="text-transparent bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text">Campus</span>
						</h1>
						<p className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto">Buy & sell textbooks, gadgets, furniture from fellow students</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<button onClick={handlePostAdClick} className="px-10 py-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all ad-hover text-lg">
								✨ Post Free Ad
							</button>
							<button className="px-10 py-6 border-2 border-purple-300 glass-card backdrop-blur-sm hover:border-purple-400 text-gray-800 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all ad-hover text-lg" onClick={handleSearch}>
								Browse Deals
							</button>
						</div>
					</div>
				</div>
			</section>

			{/* Search */}
			<section className="py-16 bg-white/30 backdrop-blur-sm">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="glass-card p-8 rounded-3xl shadow-2xl backdrop-blur-xl">
						<div className="flex flex-col lg:flex-row gap-4">
							<input
								ref={searchInputRef}
								type="text"
								placeholder="📚 Search textbooks, laptops, bikes..."
								defaultValue=""
								className="flex-1 px-8 py-6 rounded-2xl border-2 border-purple-200/50 focus:border-purple-400 focus:outline-none glass-card backdrop-blur-md shadow-xl transition-all text-lg"
								onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
							/>
							<button onClick={handleSearch} className="px-12 py-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-black rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all ad-hover text-lg">
								🔍 Find Now
							</button>
						</div>
					</div>
				</div>
			</section>

			{/* Ads */}
			<section className="py-20 -mt-12">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-20">
						<h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent mb-6">
							{searchTerm ? `🔍 Results for "${searchTerm}"` : '🎯 Latest Campus Deals'}
						</h2>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
						{ads.length === 0 ? (
							<div className="col-span-full text-center py-20">
								<h3 className="text-2xl font-bold text-gray-500 mb-4">{searchTerm ? 'No matching ads' : 'No ads yet'}</h3>
								<button onClick={handlePostAdClick} className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all">
									Post First Ad
								</button>
							</div>
						) : (
							ads.map((ad) => (
								<div key={ad.id} className="group cursor-pointer ad-hover glass-card rounded-3xl p-8 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300 backdrop-blur-xl border border-white/50">
									<div className="mb-6">
										<div className="w-full h-48 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-2xl ad-doodle relative overflow-hidden">
											<div className="absolute top-3 right-3 bg-emerald-400 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
												New
											</div>
										</div>
									</div>
									<h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-all">{ad.name}</h3>
									<p className="text-gray-600 mb-6 line-clamp-3">{ad.description}</p>
									<div className="space-y-3 mb-8">
										<p className="text-sm text-gray-800 font-semibold">
											📍 {ad.address}
										</p>
										<p className="text-sm font-mono bg-gray-100 px-3 py-1 rounded-full text-blue-600">
											📞 {ad.phoneNumber}
										</p>
									</div>
									<button className="w-full py-3 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all text-sm">
										Message Seller
									</button>
								</div>
							))
						)}
					</div>
				</div>
			</section>

			{showAdForm && (
				<section className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
					<div className="glass-card p-12 rounded-3xl shadow-2xl max-w-2xl w-full mx-4 backdrop-blur-xl max-h-[90vh] overflow-y-auto">
						<h3 className="text-3xl font-black bg-gradient-to-r from-gray-900 to-purple-900 bg-clip-text text-transparent mb-8 text-center">
							✨ Post Your Ad
						</h3>
						<form onSubmit={handleAdSubmit} className="space-y-6">
							<div>
								<label className="block text-sm font-bold text-gray-700 mb-2">
									Ad Title
								</label>
								<input
									type="text"
									name="name"
									value={newAdData.name}
									onChange={handleAdChange}
									required
									className="w-full px-6 py-4 rounded-2xl border-2 border-purple-200/50 focus:border-emerald-400 focus:outline-none glass-card backdrop-blur-md shadow-xl text-lg transition-all"
								/>
							</div>
							<div>
								<label className="block text-sm font-bold text-gray-700 mb-2">
									Description
								</label>
								<textarea
									name="description"
									value={newAdData.description}
									onChange={handleAdChange}
									required
									rows="4"
									className="w-full px-6 py-4 rounded-2xl border-2 border-purple-200/50 focus:border-emerald-400 focus:outline-none glass-card backdrop-blur-md shadow-xl text-lg transition-all"
								></textarea>
							</div>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div>
									<label className="block text-sm font-bold text-gray-700 mb-2">
										📍 Location
									</label>
									<input
										type="text"
										name="address"
										value={newAdData.address}
										onChange={handleAdChange}
										required
										className="w-full px-6 py-4 rounded-2xl border-2 border-purple-200/50 focus:border-emerald-400 focus:outline-none glass-card backdrop-blur-md shadow-xl text-lg transition-all"
									/>
								</div>
								<div>
									<label className="block text-sm font-bold text-gray-700 mb-2">
										📞 Phone
									</label>
									<input
										type="tel"
										name="phoneNumber"
										value={newAdData.phoneNumber}
										onChange={handleAdChange}
										required
										className="w-full px-6 py-4 rounded-2xl border-2 border-purple-200/50 focus:border-emerald-400 focus:outline-none glass-card backdrop-blur-md shadow-xl text-lg transition-all"
									/>
								</div>
							</div>
							<div className="flex gap-4 pt-4">
								<button
									type="button"
									onClick={() => setShowAdForm(false)}
									className="flex-1 px-8 py-4 border-2 border-gray-300 glass-card text-gray-700 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all text-lg"
								>
									Cancel
								</button>
								<button
									type="submit"
									className="flex-1 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all text-lg"
								>
									🚀 Post Now
								</button>
							</div>
						</form>
					</div>
				</section>
			)}
		</Fragment>
	);
};

export default Dashboard;

