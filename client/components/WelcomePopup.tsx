import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, MapPin, Utensils, ShoppingBag, Leaf, ArrowRight, Sparkles } from "lucide-react";

interface WelcomePopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WelcomePopup({ isOpen, onClose }: WelcomePopupProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      icon: <Sparkles className="h-12 w-12 text-orange-500" />,
      title: "Welcome to The Guide",
      subtitle: "Your Ultimate Egyptian Adventure Companion",
      description: "Discover the hidden gems of Egypt through an immersive digital experience that combines culture, cuisine, and authentic local insights.",
      gradient: "from-orange-500 via-red-500 to-pink-500"
    },
    {
      icon: <MapPin className="h-12 w-12 text-blue-500" />,
      title: "Interactive Exploration",
      subtitle: "Navigate Egypt Like Never Before",
      description: "Explore interactive maps, discover historical sites, and plan your perfect journey through Egypt's most captivating destinations.",
      gradient: "from-blue-500 via-cyan-500 to-teal-500"
    },
    {
      icon: <Utensils className="h-12 w-12 text-green-500" />,
      title: "Culinary Heritage",
      subtitle: "Taste the Authentic Flavors",
      description: "Dive deep into Egyptian cuisine with traditional recipes, food stories, and discover the best local restaurants across all regions.",
      gradient: "from-green-500 via-emerald-500 to-lime-500"
    },
    {
      icon: <ShoppingBag className="h-12 w-12 text-purple-500" />,
      title: "Artisan Marketplace",
      subtitle: "Support Local Craftsmen",
      description: "Shop authentic Egyptian handicrafts directly from local artisans and discover unique treasures from traditional craft villages.",
      gradient: "from-purple-500 via-violet-500 to-indigo-500"
    },
    {
      icon: <Leaf className="h-12 w-12 text-emerald-500" />,
      title: "Sustainable Tourism",
      subtitle: "Travel Responsibly",
      description: "Experience eco-friendly tourism options and contribute to preserving Egypt's natural beauty and cultural heritage for future generations.",
      gradient: "from-emerald-500 via-green-500 to-teal-500"
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const skipToEnd = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="relative w-full max-w-2xl mx-4 bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${steps[currentStep].gradient} opacity-5`} />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>

          {/* Progress Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200">
            <motion.div
              className={`h-full bg-gradient-to-r ${steps[currentStep].gradient}`}
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Content */}
          <div className="relative p-12 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="flex justify-center"
                >
                  <div className={`p-6 rounded-full bg-gradient-to-br ${steps[currentStep].gradient} shadow-lg`}>
                    <div className="text-white">
                      {steps[currentStep].icon}
                    </div>
                  </div>
                </motion.div>

                {/* Title */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                    {steps[currentStep].title}
                  </h2>
                  <h3 className={`text-xl font-semibold bg-gradient-to-r ${steps[currentStep].gradient} bg-clip-text text-transparent`}>
                    {steps[currentStep].subtitle}
                  </h3>
                </motion.div>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-gray-600 text-lg leading-relaxed max-w-lg mx-auto"
                >
                  {steps[currentStep].description}
                </motion.p>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-between mt-12"
            >
              {/* Skip Button */}
              <Button
                variant="ghost"
                onClick={skipToEnd}
                className="text-gray-500 hover:text-gray-700"
              >
                Skip Tour
              </Button>

              {/* Step Indicators */}
              <div className="flex space-x-2">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentStep
                        ? `bg-gradient-to-r ${steps[currentStep].gradient} scale-125`
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex space-x-3">
                {currentStep > 0 && (
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    className="px-6"
                  >
                    Back
                  </Button>
                )}
                <Button
                  onClick={nextStep}
                  className={`px-6 bg-gradient-to-r ${steps[currentStep].gradient} hover:opacity-90 text-white border-0`}
                >
                  {currentStep === steps.length - 1 ? (
                    <>
                      Start Exploring
                      <Sparkles className="h-4 w-4 ml-2" />
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-8 left-8 w-20 h-20 bg-gradient-to-br from-orange-200 to-pink-200 rounded-full opacity-20 blur-xl" />
          <div className="absolute bottom-8 right-8 w-32 h-32 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-20 blur-xl" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}