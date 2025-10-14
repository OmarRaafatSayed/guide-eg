import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Heart, 
  MessageCircle, 
  Share, 
  Bookmark, 
  MapPin, 
  MoreHorizontal,
  Award
} from "lucide-react";
import { Post, getBadgeById, formatTimeAgo } from "@/lib/social-data";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
  onShare: (postId: string) => void;
  onBookmark: (postId: string) => void;
}

export function PostCard({ post, onLike, onComment, onShare, onBookmark }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked || false);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);

  const handleLike = () => {
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    setLikesCount(prev => newLikedState ? prev + 1 : prev - 1);
    onLike(post.id);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    onBookmark(post.id);
  };

  const earnedBadges = post.badges?.map(badgeId => getBadgeById(badgeId)).filter(Boolean) || [];

  return (
    <Card className="w-full bg-white/90 backdrop-blur-xl border-0 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-6 pb-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12 ring-2 ring-[#006B7A]/20">
            <AvatarImage src={post.userAvatar} alt={post.username} />
            <AvatarFallback className="bg-gradient-to-br from-[#006B7A] to-[#004A58] text-white font-semibold">
              {post.userFullName.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-gray-900">{post.username}</span>
              {earnedBadges.length > 0 && (
                <div className="flex items-center gap-1">
                  <Award className="h-4 w-4 text-yellow-500" />
                  <span className="text-xs font-medium text-yellow-600">{earnedBadges.length}</span>
                </div>
              )}
            </div>
            {post.location && (
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <MapPin className="h-4 w-4 text-[#006B7A]" />
                <span className="font-medium">{post.location.name}</span>
              </div>
            )}
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover:bg-gray-100 rounded-full">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-xl shadow-xl">
            <DropdownMenuItem>Report</DropdownMenuItem>
            <DropdownMenuItem>Hide</DropdownMenuItem>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Images */}
      {post.images.length > 0 && (
        <div className="relative mx-6 mb-4 rounded-xl overflow-hidden">
          {post.images.length === 1 ? (
            <motion.img
              src={post.images[0]}
              alt="Post content"
              className="w-full aspect-[4/3] object-cover cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {post.images.slice(0, 4).map((image, index) => (
                <motion.div 
                  key={index} 
                  className="relative overflow-hidden rounded-lg"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <img
                    src={image}
                    alt={`Post content ${index + 1}`}
                    className="w-full aspect-square object-cover cursor-pointer"
                  />
                  {index === 3 && post.images.length > 4 && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                      <span className="text-white font-bold text-lg">
                        +{post.images.length - 4}
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between px-6 pb-4">
        <div className="flex items-center gap-6">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleLike}
            className="flex items-center gap-2 p-2 rounded-full hover:bg-red-50 transition-colors"
          >
            <motion.div
              animate={isLiked ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <Heart
                className={`h-7 w-7 transition-colors ${
                  isLiked ? "fill-red-500 text-red-500" : "text-gray-600 hover:text-red-500"
                }`}
              />
            </motion.div>
            <span className={`text-sm font-medium ${
              isLiked ? "text-red-500" : "text-gray-600"
            }`}>
              {likesCount}
            </span>
          </motion.button>
          
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setShowComments(!showComments);
              onComment(post.id);
            }}
            className="flex items-center gap-2 p-2 rounded-full hover:bg-blue-50 transition-colors"
          >
            <MessageCircle className="h-7 w-7 text-gray-600 hover:text-blue-500 transition-colors" />
            <span className="text-sm font-medium text-gray-600">{post.comments.length}</span>
          </motion.button>
          
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => onShare(post.id)} 
            className="flex items-center gap-2 p-2 rounded-full hover:bg-green-50 transition-colors"
          >
            <Share className="h-7 w-7 text-gray-600 hover:text-green-500 transition-colors" />
          </motion.button>
        </div>
        
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={handleBookmark}
          className="p-2 rounded-full hover:bg-yellow-50 transition-colors"
        >
          <Bookmark
            className={`h-7 w-7 transition-colors ${
              isBookmarked ? "fill-yellow-500 text-yellow-500" : "text-gray-600 hover:text-yellow-500"
            }`}
          />
        </motion.button>
      </div>

      {/* Badges */}
      {earnedBadges.length > 0 && (
        <div className="px-6 pb-4">
          <div className="flex items-center gap-2 flex-wrap">
            {earnedBadges.map((badge) => (
              <motion.div
                key={badge.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                <Badge 
                  className={`text-xs font-semibold px-3 py-1 rounded-full shadow-md ${
                    badge.rarity === 'legendary' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' :
                    badge.rarity === 'epic' ? 'bg-gradient-to-r from-purple-400 to-pink-500 text-white' :
                    badge.rarity === 'rare' ? 'bg-gradient-to-r from-blue-400 to-indigo-500 text-white' :
                    'bg-gradient-to-r from-green-400 to-emerald-500 text-white'
                  }`}
                >
                  <span className="mr-1">{badge.icon}</span>
                  {badge.name}
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Caption */}
      <div className="px-6 pb-4">
        <div className="text-base leading-relaxed">
          <span className="font-bold mr-2 text-gray-900">{post.username}</span>
          <span className="text-gray-700">{post.content}</span>
        </div>
      </div>

      {/* Comments preview */}
      {post.comments.length > 0 && (
        <div className="px-4 pb-2">
          <button
            onClick={() => setShowComments(!showComments)}
            className="text-sm text-muted-foreground"
          >
            View all {post.comments.length} comments
          </button>
          
          {!showComments && post.comments.slice(0, 2).map((comment) => (
            <div key={comment.id} className="text-sm mt-1">
              <span className="font-semibold mr-2">{comment.username}</span>
              {comment.content}
            </div>
          ))}
        </div>
      )}

      {/* Expanded comments */}
      {showComments && (
        <div className="px-4 pb-2 border-t pt-2 mt-2">
          {post.comments.map((comment) => (
            <div key={comment.id} className="flex items-start gap-2 mb-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={comment.userAvatar} alt={comment.username} />
                <AvatarFallback>{comment.username.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="text-sm">
                  <span className="font-semibold mr-2">{comment.username}</span>
                  {comment.content}
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-muted-foreground">
                    {formatTimeAgo(comment.createdAt)}
                  </span>
                  <button className="text-xs text-muted-foreground font-semibold">
                    Reply
                  </button>
                  <button className="text-xs text-muted-foreground">
                    {comment.likes} likes
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Timestamp */}
      <div className="px-6 pb-6">
        <span className="text-sm text-gray-500 font-medium">
          {formatTimeAgo(post.createdAt)}
        </span>
      </div>
    </Card>
  );
}