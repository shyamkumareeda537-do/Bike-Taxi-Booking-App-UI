import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Search, MapPin, Home, FileText, User, Menu, Bike, Car } from "lucide-react";

export default function HomeScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("home");

  const handleSearchClick = () => {
    navigate("/location");
  };

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    if (tab === "rides") {
      navigate("/rides");
    } else if (tab === "profile") {
      navigate("/profile");
    }
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Menu className="w-6 h-6 text-black" />
            </button>
            <div>
              <p className="text-sm text-gray-500">Current Location</p>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-yellow-500" />
                <p className="text-sm">123 Main Street, Downtown</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map View */}
      <div className="flex-1 relative bg-gradient-to-br from-gray-100 to-gray-200">
        {/* Mock Map Background */}
        <div className="absolute inset-0">
          <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2RkZCIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
        </div>

        {/* Current Location Pin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative">
              <MapPin className="w-12 h-12 text-yellow-500 fill-yellow-500" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/20 rounded-full blur-sm" />
            </div>
          </motion.div>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="absolute top-6 left-6 right-6"
        >
          <button
            onClick={handleSearchClick}
            className="w-full bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3 hover:shadow-xl transition-shadow"
          >
            <Search className="w-5 h-5 text-gray-400" />
            <span className="text-gray-500">Where to?</span>
          </button>
        </motion.div>

        {/* Ride Options */}
        <div className="absolute bottom-32 left-6 right-6">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-2xl p-6"
          >
            <h3 className="mb-4 text-black">Choose a ride</h3>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={handleSearchClick}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-yellow-50 border-2 border-yellow-400 hover:bg-yellow-100 transition-colors"
              >
                <Bike className="w-8 h-8 text-yellow-600" />
                <span className="text-sm text-black">Bike</span>
              </button>
              <button
                onClick={handleSearchClick}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gray-50 border-2 border-gray-200 hover:bg-gray-100 transition-colors"
              >
                <svg className="w-8 h-8 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                  <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                  <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />
                </svg>
                <span className="text-sm text-black">Auto</span>
              </button>
              <button
                onClick={handleSearchClick}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gray-50 border-2 border-gray-200 hover:bg-gray-100 transition-colors"
              >
                <Car className="w-8 h-8 text-gray-600" />
                <span className="text-sm text-black">Cab</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 px-6 py-3 safe-area-bottom">
        <div className="flex justify-around items-center">
          <button
            onClick={() => handleTabClick("home")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activeTab === "home" ? "text-yellow-500" : "text-gray-400"
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => handleTabClick("rides")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activeTab === "rides" ? "text-yellow-500" : "text-gray-400"
            }`}
          >
            <FileText className="w-6 h-6" />
            <span className="text-xs">Rides</span>
          </button>
          <button
            onClick={() => handleTabClick("profile")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activeTab === "profile" ? "text-yellow-500" : "text-gray-400"
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
