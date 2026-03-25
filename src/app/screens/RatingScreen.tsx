import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Star, ThumbsUp, Shield, Clock, Smile } from "lucide-react";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";

export default function RatingScreen() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [selectedBadges, setSelectedBadges] = useState<string[]>([]);

  const badges = [
    { id: "safe", label: "Safe Ride", icon: Shield },
    { id: "punctual", label: "On Time", icon: Clock },
    { id: "friendly", label: "Friendly", icon: Smile },
    { id: "professional", label: "Professional", icon: ThumbsUp },
  ];

  const handleBadgeToggle = (badgeId: string) => {
    setSelectedBadges((prev) =>
      prev.includes(badgeId)
        ? prev.filter((id) => id !== badgeId)
        : [...prev, badgeId]
    );
  };

  const handleSubmit = () => {
    navigate("/home");
  };

  const handleSkip = () => {
    navigate("/home");
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 px-6 py-8 text-center border-b border-yellow-200">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="mb-4"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto shadow-lg">
            <span className="text-4xl text-black">RK</span>
          </div>
        </motion.div>
        <h2 className="text-2xl mb-1 text-black">Rajesh Kumar</h2>
        <p className="text-gray-700">How was your ride?</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        {/* Star Rating */}
        <div className="text-center mb-8">
          <h3 className="mb-4 text-black">Rate your experience</h3>
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="p-1"
              >
                <Star
                  className={`w-12 h-12 transition-colors ${
                    star <= (hoveredRating || rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              </motion.button>
            ))}
          </div>
          {rating > 0 && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-gray-600"
            >
              {rating === 5 && "Excellent!"}
              {rating === 4 && "Great!"}
              {rating === 3 && "Good!"}
              {rating === 2 && "Could be better"}
              {rating === 1 && "Needs improvement"}
            </motion.p>
          )}
        </div>

        {/* Badges */}
        {rating >= 4 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h3 className="mb-4 text-black">What did you like?</h3>
            <div className="grid grid-cols-2 gap-3">
              {badges.map((badge) => {
                const Icon = badge.icon;
                const isSelected = selectedBadges.includes(badge.id);
                
                return (
                  <button
                    key={badge.id}
                    onClick={() => handleBadgeToggle(badge.id)}
                    className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                      isSelected
                        ? "border-yellow-400 bg-yellow-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${
                      isSelected ? "bg-yellow-400" : "bg-gray-100"
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        isSelected ? "text-black" : "text-gray-600"
                      }`} />
                    </div>
                    <span className="text-sm text-black">{badge.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Comment */}
        <div className="mb-6">
          <h3 className="mb-3 text-black">Additional feedback (Optional)</h3>
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience with us..."
            className="min-h-24 bg-gray-50 border-gray-200 rounded-xl resize-none"
          />
        </div>

        {/* Tips */}
        <div className="bg-blue-50 rounded-2xl p-4">
          <p className="text-sm text-blue-900">
            💡 Your feedback helps us improve our service and support our riders
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-6 bg-white border-t border-gray-200 space-y-3">
        <Button
          onClick={handleSubmit}
          disabled={rating === 0}
          className="w-full h-14 bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit Review
        </Button>
        <button
          onClick={handleSkip}
          className="w-full text-gray-600 hover:text-gray-800 py-2"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
