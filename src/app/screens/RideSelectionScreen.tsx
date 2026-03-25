import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Bike, Car, Clock, Users } from "lucide-react";
import { Button } from "../components/ui/button";

export default function RideSelectionScreen() {
  const navigate = useNavigate();
  const [selectedRide, setSelectedRide] = useState("bike");

  const rideOptions = [
    {
      id: "bike",
      name: "Bike",
      icon: Bike,
      time: "2 mins",
      price: "₹45",
      description: "Affordable rides on two wheels",
      seats: 1,
    },
    {
      id: "auto",
      name: "Auto",
      icon: ({ className }: { className?: string }) => (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
          <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
          <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />
        </svg>
      ),
      time: "4 mins",
      price: "₹78",
      description: "Comfortable three-wheeler rides",
      seats: 3,
    },
    {
      id: "cab",
      name: "Cab",
      icon: Car,
      time: "6 mins",
      price: "₹125",
      description: "Premium car rides with AC",
      seats: 4,
    },
  ];

  const handleSelectRide = () => {
    navigate("/searching");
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
          <div className="flex-1">
            <h2 className="text-black">Choose Your Ride</h2>
            <p className="text-sm text-gray-500">Select the best option for you</p>
          </div>
        </div>
      </div>

      {/* Trip Info */}
      <div className="bg-yellow-50 border-b border-yellow-100 px-6 py-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-gray-700">Main Street, Downtown</span>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <div className="w-0.5 h-4 bg-gray-300 ml-1" />
        </div>
        <div className="flex items-center gap-2 mt-2">
          <div className="w-2 h-2 bg-red-500 rounded-full" />
          <span className="text-gray-700">Shopping Mall, Central</span>
        </div>
        <div className="mt-3 text-xs text-gray-600">
          <span>Estimated distance: 5.2 km</span>
        </div>
      </div>

      {/* Ride Options */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="space-y-4">
          {rideOptions.map((ride, index) => {
            const Icon = ride.icon;
            const isSelected = selectedRide === ride.id;
            
            return (
              <motion.button
                key={ride.id}
                onClick={() => setSelectedRide(ride.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`w-full p-5 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? "border-yellow-400 bg-yellow-50 shadow-lg"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${
                    isSelected ? "bg-yellow-400" : "bg-gray-100"
                  }`}>
                    <Icon className={`w-8 h-8 ${
                      isSelected ? "text-black" : "text-gray-600"
                    }`} />
                  </div>
                  
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-black">{ride.name}</h3>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Users className="w-3 h-3" />
                        <span>{ride.seats}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{ride.description}</p>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="flex items-center gap-1 text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{ride.time}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-2xl text-black">{ride.price}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-6 p-4 bg-blue-50 rounded-xl">
          <p className="text-sm text-blue-900">
            💡 Tip: Bike rides are fastest during peak hours
          </p>
        </div>
      </div>

      {/* Book Button */}
      <div className="p-6 bg-white border-t border-gray-200">
        <Button
          onClick={handleSelectRide}
          className="w-full h-14 bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl shadow-lg"
        >
          Book {rideOptions.find(r => r.id === selectedRide)?.name} - {rideOptions.find(r => r.id === selectedRide)?.price}
        </Button>
      </div>
    </div>
  );
}
