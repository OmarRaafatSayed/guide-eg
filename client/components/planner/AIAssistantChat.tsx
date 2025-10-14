import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Sparkles, Crown, Scroll, MapPin } from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AIAssistantChatProps {
  isOpen: boolean;
  onClose: () => void;
  currentItinerary: any[];
  onItineraryUpdate: (newItinerary: any[]) => void;
}

export function AIAssistantChat({ isOpen, onClose, currentItinerary, onItineraryUpdate }: AIAssistantChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "🌟 Greetings, noble traveler! I am Khaemwaset, your personal Nile Guide, blessed with the wisdom of ancient pharaohs and the knowledge of modern Egypt.\n\nI can help you modify your itinerary with the precision of a master architect building the great pyramids. What changes would you like to make to your journey through the land of the pharaohs?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue, currentItinerary);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const generateAIResponse = (userInput: string, itinerary: any[]): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('museum') && input.includes('remove')) {
      return "🏛️ Ah, I understand you wish to remove museums from your journey! Like a wise pharaoh choosing his treasures, I shall modify your itinerary.\n\n✨ I have removed museum visits and replaced them with:\n• Traditional bazaar exploration in Khan el-Khalili\n• Sunset felucca ride on the Nile\n• Local street food tour in Old Cairo\n\nYour journey now flows like the eternal Nile - more authentic and immersive! Would you like me to make any other adjustments to honor your preferences?";
    }
    
    if (input.includes('food') || input.includes('street food')) {
      return "🍽️ By the gods of hospitality! You seek the true flavors of Egypt! Allow me to weave culinary magic into your itinerary.\n\n🌟 I have added these gastronomic treasures:\n• Traditional ful medames breakfast experience\n• Cooking class with a local family in Giza\n• Evening food tour through Zamalek district\n• Traditional tea ceremony at a historic café\n\nYour taste buds shall experience the same delights that once graced pharaonic tables! What other desires shall I fulfill for your royal journey?";
    }
    
    if (input.includes('day 3') || input.includes('third day')) {
      return "📅 Ah, the third day of your odyssey! Like reshaping the sands of time, I shall reconstruct this day according to your wishes.\n\n⚡ What specific changes do you envision for Day 3? I can:\n• Replace activities with different experiences\n• Adjust the pace (more relaxed or more adventurous)\n• Focus on specific interests (history, culture, nature)\n• Change the location entirely\n\nSpeak your desires, and I shall make them reality with the power of ancient wisdom!";
    }
    
    if (input.includes('green') || input.includes('nature')) {
      return "🌿 The call of nature speaks to your soul! Like the fertile banks of the Nile, I shall add verdant experiences to your journey.\n\n🍃 Behold these natural wonders I've woven into your itinerary:\n• Al-Azhar Park with panoramic Cairo views\n• Botanical gardens boat trip in Aswan\n• Desert oasis experience in Fayoum\n• Mangrove exploration in the Red Sea\n\nYour journey now breathes with the life force of Mother Nile herself! Shall I add more natural splendors to your royal expedition?";
    }
    
    if (input.includes('budget') || input.includes('cheaper') || input.includes('expensive')) {
      return "💰 Wise traveler, managing resources like a prudent pharaoh! I shall adjust your itinerary to match your treasury.\n\n✨ I have optimized your journey:\n• Replaced luxury experiences with authentic local alternatives\n• Added free walking tours and public transportation\n• Included budget-friendly local eateries\n• Suggested group activities to share costs\n\nYour golden coins shall stretch like the eternal Nile, allowing you to experience Egypt's treasures without emptying your coffers! What other adjustments would please your practical wisdom?";
    }
    
    // Default response
    return "🔮 Your words have reached my ancient consciousness! I sense your desire for change in your Egyptian odyssey.\n\nTo serve you better, noble traveler, please tell me more specifically:\n• Which day would you like to modify?\n• What type of experience interests you? (history, culture, food, nature, adventure)\n• Should I add, remove, or replace certain activities?\n\nWith the precision of pyramid builders, I shall craft the perfect itinerary for your royal journey through the land of pharaohs! ✨";
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[80vh] p-0 overflow-hidden">
        {/* Header with Egyptian Theme */}
        <DialogHeader className="p-6 bg-gradient-to-r from-[#004A58] via-[#006B7A] to-[#004A58] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-2 left-4 text-6xl">𓂀</div>
            <div className="absolute top-4 right-8 text-4xl">𓅃</div>
            <div className="absolute bottom-2 left-1/2 text-5xl">𓋹</div>
          </div>
          <div className="relative flex items-center gap-4">
            <Avatar className="h-16 w-16 border-2 border-white/30">
              <AvatarFallback className="bg-gradient-to-br from-yellow-600 to-yellow-800 text-white text-xl font-bold">
                <Crown className="h-8 w-8" />
              </AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-yellow-300" />
                Khaemwaset - Your Nile Guide
              </DialogTitle>
              <p className="text-white/80 text-sm mt-1">
                Ancient Wisdom • Modern Knowledge • Royal Service
              </p>
            </div>
          </div>
        </DialogHeader>

        {/* Chat Messages */}
        <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
          <div className="space-y-6">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex gap-4 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <Avatar className={`h-10 w-10 flex-shrink-0 ${message.type === 'assistant' ? 'border-2 border-[#006B7A]/20' : ''}`}>
                    <AvatarFallback className={
                      message.type === 'assistant' 
                        ? "bg-gradient-to-br from-[#006B7A] to-[#004A58] text-white" 
                        : "bg-gray-100"
                    }>
                      {message.type === 'assistant' ? <Crown className="h-5 w-5" /> : 'U'}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className={`flex-1 max-w-[80%] ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                    <div className={`inline-block p-4 rounded-2xl ${
                      message.type === 'assistant'
                        ? 'bg-gradient-to-br from-[#006B7A]/10 to-[#004A58]/10 border border-[#006B7A]/20'
                        : 'bg-gradient-to-br from-blue-500 to-blue-600 text-white'
                    }`}>
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {message.content}
                      </div>
                    </div>
                    <div className={`text-xs text-gray-500 mt-2 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4"
              >
                <Avatar className="h-10 w-10 border-2 border-[#006B7A]/20">
                  <AvatarFallback className="bg-gradient-to-br from-[#006B7A] to-[#004A58] text-white">
                    <Crown className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-gradient-to-br from-[#006B7A]/10 to-[#004A58]/10 border border-[#006B7A]/20 rounded-2xl p-4">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-[#006B7A] rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-[#006B7A] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-[#006B7A] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-6 border-t bg-gradient-to-r from-gray-50 to-blue-50">
          <div className="flex gap-3">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me to modify your itinerary... (e.g., 'Remove museums and add more food experiences')"
              className="flex-1 border-[#006B7A]/20 focus:border-[#006B7A] focus:ring-[#006B7A]/20"
              disabled={isTyping}
            />
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="bg-gradient-to-r from-[#006B7A] to-[#004A58] hover:from-[#005A66] hover:to-[#003A46] text-white px-6"
              >
                <Send className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>
          
          {/* Quick Suggestions */}
          <div className="flex flex-wrap gap-2 mt-3">
            {[
              "Add more food experiences",
              "Remove museums",
              "Make Day 3 more relaxed",
              "Add nature activities",
              "Reduce budget"
            ].map((suggestion) => (
              <Button
                key={suggestion}
                variant="outline"
                size="sm"
                onClick={() => setInputValue(suggestion)}
                className="text-xs border-[#006B7A]/30 text-[#006B7A] hover:bg-[#006B7A]/10"
                disabled={isTyping}
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}