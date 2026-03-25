import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Phone, MessageCircle, MapPin, Star } from "lucide-react";
import { Button } from "../components/ui/button";

export default function DriverAssignedScreen() {
  const navigate = useNavigate();

  const handleStartRide = () => {
    navigate("/ride-progress");
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
      {/* Map View */}
      <div className="flex-1 bg-gradient-to-br from-gray-100 to-gray-200 relative">
        <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2RkZCIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
        
        {/* Driver Location Pin */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2"
        >
          <MapPin className="w-10 h-10 text-yellow-500 fill-yellow-500" />
        </motion.div>

        {/* Pickup Location Pin */}
        <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2">
          <MapPin className="w-8 h-8 text-green-500 fill-green-500" />
        </div>

        {/* Route Line */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <motion.path
            d="M 50% 33% Q 60% 50%, 50% 66%"
            stroke="#FCD34D"
            strokeWidth="4"
            strokeDasharray="10,5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </svg>
      </div>

      {/* Driver Details Card */}
      <motion.div
        initial={{ y: 300 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 30 }}
        className="bg-white rounded-t-3xl shadow-2xl p-6"
      >
        {/* Status */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-2"
          >
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Driver Assigned</span>
          </motion.div>
          <p className="text-gray-600">Arriving in 2 minutes</p>
        </div>

        {/* Driver Info */}
        <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-2xl">
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-2xl text-black">RK</span>
          </div>
          
          <div className="flex-1">
            <h3 className="text-black mb-1">Rajesh Kumar</h3>
            <div className="flex items-center gap-2 mb-1">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm">4.8</span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-sm text-gray-600">2,450 trips</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-2 py-1 bg-gray-200 rounded text-xs">KA-01-AB-1234</div>
              <div className="px-2 py-1 bg-gray-200 rounded text-xs">Honda Activa</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-6">
          <Button
            variant="outline"
            className="flex-1 h-12 border-2 border-gray-200 rounded-xl hover:bg-gray-50"
          >
            <Phone className="mr-2 w-5 h-5" />
            Call
          </Button>
          <Button
            variant="outline"
            className="flex-1 h-12 border-2 border-gray-200 rounded-xl hover:bg-gray-50"
          >
            <MessageCircle className="mr-2 w-5 h-5" />
            Chat
          </Button>
        </div>

        {/* Trip Details */}
        <div className="space-y-3 mb-6 p-4 bg-yellow-50 rounded-2xl">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
            <div className="flex-1">
              <p className="text-sm text-gray-500 mb-1">Pickup</p>
              <p className="text-black">123 Main Street, Downtown</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-red-500 rounded-full mt-2" />
            <div className="flex-1">
              <p className="text-sm text-gray-500 mb-1">Dropoff</p>
              <p className="text-black">Shopping Mall, Central</p>
            </div>
          </div>
        </div>

        {/* Start Ride Button (for demo purposes) */}
        <Button
          onClick={handleStartRide}
          className="w-full h-14 bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl shadow-lg"
        >
          Ride Started
        </Button>

        {/* OTP */}
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600 mb-1">Your OTP</p>
          <p className="text-3xl tracking-widest text-black">4 2 6 8</p>
        </div>
      </motion.div>
    </div>
  );
}
