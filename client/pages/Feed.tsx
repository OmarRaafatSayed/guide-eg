import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { PostCard } from "@/components/feed/PostCard";
import { StoriesBar } from "@/components/feed/StoriesBar";
import { BadgeShowcase } from "@/components/feed/BadgeShowcase";
import { ProfileSetup } from "@/components/feed/ProfileSetup";
import { UserSettings } from "@/components/feed/UserSettings";
import { PostComposer } from "@/components/feed/PostComposer";
import { samplePosts, sampleStories, Post, Story } from "@/lib/social-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Camera, Users, TrendingUp, Award, Heart, MessageCircle, Plus, Settings, Shield, Menu, Home, Compass, Trophy, UserCheck, Search, Bell, Bookmark } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/feed-enhancements.css";

export default function FeedPage() {
  const { user, requireEmail } = useAuth();
  const [posts, setPosts] = useState<Post[]>(samplePosts);
  const [stories, setStories] = useState<Story[]>(sampleStories);
  const [activeTab, setActiveTab] = useState<'feed' | 'explore' | 'badges'>('feed');
  const [isLoading, setIsLoading] = useState(false);
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showPostComposer, setShowPostComposer] = useState(false);
  const [isProfileComplete, setIsProfileComplete] = useState(false);

  // Check if user is registered and profile setup status
  useEffect(() => {
    if (!user.registered) {
      requireEmail("Access to the Feed is restricted to registered users. Please sign in to connect with fellow travelers and share your Egypt adventures.");
    } else {
      // Check if this is first time accessing feed (profile setup)
      const hasCompletedSetup = user.bio !== undefined || user.travelInterests?.length > 0 || user.profilePicture;
      if (!hasCompletedSetup && !showProfileSetup) {
        setShowProfileSetup(true);
      } else {
        setIsProfileComplete(true);
      }
    }
  }, [user.registered, user.bio, user.travelInterests, user.profilePicture, requireEmail, showProfileSetup]);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const newLikedState = !post.isLiked;
        return {
          ...post,
          isLiked: newLikedState,
          likes: newLikedState ? post.likes + 1 : post.likes - 1
        };
      }
      return post;
    }));
    toast.success("Post liked!");
  };

  const handleComment = (postId: string) => {
    toast.info("Comment feature coming soon!");
  };

  const handleShare = (postId: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`);
    toast.success("Post link copied to clipboard!");
  };

  const handleBookmark = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return { ...post, isBookmarked: !post.isBookmarked };
      }
      return post;
    }));
    toast.success("Post bookmarked!");
  };

  const handleStoryClick = (story: Story) => {
    toast.info("Story viewer coming soon!");
  };

  const handleAddStory = () => {
    setShowPostComposer(true);
  };

  const handleCreatePost = (postData: { content: string; images: string[]; location?: string }) => {
    const newPost: Post = {
      id: `post_${Date.now()}`,
      userId: user.username,
      username: user.username,
      userFullName: user.fullName || user.username,
      userAvatar: user.profilePicture,
      content: postData.content,
      images: postData.images,
      location: postData.location ? {
        name: postData.location,
        governorate: 'Unknown' // In real app, this would be determined from location
      } : undefined,
      likes: 0,
      comments: [],
      shares: 0,
      createdAt: new Date().toISOString(),
      isLiked: false
    };
    
    setPosts(prev => [newPost, ...prev]);
    setShowPostComposer(false);
  };

  const handleProfileSetupComplete = () => {
    setShowProfileSetup(false);
    setIsProfileComplete(true);
    toast.success("Welcome to the NileNavigator community!");
  };

  const loadMorePosts = () => {
    setIsLoading(true);
    // Simulate loading more posts
    setTimeout(() => {
      setIsLoading(false);
      toast.success("No more posts to load");
    }, 1000);
  };

  // Show profile setup for first-time users
  if (showProfileSetup) {
    return <ProfileSetup onComplete={handleProfileSetupComplete} />;
  }

  if (!user.registered) {
    return (
      <section className="container py-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Private Community Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Join the NileNavigator Community</h3>
              <p className="text-muted-foreground mb-4">
                Connect with fellow Egypt travelers in our private social platform. 
                Share experiences, discover hidden gems, and earn travel badges.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-blue-800">
                  <strong>Private Community:</strong> Only registered members can view and interact with content. 
                  Your privacy is protected.
                </p>
              </div>
              <Button onClick={() => requireEmail()}>
                Register to Join Community
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Mobile Header - Mobile Only */}
      <div className="md:hidden sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 px-3 py-2 safe-area-inset-top">
        <div className="flex items-center justify-between h-12">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="p-1.5 h-8 w-8">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 sm:w-80 p-0">
              <div className="flex flex-col h-full bg-white">
                <div className="p-4 sm:p-6 border-b border-gray-100">
                  <h2 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
                    NileNavigator
                  </h2>
                </div>
                <nav className="flex-1 p-3 sm:p-4 space-y-2">
                  <Button className="w-full justify-start bg-gradient-to-r from-[#006B7A] to-[#004A58] text-white shadow-lg text-sm sm:text-base">
                    <Home className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                    Feed
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-gray-600 hover:bg-blue-50 text-sm sm:text-base">
                    <Compass className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                    Explore
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-gray-600 hover:bg-blue-50 text-sm sm:text-base">
                    <Users className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                    Groups
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-gray-600 hover:bg-blue-50 text-sm sm:text-base">
                    <Settings className="mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                    More
                  </Button>
                </nav>
                <div className="p-4 border-t border-gray-100">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12 ring-2 ring-[#006B7A]/20">
                      <AvatarImage src={user.profilePicture} alt={user.username} />
                      <AvatarFallback className="bg-gradient-to-br from-[#006B7A] to-[#004A58] text-white font-semibold">
                        {user.username.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-900">{user.username}</p>
                      <p className="text-sm text-gray-500">{user.fullName}</p>
                    </div>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          
          <h1 className="text-base font-bold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
            Community
          </h1>
          
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="p-1.5 h-8 w-8">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="p-1.5 h-8 w-8 relative">
              <Bell className="h-4 w-4" />
              <div className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 bg-red-500 rounded-full"></div>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Tablet Vertical Icon Bar */}
        <div className="hidden md:flex xl:hidden md:w-16 md:flex-col md:fixed md:inset-y-0 bg-white/90 backdrop-blur-xl border-r border-gray-100 shadow-sm z-40">
          <div className="flex flex-col items-center pt-6 pb-4 space-y-4">
            <div className="mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-[#006B7A] to-[#004A58] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
            </div>
            <nav className="flex flex-col items-center space-y-3">
              <Button size="sm" className="w-12 h-12 p-0 bg-gradient-to-r from-[#006B7A] to-[#004A58] text-white rounded-xl">
                <Home className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="w-12 h-12 p-0 text-gray-600 hover:bg-blue-50 rounded-xl">
                <Compass className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="w-12 h-12 p-0 text-gray-600 hover:bg-blue-50 rounded-xl">
                <Users className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="w-12 h-12 p-0 text-gray-600 hover:bg-blue-50 rounded-xl">
                <Settings className="h-5 w-5" />
              </Button>
            </nav>
          </div>
        </div>

        {/* Desktop Sidebar */}
        <div className="hidden xl:flex xl:w-72 xl:flex-col xl:fixed xl:inset-y-0 bg-white/80 backdrop-blur-xl border-r border-gray-100 shadow-sm">
          <div className="flex flex-col flex-grow pt-6 pb-4 overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-6 mb-8">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
                NileNavigator
              </h2>
            </div>
            <div className="flex-grow flex flex-col">
              <nav className="flex-1 px-4 space-y-2">
                <Button className="w-full justify-start bg-gradient-to-r from-[#006B7A] to-[#004A58] text-white shadow-lg hover:shadow-xl transition-all duration-200">
                  <Home className="mr-3 h-5 w-5" />
                  Feed
                </Button>
                <Button variant="ghost" className="w-full justify-start text-gray-600 hover:bg-blue-50 hover:text-[#006B7A] transition-colors">
                  <Compass className="mr-3 h-5 w-5" />
                  Explore
                </Button>
                <Button variant="ghost" className="w-full justify-start text-gray-600 hover:bg-blue-50 hover:text-[#006B7A] transition-colors">
                  <Trophy className="mr-3 h-5 w-5" />
                  Badges
                </Button>
                <Button variant="ghost" className="w-full justify-start text-gray-600 hover:bg-blue-50 hover:text-[#006B7A] transition-colors">
                  <Users className="mr-3 h-5 w-5" />
                  Groups
                </Button>
                <Button variant="ghost" className="w-full justify-start text-gray-600 hover:bg-blue-50 hover:text-[#006B7A] transition-colors">
                  <Settings className="mr-3 h-5 w-5" />
                  Settings
                </Button>
              </nav>
            </div>
            
            <div className="flex-shrink-0 flex border-t border-gray-100 p-6">
              <div className="flex items-center w-full">
                <Avatar className="h-12 w-12 ring-2 ring-[#006B7A]/20">
                  <AvatarImage src={user.profilePicture} alt={user.username} />
                  <AvatarFallback className="bg-gradient-to-br from-[#006B7A] to-[#004A58] text-white font-semibold">
                    {user.username.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-semibold text-gray-900">{user.username}</p>
                  <p className="text-xs text-gray-500">{user.fullName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:pl-16 xl:pl-72 flex flex-col flex-1">
          {/* Tablet Header - Only visible on tablets */}
          <div className="hidden md:flex xl:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 py-4">
            <div className="flex items-center justify-between w-full max-w-4xl mx-auto">
              <h1 className="text-xl font-bold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
                Community Feed
              </h1>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="border-[#006B7A] text-[#006B7A]">
                  <Search className="h-4 w-4 mr-2" />
                  Discover
                </Button>
                <Button size="sm" className="bg-gradient-to-r from-[#006B7A] to-[#004A58] text-white" onClick={() => setShowPostComposer(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Post
                </Button>
              </div>
            </div>
          </div>

          {/* Stories Bar */}
          <div className="bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm">
            <StoriesBar
              stories={stories}
              onStoryClick={handleStoryClick}
              onAddStory={handleAddStory}
              currentUser={{
                username: user.username,
                avatar: user.profilePicture
              }}
            />
          </div>

          <div className="flex-1 pb-16 md:pb-6">
            <div className="max-w-6xl mx-auto py-3 px-3 sm:px-4 md:py-6 md:px-6">
              {/* Desktop Header */}
              <div className="hidden xl:flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
                    Community Feed
                  </h1>
                  <p className="text-gray-600 mt-1">Connect with fellow Egypt travelers</p>
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    onClick={() => setShowPostComposer(true)} 
                    className="bg-gradient-to-r from-[#006B7A] to-[#004A58] hover:from-[#005A66] hover:to-[#003A46] text-white shadow-lg hover:shadow-xl transition-all duration-200 px-6 py-3 rounded-xl"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Create Post
                  </Button>
                </motion.div>
              </div>

              {/* Mobile Trending Topics */}
              <div className="md:hidden mb-4">
                <Card className="bg-white/90 backdrop-blur-xl border-0 shadow-lg rounded-xl overflow-hidden">
                  <CardHeader className="pb-2 bg-gradient-to-r from-[#006B7A]/5 to-[#004A58]/5 p-3">
                    <CardTitle className="text-base font-semibold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Trending Now
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-3">
                    <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
                      {[
                        { tag: '#PyramidsOfGiza', posts: '73k' },
                        { tag: '#RedSeaDiving', posts: '45k' },
                        { tag: '#LuxorTemples', posts: '89k' },
                        { tag: '#NileRiver', posts: '67k' }
                      ].map((item) => (
                        <motion.div 
                          key={item.tag}
                          className="flex-shrink-0 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-full px-3 py-1.5 border border-[#006B7A]/20 min-w-fit"
                          whileTap={{ scale: 0.95 }}
                        >
                          <div className="text-center">
                            <p className="text-xs font-semibold text-[#006B7A] whitespace-nowrap">{item.tag}</p>
                            <p className="text-[10px] text-gray-500">{item.posts}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Main Feed Layout */}
              <div className="grid xl:grid-cols-4 gap-4 md:gap-6">
                {/* Posts Feed */}
                <div className="xl:col-span-3 space-y-4 md:space-y-6">
                  <AnimatePresence>
                    {posts.map((post, index) => (
                      <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <PostCard
                          post={post}
                          onLike={handleLike}
                          onComment={handleComment}
                          onShare={handleShare}
                          onBookmark={handleBookmark}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {/* Load More Button */}
                  <div className="text-center py-8">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button 
                        variant="outline" 
                        onClick={loadMorePosts}
                        disabled={isLoading}
                        className="bg-white/80 backdrop-blur-sm border-[#006B7A] text-[#006B7A] hover:bg-[#006B7A] hover:text-white shadow-lg rounded-xl px-8 py-3 transition-all duration-200"
                      >
                        {isLoading ? "Loading..." : "Load More Posts"}
                      </Button>
                    </motion.div>
                  </div>
                </div>

                {/* Right Sidebar - Desktop Only */}
                <div className="hidden xl:block xl:col-span-1 space-y-6">
                  {/* Quick Actions */}
                  <Card className="bg-white/80 backdrop-blur-xl border-0 shadow-xl rounded-2xl overflow-hidden">
                    <CardHeader className="pb-4 bg-gradient-to-r from-[#006B7A]/5 to-[#004A58]/5">
                      <CardTitle className="text-lg font-semibold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 p-6">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button 
                          className="w-full bg-gradient-to-r from-[#006B7A] to-[#004A58] hover:from-[#005A66] hover:to-[#003A46] text-white shadow-lg rounded-xl transition-all duration-200" 
                          onClick={() => setShowPostComposer(true)}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          New Post
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button variant="outline" className="w-full border-[#006B7A] text-[#006B7A] hover:bg-[#006B7A] hover:text-white rounded-xl transition-all duration-200">
                          <Camera className="h-4 w-4 mr-2" />
                          Add Story
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button variant="outline" className="w-full border-[#006B7A] text-[#006B7A] hover:bg-[#006B7A] hover:text-white rounded-xl transition-all duration-200">
                          <Users className="h-4 w-4 mr-2" />
                          Find Friends
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>

                  {/* Trending Topics */}
                  <Card className="bg-white/80 backdrop-blur-xl border-0 shadow-xl rounded-2xl overflow-hidden">
                    <CardHeader className="pb-4 bg-gradient-to-r from-[#006B7A]/5 to-[#004A58]/5">
                      <CardTitle className="text-lg font-semibold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2" />
                        Trending in Egypt
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        {[
                          { tag: '#PyramidsOfGiza', posts: '73k', trend: '+12%' },
                          { tag: '#RedSeaDiving', posts: '45k', trend: '+8%' },
                          { tag: '#LuxorTemples', posts: '89k', trend: '+15%' },
                          { tag: '#NileRiver', posts: '67k', trend: '+5%' },
                          { tag: '#SinaiBedouins', posts: '52k', trend: '+20%' }
                        ].map((item, index) => (
                          <motion.div 
                            key={item.tag} 
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-blue-50/50 cursor-pointer transition-colors"
                            whileHover={{ scale: 1.02 }}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div>
                              <span className="text-sm font-semibold text-[#006B7A]">{item.tag}</span>
                              <p className="text-xs text-gray-500">{item.posts} posts</p>
                            </div>
                            <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                              {item.trend}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Badges */}
                  {user.badges && user.badges.length > 0 && (
                    <Card className="bg-white/80 backdrop-blur-xl border-0 shadow-xl rounded-2xl overflow-hidden">
                      <CardHeader className="pb-4 bg-gradient-to-r from-[#006B7A]/5 to-[#004A58]/5">
                        <CardTitle className="text-lg font-semibold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent flex items-center">
                          <Trophy className="h-5 w-5 mr-2" />
                          Recent Badges
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <BadgeShowcase
                          badges={user.badges.slice(0, 4)}
                          title=""
                          showDescription={false}
                          layout="grid"
                        />
                      </CardContent>
                    </Card>
                  )}

                  {/* Suggested Users */}
                  <Card className="bg-white/80 backdrop-blur-xl border-0 shadow-xl rounded-2xl overflow-hidden">
                    <CardHeader className="pb-4 bg-gradient-to-r from-[#006B7A]/5 to-[#004A58]/5">
                      <CardTitle className="text-lg font-semibold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent flex items-center">
                        <UserCheck className="h-5 w-5 mr-2" />
                        Suggested for You
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        {[
                          { username: 'travel_photographer', followers: '12.5k', verified: true },
                          { username: 'egypt_guide', followers: '8.2k', verified: false },
                          { username: 'adventure_seeker', followers: '5.7k', verified: true },
                          { username: 'nile_explorer', followers: '3.1k', verified: false }
                        ].map((suggestedUser, index) => (
                          <motion.div 
                            key={suggestedUser.username} 
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50/50 transition-colors"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <Avatar className="h-12 w-12 flex-shrink-0 ring-2 ring-[#006B7A]/20">
                              <AvatarFallback className="bg-gradient-to-br from-[#006B7A] to-[#004A58] text-white font-semibold">
                                {suggestedUser.username.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1">
                                <span className="text-sm font-semibold truncate">{suggestedUser.username}</span>
                                {suggestedUser.verified && <span className="text-blue-500 text-sm">✓</span>}
                              </div>
                              <span className="text-xs text-gray-500">{suggestedUser.followers} followers</span>
                            </div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button size="sm" className="bg-gradient-to-r from-[#006B7A] to-[#004A58] hover:from-[#005A66] hover:to-[#003A46] text-white flex-shrink-0 rounded-xl shadow-md">
                                Follow
                              </Button>
                            </motion.div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Community Stats */}
                  <Card className="bg-white/80 backdrop-blur-xl border-0 shadow-xl rounded-2xl overflow-hidden">
                    <CardHeader className="pb-4 bg-gradient-to-r from-[#006B7A]/5 to-[#004A58]/5">
                      <CardTitle className="text-lg font-semibold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent flex items-center">
                        <Users className="h-5 w-5 mr-2" />
                        Community Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        {[
                          { label: 'Active Members', value: '1,247', icon: '👥' },
                          { label: 'Posts This Week', value: '89', icon: '📝' },
                          { label: 'Badges Earned', value: '2,156', icon: '🏆' },
                          { label: 'Countries Visited', value: '47', icon: '🌍' }
                        ].map((stat, index) => (
                          <motion.div 
                            key={stat.label}
                            className="flex justify-between items-center p-3 rounded-xl bg-gradient-to-r from-blue-50/50 to-indigo-50/50"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{stat.icon}</span>
                              <span className="text-sm font-medium text-gray-700">{stat.label}</span>
                            </div>
                            <span className="font-bold text-lg bg-gradient-to-r from-[#006B7A] to-[#004A58] bg-clip-text text-transparent">
                              {stat.value}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation - Mobile Only */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-gray-100 px-2 py-1 safe-area-inset-bottom">
        <div className="flex items-center justify-around max-w-sm mx-auto">
          <motion.button 
            className="flex flex-col items-center gap-0.5 p-2 rounded-lg bg-gradient-to-r from-[#006B7A] to-[#004A58] text-white shadow-lg min-w-[60px] touch-target"
            whileTap={{ scale: 0.95 }}
          >
            <Home className="h-4 w-4" />
            <span className="text-[10px] font-medium">Feed</span>
          </motion.button>
          
          <motion.button 
            className="flex flex-col items-center gap-0.5 p-2 rounded-lg text-gray-600 hover:bg-blue-50 transition-colors min-w-[60px] touch-target"
            whileTap={{ scale: 0.95 }}
          >
            <Compass className="h-4 w-4" />
            <span className="text-[10px] font-medium">Explore</span>
          </motion.button>
          
          {/* Central FAB */}
          <motion.button 
            onClick={() => setShowPostComposer(true)}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-[#006B7A] to-[#004A58] text-white shadow-2xl -mt-6 border-4 border-white mx-1 touch-target"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            style={{ 
              boxShadow: '0 8px 32px rgba(0, 107, 122, 0.4), 0 0 0 4px white'
            }}
          >
            <Plus className="h-6 w-6" />
          </motion.button>
          
          <motion.button 
            className="flex flex-col items-center gap-0.5 p-2 rounded-lg text-gray-600 hover:bg-blue-50 transition-colors min-w-[60px] touch-target relative"
            whileTap={{ scale: 0.95 }}
          >
            <Users className="h-4 w-4" />
            <span className="text-[10px] font-medium">Groups</span>
            <div className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 bg-red-500 rounded-full pulse-notification"></div>
          </motion.button>
          
          <motion.button 
            className="flex flex-col items-center gap-0.5 p-2 rounded-lg text-gray-600 hover:bg-blue-50 transition-colors min-w-[60px] touch-target"
            whileTap={{ scale: 0.95 }}
          >
            <Settings className="h-4 w-4" />
            <span className="text-[10px] font-medium">More</span>
          </motion.button>
        </div>
      </div>

      {/* Modals */}
      {showSettings && (
        <UserSettings onClose={() => setShowSettings(false)} />
      )}
      
      {showPostComposer && (
        <PostComposer 
          onClose={() => setShowPostComposer(false)}
          onPost={handleCreatePost}
        />
      )}
    </div>
  );
}


