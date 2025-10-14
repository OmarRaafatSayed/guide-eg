import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, DollarSign, Users, ArrowRight, Clock } from "lucide-react";

interface SimplifiedQuestionnaireProps {
  selections: any[];
  onComplete: (answers: { days: string; budget: string; travelers: string }) => void;
}

export function SimplifiedQuestionnaire({ selections, onComplete }: SimplifiedQuestionnaireProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    days: "",
    budget: "",
    travelers: ""
  });

  const questions = [
    {
      id: "days",
      title: "How long is your trip?",
      subtitle: "Duration of your Egypt adventure",
      icon: <Calendar className="h-6 w-6" />,
      options: [
        { value: "3-5 days", label: "3-5 Days", subtitle: "Quick highlights tour" },
        { value: "6-10 days", label: "6-10 Days", subtitle: "Comprehensive experience" },
        { value: "11-14 days", label: "11-14 Days", subtitle: "Deep exploration" },
        { value: "15+ days", label: "15+ Days", subtitle: "Complete immersion" }
      ]
    },
    {
      id: "budget",
      title: "What's your budget range?",
      subtitle: "Per person for the entire trip",
      icon: <DollarSign className="h-6 w-6" />,
      options: [
        { value: "budget", label: "Budget", subtitle: "$500-1,000 USD" },
        { value: "mid-range", label: "Mid-Range", subtitle: "$1,000-2,500 USD" },
        { value: "luxury", label: "Luxury", subtitle: "$2,500-5,000 USD" },
        { value: "premium", label: "Premium", subtitle: "$5,000+ USD" }
      ]
    },
    {
      id: "travelers",
      title: "How many travelers?",
      subtitle: "Including yourself",
      icon: <Users className="h-6 w-6" />,
      options: [
        { value: "solo", label: "Solo Traveler", subtitle: "Just me" },
        { value: "couple", label: "Couple", subtitle: "2 people" },
        { value: "small-group", label: "Small Group", subtitle: "3-6 people" },
        { value: "large-group", label: "Large Group", subtitle: "7+ people" }
      ]
    }
  ];

  const currentQuestion = questions[currentStep];

  const handleOptionSelect = (value: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setTimeout(() => onComplete(newAnswers), 300);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-600">
            Step {currentStep + 1} of {questions.length}
          </span>
          <span className="text-sm text-gray-500">
            {Math.round(((currentStep + 1) / questions.length) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-[#006B7A] to-[#004A58] h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Selected Destinations Summary */}
      <Card className="mb-8 border-[#006B7A]/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="h-4 w-4 text-[#006B7A]" />
            <span className="text-sm font-medium">Selected Destinations ({selections.length})</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {selections.slice(0, 6).map((item, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {item.name}
              </Badge>
            ))}
            {selections.length > 6 && (
              <Badge variant="secondary" className="text-xs">
                +{selections.length - 6} more
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Question Card */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center pb-6 bg-gradient-to-r from-[#006B7A]/5 to-[#004A58]/5">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-gradient-to-r from-[#006B7A] to-[#004A58] rounded-full text-white">
                {currentQuestion.icon}
              </div>
            </div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
              {currentQuestion.title}
            </CardTitle>
            <p className="text-gray-600 mt-2">{currentQuestion.subtitle}</p>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid gap-4">
              {currentQuestion.options.map((option, index) => (
                <motion.div
                  key={option.value}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Button
                    variant="outline"
                    className={`w-full p-6 h-auto text-left border-2 transition-all duration-200 ${
                      answers[currentQuestion.id as keyof typeof answers] === option.value
                        ? "border-[#006B7A] bg-[#006B7A]/5 text-[#006B7A]"
                        : "border-gray-200 hover:border-[#006B7A]/50 hover:bg-[#006B7A]/5"
                    }`}
                    onClick={() => handleOptionSelect(option.value)}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <div className="font-semibold text-base">{option.label}</div>
                        <div className="text-sm text-gray-500 mt-1">{option.subtitle}</div>
                      </div>
                      <ArrowRight className="h-5 w-5 opacity-50" />
                    </div>
                  </Button>
                </motion.div>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <Button
                variant="ghost"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="text-gray-600"
              >
                Previous
              </Button>
              <div className="text-sm text-gray-500">
                {currentStep === questions.length - 1 ? "Complete setup" : "Continue"}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}