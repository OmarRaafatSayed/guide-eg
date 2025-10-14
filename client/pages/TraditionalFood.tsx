import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Clock, 
  Star, 
  ChefHat, 
  Utensils, 
  Heart,
  BookOpen,
  Search,
  Filter,
  ArrowRight,
  Play,
  Users,
  Award
} from "lucide-react";

const featuredDishes = [
  {
    id: "koshari",
    name: "Koshari",
    description: "Egypt's national dish - a hearty mix of rice, lentils, pasta, and chickpeas topped with spicy tomato sauce",
    culturalFact: "First created in the 19th century, combining Italian, Indian, and Middle Eastern influences",
    image: "/Images/FOOD/SECTION2/Koshari.jpg",
    region: "Cairo",
    difficulty: "Easy",
    cookTime: "45 min",
    rating: 4.8,
    isVegetarian: true
  },
  {
    id: "molokhia",
    name: "Molokhia",
    description: "Traditional green soup made from jute leaves, served with rice and your choice of chicken or meat",
    culturalFact: "Ancient pharaohs considered it the food of kings, calling it 'the royal soup'",
    image: "/Images/FOOD/SECTION2/HERO.jpg",
    region: "Alexandria",
    difficulty: "Medium",
    cookTime: "1.5 hours",
    rating: 4.6,
    isVegetarian: false
  },
  {
    id: "ful-medames",
    name: "Ful Medames",
    description: "Ancient Egyptian breakfast of slow-cooked fava beans with olive oil, garlic, and lemon",
    culturalFact: "Archaeological evidence shows Egyptians have eaten fava beans for over 5,000 years",
    image: "/Images/FOOD/SECTION2/Foul Mudammas.jpg",
    region: "Upper Egypt",
    difficulty: "Easy",
    cookTime: "30 min",
    rating: 4.7,
    isVegetarian: true
  }
];

const foodRegions = [
  { name: "Cairo", count: 45, image: "/Images/FOOD/SECTION3/CAIRO.jpg", signature: "Street Food Capital", dish: "Koshari" },
  { name: "Alexandria", count: 32, image: "/Images/FOOD/SECTION3/ALX.jpg", signature: "Mediterranean Flavors", dish: "Seafood" },
  { name: "Upper Egypt", count: 28, image: "/Images/FOOD/SECTION3/UPPER EGYPT.jpg", signature: "Ancient Traditions", dish: "Ful Medames" },
  { name: "Sinai", count: 15, image: "/Images/FOOD/SECTION3/SINIA.jpg", signature: "Bedouin Heritage", dish: "Zarb" },
  { name: "Delta", count: 38, image: "/Images/FOOD/SECTION3/DELTA.jpg", signature: "Agricultural Bounty", dish: "Molokhia" },
  { name: "Red Sea", count: 12, image: "/Images/FOOD/SECTION3/RED SEA.jpg", signature: "Coastal Cuisine", dish: "Grilled Fish" }
];

const foodStories = [
  {
    id: 1,
    title: "The Ancient Origins of Ful Medames",
    excerpt: "Discover how this humble dish has been nourishing Egyptians for over 5,000 years...",
    readTime: "5 min read",
    image: "/Images/FOOD/SECTION4/STORY.jpg",
    category: "History"
  },
  {
    id: 2,
    title: "Street Food Culture in Cairo",
    excerpt: "From dawn to dusk, explore the vibrant street food scene that defines Egyptian cuisine...",
    readTime: "8 min read",
    image: "/Images/FOOD/SECTION4/STORY1.jpg",
    category: "Culture"
  },
  {
    id: 3,
    title: "Ramadan Traditions and Iftar Delights",
    excerpt: "The special dishes that bring families together during the holy month...",
    readTime: "6 min read",
    image: "/Images/FOOD/SECTION4/HERO - Copy.jpg",
    category: "Traditions"
  }
];

export default function TraditionalFood() {
  const [hoveredDish, setHoveredDish] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Immersive Hero Section with Layering */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/Images/FOOD/SECTION1/HERO.jpg" 
            alt="Egyptian Street Food Scene"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#004A58]/80 via-[#004A58]/60 to-black/40" />
        </div>
        
        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 text-orange-400"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <ChefHat className="h-12 w-12" />
        </motion.div>
        
        <motion.div
          className="absolute top-32 right-20 text-yellow-400"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Utensils className="h-8 w-8" />
        </motion.div>
        
        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Badge className="mb-6 bg-orange-500/20 text-orange-300 border-orange-400/30 px-6 py-3 text-lg">
              <ChefHat className="h-5 w-5 mr-2" />
              Authentic Egyptian Cuisine
            </Badge>
          </motion.div>
          
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-white block mb-4">Traditional</span>
            <span className="bg-gradient-to-r from-orange-400 via-yellow-400 to-red-400 bg-clip-text text-transparent">
              Egyptian Food
            </span>
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl mb-10 text-gray-200 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Embark on a culinary journey through 5,000 years of Egyptian food heritage. 
            From ancient recipes carved in temple walls to modern street food that feeds millions.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <Button asChild size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-10 py-4 text-lg group">
              <Link to="/explore-dishes">
                <Search className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
                Explore Dishes
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-10 py-4 text-lg group">
              <Link to="/food-stories">
                <BookOpen className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
                Read Stories
                <Play className="h-5 w-5 ml-2 group-hover:scale-110 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
          </div>
        </motion.div>
      </section>

      {/* Culinary Showcase Cards Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-orange-50">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-6 bg-[#004A58]/10 text-[#004A58] px-6 py-3 text-lg">
              <Award className="h-5 w-5 mr-2" />
              Culinary Heritage
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold text-[#004A58] mb-6">
              Featured Traditional
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent block">
                Dishes
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover the most beloved dishes that have defined Egyptian cuisine for millennia
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {featuredDishes.map((dish, index) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-500 border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
                  <div className="relative overflow-hidden">
                    <img 
                      src={dish.image} 
                      alt={dish.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    <div className="absolute top-4 left-4">
                      {dish.isVegetarian && (
                        <Badge className="bg-green-500 hover:bg-green-600 text-white">
                          Vegetarian
                        </Badge>
                      )}
                    </div>
                    
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-bold">{dish.rating}</span>
                      </div>
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white mb-2">{dish.name}</h3>
                      <div className="flex items-center gap-4 text-white/80 text-sm">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {dish.region}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {dish.cookTime}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {dish.description}
                    </p>
                    
                    {/* Cultural Factoid */}
                    <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-6 rounded-r-lg">
                      <p className="text-sm text-orange-800 italic font-medium">
                        💡 {dish.culturalFact}
                      </p>
                    </div>
                    
                    <Button asChild className="w-full bg-gradient-to-r from-[#004A58] to-[#006B7A] hover:from-[#003A46] hover:to-[#005A66] text-white group">
                      <Link to={`/dishes/${dish.id}`}>
                        <ChefHat className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                        View Recipe & Story
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map-Inspired Mosaic Region Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#004A58] to-[#006B7A] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-60 h-60 bg-orange-400 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        
        <div className="container mx-auto relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-6 bg-white/20 text-white border-white/30 px-6 py-3 text-lg">
              <MapPin className="h-5 w-5 mr-2" />
              Regional Specialties
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Explore Egypt's
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent block">
                Culinary Map
              </span>
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              From the Mediterranean coast to the Nubian south, each region tells its story through food
            </p>
          </motion.div>
          
          {/* Egypt Map-Inspired Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">
            {foodRegions.map((region, index) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <Link to={`/food-regions/${region.name.toLowerCase().replace(' ', '-')}`}>
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 overflow-hidden">
                    <div className="relative">
                      <img 
                        src={region.image} 
                        alt={region.name}
                        className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      
                      <div className="absolute bottom-2 left-2 right-2">
                        <h3 className="font-bold text-white text-lg">{region.name}</h3>
                        <p className="text-white/80 text-sm">{region.signature}</p>
                      </div>
                      
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-orange-500 text-white text-xs">
                          {region.count} dishes
                        </Badge>
                      </div>
                    </div>
                    
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-white/80">
                          <ChefHat className="h-4 w-4" />
                          <span className="text-sm font-medium">{region.dish}</span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-white/60 group-hover:text-orange-400 group-hover:translate-x-1 transition-all" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Button asChild size="lg" className="bg-white text-[#004A58] hover:bg-gray-100 px-8 py-4 text-lg group">
              <Link to="/food-regions">
                <Filter className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                Explore All Regions
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Magazine Layout Stories Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-6 bg-[#004A58]/10 text-[#004A58] px-6 py-3 text-lg">
              <BookOpen className="h-5 w-5 mr-2" />
              Cultural Heritage
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold text-[#004A58] mb-6">
              Food Stories &
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent block">
                Ancient Culture
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Dive deep into the rich history and cultural significance that shaped Egyptian cuisine
            </p>
          </motion.div>
          
          {/* Asymmetrical Magazine Layout */}
          <div className="max-w-7xl mx-auto">
            {/* Featured Story - Large */}
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Link to={`/traditional-food/stories/${foodStories[0].id}`} className="group">
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 border-0">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="relative overflow-hidden">
                      <img 
                        src={foodStories[0].image} 
                        alt={foodStories[0].title}
                        className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-orange-500 text-white">
                          {foodStories[0].category}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <h3 className="text-3xl md:text-4xl font-bold text-[#004A58] mb-4 group-hover:text-orange-600 transition-colors">
                        {foodStories[0].title}
                      </h3>
                      <p className="text-lg text-gray-600 leading-relaxed mb-6">
                        {foodStories[0].excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gray-500">
                          <Clock className="h-5 w-5" />
                          <span className="font-medium">{foodStories[0].readTime}</span>
                        </div>
                        <ArrowRight className="h-6 w-6 text-orange-600 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
            
            {/* Secondary Stories - Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {foodStories.slice(1).map((story, index) => (
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Link to={`/traditional-food/stories/${story.id}`} className="group">
                    <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 overflow-hidden">
                      <div className="relative overflow-hidden">
                        <img 
                          src={story.image} 
                          alt={story.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-white/90 text-gray-800">
                            {story.category}
                          </Badge>
                        </div>
                      </div>
                      
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-[#004A58] mb-3 group-hover:text-orange-600 transition-colors">
                          {story.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-4">
                          {story.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-500">
                            <Clock className="h-4 w-4" />
                            <span className="text-sm font-medium">{story.readTime}</span>
                          </div>
                          <ArrowRight className="h-4 w-4 text-orange-600 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
          
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button asChild size="lg" className="bg-gradient-to-r from-[#004A58] to-[#006B7A] hover:from-[#003A46] hover:to-[#005A66] text-white px-8 py-4 text-lg group">
              <Link to="/traditional-food/stories">
                <BookOpen className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
                Read All Stories
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Prominent Dual Banner CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#004A58] via-[#006B7A] to-[#004A58] text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-60 h-60 bg-orange-400/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-yellow-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        
        <div className="container mx-auto relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to Taste
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent block">
                Ancient Egypt?
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Experience authentic flavors that have delighted taste buds for thousands of years
            </p>
          </motion.div>
          
          {/* Dual Action Blocks */}
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Find Restaurants Block */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <Card className="bg-gradient-to-br from-orange-500 to-red-500 border-0 text-white overflow-hidden group cursor-pointer">
                <CardContent className="p-8 md:p-12 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Utensils className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Find Restaurants</h3>
                  <p className="text-white/90 mb-6 leading-relaxed">
                    Discover authentic Egyptian restaurants near you with our interactive map and verified reviews
                  </p>
                  <Button asChild size="lg" className="bg-white text-orange-600 hover:bg-gray-100 w-full group">
                    <Link to="/map?category=food">
                      <MapPin className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                      Explore Food Map
                      <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
            
            {/* Learn to Cook Block */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <Card className="bg-gradient-to-br from-yellow-500 to-orange-500 border-0 text-white overflow-hidden group cursor-pointer">
                <CardContent className="p-8 md:p-12 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <ChefHat className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Learn to Cook</h3>
                  <p className="text-white/90 mb-6 leading-relaxed">
                    Master traditional recipes with step-by-step guides and video tutorials from Egyptian chefs
                  </p>
                  <Button asChild size="lg" className="bg-white text-orange-600 hover:bg-gray-100 w-full group">
                    <Link to="/recipes">
                      <BookOpen className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                      Browse Recipes
                      <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
          
          {/* Additional Stats */}
          <motion.div
            className="flex justify-center gap-8 mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-full">
              <div className="text-2xl font-bold text-orange-400">100+</div>
              <div className="text-sm text-white/80">Traditional Recipes</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-full">
              <div className="text-2xl font-bold text-yellow-400">500+</div>
              <div className="text-sm text-white/80">Verified Restaurants</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-full">
              <div className="text-2xl font-bold text-orange-400">5000+</div>
              <div className="text-sm text-white/80">Years of History</div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}