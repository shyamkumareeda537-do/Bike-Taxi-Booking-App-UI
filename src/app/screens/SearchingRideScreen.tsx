import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Bike, X } from "lucide-react";
import { Button } from "../components/ui/button";

export default function SearchingRideScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/driver-assigned");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  const handleCancel = () => {
    navigate("/home");
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Animated Search Icon */}
      <div className="relative mb-12">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-yellow-400 rounded-full blur-2xl"
        />
        
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
          className="relative w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-2xl"
        >
          <Bike className="w-16 h-16 text-black" strokeWidth={2.5} />
        </motion.div>
      </div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-2xl mb-3 text-black">Searching for a rider...</h2>
        <p className="text-gray-600">This won't take long</p>
      </motion.div>

      {/* Loading Dots */}
      <div className="flex space-x-2 mb-12">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 bg-yellow-400 rounded-full"
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      {/* Ride Details */}
      <div className="w-full max-w-md bg-gray-50 rounded-2xl p-5 mb-8">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Ride Type</span>
            <span className="text-black">Bike</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Estimated Fare</span>
            <span className="text-black">₹45</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Distance</span>
            <span className="text-black">5.2 km</span>
          </div>
        </div>
      </div>

      {/* Cancel Button */}
      <Button
        onClick={handleCancel}
        variant="outline"
        className="w-full max-w-md h-14 border-2 border-gray-200 rounded-xl hover:bg-gray-50"
      >
        <X className="mr-2 w-5 h-5" />
        Cancel Search
      </Button>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-center text-sm text-gray-500 max-w-md"
      >
        💡 Matching you with the nearest available rider
      </motion.div>
    </div>
  );
}
