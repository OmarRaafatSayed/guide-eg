import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Story } from "@/lib/social-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface StoriesBarProps {
  stories: Story[];
  onStoryClick: (story: Story) => void;
  onAddStory: () => void;
  currentUser?: {
    username: string;
    avatar?: string;
  };
}

export function StoriesBar({ stories, onStoryClick, onAddStory, currentUser }: StoriesBarProps) {
  const [viewedStories, setViewedStories] = useState<Set<string>>(new Set());

  const handleStoryClick = (story: Story) => {
    setViewedStories(prev => new Set([...prev, story.id]));
    onStoryClick(story);
  };

  // Group stories by user
  const storiesByUser = stories.reduce((acc, story) => {
    if (!acc[story.userId]) {
      acc[story.userId] = [];
    }
    acc[story.userId].push(story);
    return acc;
  }, {} as Record<string, Story[]>);

  const userStories = Object.entries(storiesByUser).map(([userId, userStoryList]) => ({
    userId,
    username: userStoryList[0].username,
    avatar: userStoryList[0].userAvatar,
    stories: userStoryList,
    hasUnviewed: userStoryList.some(story => !viewedStories.has(story.id) && !story.isViewed)
  }));

  return (
    <div className="bg-white/90 backdrop-blur-xl border-b border-gray-100 py-6">
      <ScrollArea className="w-full">
        <div className="flex gap-6 px-6">
          {/* Add Story Button */}
          {currentUser && (
            <motion.div 
              className="flex flex-col items-center gap-2 min-w-[80px]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative">
                <div className="p-1 rounded-full bg-gradient-to-tr from-gray-200 to-gray-300">
                  <Avatar className="h-16 w-16 border-2 border-white shadow-lg">
                    <AvatarImage src={currentUser.avatar} alt={currentUser.username} />
                    <AvatarFallback className="bg-gradient-to-br from-[#006B7A] to-[#004A58] text-white font-bold text-lg">
                      {currentUser.username.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Button
                    size="sm"
                    onClick={onAddStory}
                    className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full p-0 bg-gradient-to-r from-[#006B7A] to-[#004A58] hover:from-[#005A66] hover:to-[#003A46] shadow-lg border-2 border-white"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </motion.div>
              </div>
              <span className="text-sm font-medium text-center max-w-[80px] truncate text-gray-700">
                Your Story
              </span>
            </motion.div>
          )}

          {/* User Stories */}
          {userStories.map(({ userId, username, avatar, stories: userStoryList, hasUnviewed }, index) => (
            <motion.div
              key={userId}
              className="flex flex-col items-center gap-2 min-w-[80px] cursor-pointer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleStoryClick(userStoryList[0])}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="relative">
                <div
                  className={`p-1 rounded-full transition-all duration-300 ${
                    hasUnviewed
                      ? "bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 shadow-lg"
                      : "bg-gradient-to-tr from-gray-200 to-gray-300"
                  }`}
                >
                  <Avatar className="h-16 w-16 border-3 border-white shadow-lg">
                    <AvatarImage src={avatar} alt={username} />
                    <AvatarFallback className="bg-gradient-to-br from-[#006B7A] to-[#004A58] text-white font-bold text-lg">
                      {username.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </div>
                {userStoryList.length > 1 && (
                  <motion.div 
                    className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold shadow-lg border-2 border-white"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    {userStoryList.length}
                  </motion.div>
                )}
                {hasUnviewed && (
                  <motion.div 
                    className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white shadow-md"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                )}
              </div>
              <span className="text-sm font-medium text-center max-w-[80px] truncate text-gray-700">
                {username}
              </span>
            </motion.div>
          ))}

          {/* Placeholder for more stories */}
          {userStories.length === 0 && !currentUser && (
            <div className="flex items-center justify-center w-full py-12">
              <div className="text-center">
                <div className="text-4xl mb-2">📸</div>
                <p className="text-base font-medium text-gray-500">No stories available</p>
                <p className="text-sm text-gray-400 mt-1">Be the first to share your adventure!</p>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}