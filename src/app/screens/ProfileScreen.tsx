import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, User, Phone, Mail, MapPin, Bell, Shield, CreditCard, HelpCircle, LogOut, ChevronRight, Home, FileText, Edit2 } from "lucide-react";
import { Button } from "../components/ui/button";

export default function ProfileScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    if (tab === "home") {
      navigate("/home");
    } else if (tab === "rides") {
      navigate("/rides");
    }
  };

  const handleLogout = () => {
    navigate("/login");
  };

  const menuItems = [
    {
      icon: User,
      label: "Edit Profile",
      action: () => {},
    },
    {
      icon: MapPin,
      label: "Saved Addresses",
      action: () => {},
    },
    {
      icon: CreditCard,
      label: "Payment Methods",
      action: () => {},
    },
    {
      icon: Bell,
      label: "Notifications",
      action: () => {},
    },
    {
      icon: Shield,
      label: "Safety & Privacy",
      action: () => {},
    },
    {
      icon: HelpCircle,
      label: "Help & Support",
      action: () => {},
    },
  ];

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
          <h2 className="text-black">Profile</h2>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-b border-yellow-200 px-6 py-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl text-black">JD</span>
            </div>
            <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50">
              <Edit2 className="w-4 h-4 text-black" />
            </button>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl mb-1 text-black">John Doe</h3>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Phone className="w-4 h-4" />
              <span>+91 98765 43210</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-3 text-center">
            <p className="text-xl text-black mb-1">5</p>
            <p className="text-xs text-gray-600">Total Rides</p>
          </div>
          <div className="bg-white rounded-xl p-3 text-center">
            <p className="text-xl text-black mb-1">4.9</p>
            <p className="text-xs text-gray-600">Your Rating</p>
          </div>
          <div className="bg-white rounded-xl p-3 text-center">
            <p className="text-xl text-black mb-1">₹362</p>
            <p className="text-xs text-gray-600">Total Spent</p>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="mb-3 text-gray-600">Contact Information</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <Mail className="w-5 h-5 text-gray-600" />
            <div className="flex-1">
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-black">john.doe@email.com</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <Phone className="w-5 h-5 text-gray-600" />
            <div className="flex-1">
              <p className="text-sm text-gray-500">Phone</p>
              <p className="text-black">+91 98765 43210</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <h3 className="mb-3 text-gray-600">Settings</h3>
        <div className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            
            return (
              <motion.button
                key={index}
                onClick={item.action}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="w-full flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <Icon className="w-5 h-5 text-gray-600" />
                <span className="flex-1 text-left text-black">{item.label}</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </motion.button>
            );
          })}
        </div>

        {/* Logout Button */}
        <div className="mt-6">
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full h-12 border-2 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 rounded-xl"
          >
            <LogOut className="mr-2 w-5 h-5" />
            Logout
          </Button>
        </div>

        {/* App Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>QuickRide v1.0.0</p>
          <p className="mt-1">Terms • Privacy • Help</p>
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
