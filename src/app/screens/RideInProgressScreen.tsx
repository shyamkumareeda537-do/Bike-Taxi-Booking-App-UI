import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { MapPin, Clock, Navigation, AlertTriangle, Phone } from "lucide-react";
import { Button } from "../components/ui/button";

export default function RideInProgressScreen() {
  const navigate = useNavigate();

  const handleEndRide = () => {
    navigate("/payment");
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
      {/* Map View */}
      <div className="flex-1 bg-gradient-to-br from-gray-100 to-gray-200 relative">
        <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2RkZCIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
        
        {/* Moving Bike Icon */}
        <motion.div
          animate={{
            x: ["-40%", "40%"],
            y: ["-20%", "20%"],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear",
          }}
          className="absolute top-1/2 left-1/2"
        >
          <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
            <Navigation className="w-6 h-6 text-black" />
          </div>
        </motion.div>

        {/* Destination Pin */}
        <div className="absolute bottom-1/3 right-1/4">
          <MapPin className="w-8 h-8 text-red-500 fill-red-500" />
        </div>

        {/* Top Stats Bar */}
        <div className="absolute top-6 left-6 right-6 flex gap-3">
          <div className="flex-1 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2">
            <Clock className="w-5 h-5 text-yellow-500" />
            <div>
              <p className="text-xs text-gray-500">ETA</p>
              <p className="text-black">8 mins</p>
            </div>
          </div>
          <div className="flex-1 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-blue-500" />
            <div>
              <p className="text-xs text-gray-500">Distance</p>
              <p className="text-black">3.2 km</p>
            </div>
          </div>
        </div>

        {/* SOS Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="absolute top-6 right-6 w-14 h-14 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center shadow-2xl"
        >
          <AlertTriangle className="w-7 h-7 text-white" />
        </motion.button>
      </div>

      {/* Ride Info Card */}
      <motion.div
        initial={{ y: 300 }}
        animate={{ y: 0 }}
        className="bg-white rounded-t-3xl shadow-2xl p-6"
      >
        {/* Status */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-green-700">Ride in Progress</span>
            </div>
            <h3 className="text-2xl text-black">On the way</h3>
          </div>
          <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200">
            <Phone className="w-6 h-6 text-black" />
          </button>
        </div>

        {/* Driver Info */}
        <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 rounded-2xl">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center">
            <span className="text-lg text-black">RK</span>
          </div>
          <div className="flex-1">
            <p className="text-black">Rajesh Kumar</p>
            <p className="text-sm text-gray-600">KA-01-AB-1234</p>
          </div>
        </div>

        {/* Route Details */}
        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-3">
            <div className="flex flex-col items-center gap-1">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <div className="w-0.5 h-8 bg-gray-300" />
            </div>
            <div className="flex-1 pt-0.5">
              <p className="text-sm text-gray-500">Pickup</p>
              <p className="text-black">123 Main Street, Downtown</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-3 h-3 bg-red-500 rounded-full ml-0" />
            <div className="flex-1">
              <p className="text-sm text-gray-500">Dropoff</p>
              <p className="text-black">Shopping Mall, Central</p>
            </div>
          </div>
        </div>

        {/* Trip Summary */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="text-center p-3 bg-yellow-50 rounded-xl">
            <p className="text-xs text-gray-600 mb-1">Distance</p>
            <p className="text-black">5.2 km</p>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded-xl">
            <p className="text-xs text-gray-600 mb-1">Duration</p>
            <p className="text-black">12 mins</p>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded-xl">
            <p className="text-xs text-gray-600 mb-1">Fare</p>
            <p className="text-black">₹45</p>
          </div>
        </div>

        {/* End Ride Button (for demo) */}
        <Button
          onClick={handleEndRide}
          className="w-full h-14 bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl shadow-lg"
        >
          Complete Ride
        </Button>
      </motion.div>
    </div>
  );
}
