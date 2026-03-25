import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Bike, Phone, Mail } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../components/ui/input-otp";

export default function LoginScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 10) {
      setStep("otp");
    }
  };

  const handleOTPComplete = () => {
    setTimeout(() => {
      navigate("/home");
    }, 500);
  };

  const handleGoogleLogin = () => {
    navigate("/home");
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col px-6 overflow-hidden">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Bike className="w-12 h-12 text-black" strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl mb-2 text-black">Welcome Back!</h1>
          <p className="text-gray-600">
            {step === "phone" ? "Enter your phone number to continue" : "Enter the OTP sent to your phone"}
          </p>
        </motion.div>

        {step === "phone" ? (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <form onSubmit={handlePhoneSubmit} className="space-y-6">
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className="pl-12 h-14 bg-gray-50 border-gray-200 rounded-xl"
                  maxLength={10}
                />
              </div>

              <Button
                type="submit"
                className="w-full h-14 bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl shadow-lg"
                disabled={phone.length !== 10}
              >
                Get OTP
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <Button
              onClick={handleGoogleLogin}
              variant="outline"
              className="w-full h-14 border-2 border-gray-200 rounded-xl hover:bg-gray-50"
            >
              <Mail className="mr-3 w-5 h-5" />
              Continue with Google
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-center mb-8">
              <InputOTP maxLength={6} onComplete={handleOTPComplete}>
                <InputOTPGroup className="gap-3">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <InputOTPSlot
                      key={i}
                      index={i}
                      className="w-12 h-14 border-2 border-gray-200 rounded-xl text-xl"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>

            <Button
              onClick={handleOTPComplete}
              className="w-full h-14 bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl shadow-lg"
            >
              Verify & Continue
            </Button>

            <div className="text-center">
              <button
                onClick={() => setStep("phone")}
                className="text-gray-600 underline"
              >
                Change phone number
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <div className="text-center pb-8 text-sm text-gray-500">
        By continuing, you agree to our Terms & Privacy Policy
      </div>
    </div>
  );
}
