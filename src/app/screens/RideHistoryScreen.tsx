import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, MapPin, Calendar, IndianRupee, ChevronRight, Home, FileText, User } from "lucide-react";

export default function RideHistoryScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("rides");

  const rides = [
    {
      id: 1,
      date: "March 20, 2026",
      time: "10:30 AM",
      from: "Main Street, Downtown",
      to: "Shopping Mall, Central",
      distance: "5.2 km",
      fare: "₹45",
      type: "Bike",
      status: "Completed",
    },
    {
      id: 2,
      date: "March 19, 2026",
      time: "6:45 PM",
      from: "Tech Hub, Business Park",
      to: "Oak Avenue, Riverside",
      distance: "8.5 km",
      fare: "₹78",
      type: "Auto",
      status: "Completed",
    },
    {
      id: 3,
      date: "March 18, 2026",
      time: "2:15 PM",
      from: "Central Station",
      to: "Airport Terminal 2",
      distance: "15.3 km",
      fare: "₹125",
      type: "Cab",
      status: "Completed",
    },
    {
      id: 4,
      date: "March 17, 2026",
      time: "9:00 AM",
      from: "Oak Avenue, Riverside",
      to: "Tech Hub, Business Park",
      distance: "8.5 km",
      fare: "₹72",
      type: "Auto",
      status: "Completed",
    },
    {
      id: 5,
      date: "March 16, 2026",
      time: "5:30 PM",
      from: "Shopping Mall, Central",
      to: "Main Street, Downtown",
      distance: "5.0 km",
      fare: "₹42",
      type: "Bike",
      status: "Completed",
    },
  ];

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    if (tab === "home") {
      navigate("/home");
    } else if (tab === "profile") {
      navigate("/profile");
    }
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/home")}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ArrowLeft className="w-6 h-6 text-black" />
          </button>
          <div className="flex-1">
            <h2 className="text-black">Ride History</h2>
            <p className="text-sm text-gray-500">{rides.length} total rides</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-b border-yellow-200 px-6 py-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl text-black mb-1">{rides.length}</p>
            <p className="text-xs text-gray-700">Total Rides</p>
          </div>
          <div className="text-center">
            <p className="text-2xl text-black mb-1">42.5</p>
            <p className="text-xs text-gray-700">Total KM</p>
          </div>
          <div className="text-center">
            <p className="text-2xl text-black mb-1">₹362</p>
            <p className="text-xs text-gray-700">Total Spent</p>
          </div>
        </div>
      </div>

      {/* Ride List */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="space-y-3">
          {rides.map((ride, index) => (
            <motion.div
              key={ride.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white border-2 border-gray-200 rounded-2xl p-4 hover:border-yellow-400 hover:shadow-lg transition-all cursor-pointer"
            >
              {/* Date & Type */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{ride.date} • {ride.time}</span>
                </div>
                <div className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                  {ride.type}
                </div>
              </div>

              {/* Route */}
              <div className="space-y-2 mb-3">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5" />
                  <p className="text-sm text-black flex-1">{ride.from}</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5" />
                  <p className="text-sm text-black flex-1">{ride.to}</p>
                </div>
              </div>

              {/* Details */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{ride.distance}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="w-4 h-4" />
                    <span>{ride.fare.replace("₹", "")}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 px-6 py-3">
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
