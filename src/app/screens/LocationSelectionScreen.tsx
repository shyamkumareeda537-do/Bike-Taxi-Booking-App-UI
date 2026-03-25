import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, MapPin, Navigation, Clock, Search } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export default function LocationSelectionScreen() {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState("123 Main Street, Downtown");
  const [dropoff, setDropoff] = useState("");

  const recentLocations = [
    { name: "Home", address: "456 Oak Avenue, Riverside", time: "Frequent" },
    { name: "Work", address: "789 Business Park, Tech Hub", time: "Frequent" },
    { name: "Shopping Mall", address: "101 Market Street, Central", time: "2 days ago" },
    { name: "Airport", address: "International Airport Terminal 2", time: "1 week ago" },
  ];

  const handleConfirm = () => {
    if (dropoff) {
      navigate("/ride-selection");
    }
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ArrowLeft className="w-6 h-6 text-black" />
          </button>
          <h2 className="text-black">Select Location</h2>
        </div>
      </div>

      {/* Map Preview */}
      <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 relative border-b border-gray-200">
        <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2RkZCIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <MapPin className="w-10 h-10 text-yellow-500 fill-yellow-500" />
        </div>
      </div>

      {/* Location Inputs */}
      <div className="px-6 py-6 space-y-4 border-b border-gray-200">
        <div className="flex gap-3 items-start">
          <div className="flex flex-col items-center gap-2 pt-4">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <div className="w-0.5 h-8 bg-gray-300" />
            <div className="w-3 h-3 bg-red-500 rounded-full" />
          </div>
          <div className="flex-1 space-y-3">
            <div className="relative">
              <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-600" />
              <Input
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="pl-11 h-12 bg-gray-50 border-gray-200 rounded-xl"
                placeholder="Pickup location"
              />
            </div>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-600" />
              <Input
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
                className="pl-11 h-12 bg-gray-50 border-gray-200 rounded-xl"
                placeholder="Where to?"
                autoFocus
              />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Locations */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <h3 className="mb-4 text-gray-600">Recent Locations</h3>
        <div className="space-y-3">
          {recentLocations.map((location, index) => (
            <motion.button
              key={index}
              onClick={() => setDropoff(location.address)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="w-full flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="p-2 bg-yellow-100 rounded-lg">
                {location.time === "Frequent" ? (
                  <MapPin className="w-5 h-5 text-yellow-600" />
                ) : (
                  <Clock className="w-5 h-5 text-yellow-600" />
                )}
              </div>
              <div className="flex-1 text-left">
                <p className="text-black mb-1">{location.name}</p>
                <p className="text-sm text-gray-500">{location.address}</p>
              </div>
              <span className="text-xs text-gray-400">{location.time}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Confirm Button */}
      <div className="p-6 bg-white border-t border-gray-200">
        <Button
          onClick={handleConfirm}
          disabled={!dropoff}
          className="w-full h-14 bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Confirm Location
        </Button>
      </div>
    </div>
  );
}
