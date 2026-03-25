import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { CheckCircle2, Wallet, CreditCard, Smartphone, Banknote, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/button";

export default function PaymentScreen() {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState("upi");

  const paymentMethods = [
    { id: "upi", name: "UPI", icon: Smartphone, details: "Pay via UPI apps" },
    { id: "wallet", name: "Wallet", icon: Wallet, details: "Balance: ₹250" },
    { id: "card", name: "Credit/Debit Card", icon: CreditCard, details: "Add card" },
    { id: "cash", name: "Cash", icon: Banknote, details: "Pay to driver" },
  ];

  const handlePayment = () => {
    navigate("/rating");
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
      {/* Success Header */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 px-6 py-8 text-center border-b border-green-200">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="mb-4"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
        </motion.div>
        <h2 className="text-2xl mb-2 text-black">Ride Completed!</h2>
        <p className="text-gray-700">Hope you had a great journey</p>
      </div>

      {/* Fare Breakdown */}
      <div className="px-6 py-6 border-b border-gray-200">
        <h3 className="mb-4 text-black">Fare Breakdown</h3>
        <div className="bg-gray-50 rounded-2xl p-5 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Base Fare</span>
            <span className="text-black">₹25</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Distance (5.2 km)</span>
            <span className="text-black">₹18</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Time Charge</span>
            <span className="text-black">₹7</span>
          </div>
          <div className="flex justify-between text-sm text-green-600">
            <span>Discount</span>
            <span>-₹5</span>
          </div>
          <div className="border-t border-gray-200 pt-3 flex justify-between">
            <span className="text-black">Total Fare</span>
            <span className="text-2xl text-black">₹45</span>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <h3 className="mb-4 text-black">Select Payment Method</h3>
        <div className="space-y-3">
          {paymentMethods.map((method, index) => {
            const Icon = method.icon;
            const isSelected = selectedMethod === method.id;
            
            return (
              <motion.button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? "border-yellow-400 bg-yellow-50"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className={`p-3 rounded-xl ${
                  isSelected ? "bg-yellow-400" : "bg-gray-100"
                }`}>
                  <Icon className={`w-6 h-6 ${
                    isSelected ? "text-black" : "text-gray-600"
                  }`} />
                </div>
                
                <div className="flex-1 text-left">
                  <p className="text-black mb-1">{method.name}</p>
                  <p className="text-sm text-gray-500">{method.details}</p>
                </div>
                
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </motion.button>
            );
          })}
        </div>

        {/* Tip Section */}
        <div className="mt-6">
          <h3 className="mb-3 text-black">Add a tip (Optional)</h3>
          <div className="grid grid-cols-4 gap-2">
            {["₹10", "₹20", "₹30", "₹50"].map((tip) => (
              <button
                key={tip}
                className="py-3 border-2 border-gray-200 rounded-xl hover:border-yellow-400 hover:bg-yellow-50 transition-colors"
              >
                <span className="text-black">{tip}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pay Button */}
      <div className="p-6 bg-white border-t border-gray-200">
        <Button
          onClick={handlePayment}
          className="w-full h-14 bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl shadow-lg"
        >
          Pay ₹45
        </Button>
      </div>
    </div>
  );
}
