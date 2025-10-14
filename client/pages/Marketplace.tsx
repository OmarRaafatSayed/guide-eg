import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  ShoppingBag, 
  Star, 
  Heart,
  Search,
  Filter,
  TrendingUp,
  Gift,
  Truck,
  Shield,
  Clock,
  MapPin,
  Users,
  Award,
  Zap,
  ArrowRight,
  Eye,
  ShoppingCart,
  Percent,
  BookOpen
} from "lucide-react";

const categories = [
  { id: "pottery", name: "Pottery", location: "Fustat Pottery Village", count: 45, color: "from-amber-500 to-red-500", image: "/Images/HANDMADE/SECTION2/Pottery.jpg" },
  { id: "jewelry", name: "Jewelry", location: "Khan El Khalili", count: 89, color: "from-yellow-500 to-orange-500", image: "/Images/HANDMADE/SECTION2/Jewelry.jpg" },
  { id: "carpets", name: "Carpets & Rugs", location: "Harraniya Village", count: 67, color: "from-purple-500 to-pink-500", image: "/Images/HANDMADE/SECTION2/Carpets & Rugs.jpg" },
  { id: "metalwork", name: "Metalwork", location: "Islamic Cairo", count: 34, color: "from-gray-500 to-slate-600", image: "/Images/HANDMADE/SECTION2/Metalwork.jpg" }
];

const featuredProducts = [
  {
    id: 1,
    name: "Handwoven Aswan Carpet",
    price: 1200,
    originalPrice: 1500,
    image: "/Images/HANDMADE/SECTION3/Handwoven Aswan Carpet.jpg",
    rating: 4.9,
    reviews: 156,
    seller: "Nubian Workshop",
    location: "Aswan",
    badge: "Best Seller",
    discount: 20
  },
  {
    id: 2,
    name: "Silver Necklace with Gemstones",
    price: 850,
    originalPrice: 1100,
    image: "/Images/HANDMADE/SECTION3/Silver Necklace with Gemstones.jpg",
    rating: 4.8,
    reviews: 89,
    seller: "Khan El Khalili Jewelry",
    location: "Cairo",
    badge: "New",
    discount: 23
  },
  {
    id: 3,
    name: "Handcrafted Copper Tray",
    price: 180,
    originalPrice: 220,
    image: "/Images/HANDMADE/SECTION3/Handcrafted Copper Tray.jpg",
    rating: 4.7,
    reviews: 234,
    seller: "Cairo Metalworks",
    location: "Islamic Cairo",
    badge: "Limited Offer",
    discount: 18
  }
];

const topSellers = [
  { id: 1, name: "Fustat Workshop", avatar: "/Images/HANDMADE/SECTION4/Fustat Workshop.jpg", products: 45, rating: 4.9, sales: "2.5k" },
  { id: 2, name: "Sinai Crafts", avatar: "/Images/HANDMADE/SECTION4/Sinai Crafts.jpg", products: 32, rating: 4.8, sales: "1.8k" },
  { id: 3, name: "Upper Egypt Heritage", avatar: "/Images/HANDMADE/SECTION4/Upper Egypt Heritage.jpg", products: 28, rating: 4.7, sales: "1.2k" }
];

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      {/* Visual Search Hub Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/Images/HANDMADE/SECTION1/HERO.jpg" 
            alt="Egyptian Artisan Workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/80 via-red-600/70 to-purple-700/80" />
        </div>
        
        {/* Floating Craft Elements */}
        <motion.div
          className="absolute top-20 left-10 text-yellow-400"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Award className="h-12 w-12" />
        </motion.div>
        
        <motion.div
          className="absolute top-32 right-20 text-orange-400"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <ShoppingBag className="h-10 w-10" />
        </motion.div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Badge className="mb-6 bg-white/20 text-white border-white/30 px-6 py-3 text-lg">
              <Award className="h-5 w-5 mr-2" />
              Authentic Egyptian Craftsmanship
            </Badge>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-white via-yellow-200 to-orange-200 bg-clip-text text-transparent">
                Handmade
              </span>
              <span className="text-white block">&</span>
              <span className="bg-gradient-to-r from-orange-300 to-yellow-300 bg-clip-text text-transparent">
                Souvenirs
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-4xl mx-auto leading-relaxed">
              Discover authentic Egyptian treasures crafted by master artisans. 
              From ancient techniques to modern interpretations of timeless beauty.
            </p>
            
            {/* Integrated Search Bar */}
            <div className="max-w-3xl mx-auto mb-10">
              <div className="relative">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
                <Input
                  placeholder="Search for products, artisans, or categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-16 pr-32 py-6 text-xl bg-white/95 backdrop-blur-sm border-0 rounded-3xl shadow-2xl focus:ring-4 focus:ring-white/30"
                />
                <Button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-2xl px-8 py-3 text-lg">
                  Search
                </Button>
              </div>
            </div>
          </motion.div>
          
          {/* Trust Banner with Light Blue Styling */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 text-sm md:text-base"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="bg-[#006B7A]/20 backdrop-blur-sm px-6 py-3 rounded-full border border-[#006B7A]/30 flex items-center gap-3">
              <ShoppingBag className="h-5 w-5 text-[#006B7A]" />
              <span className="text-white font-semibold">900+ Products</span>
            </div>
            <div className="bg-[#006B7A]/20 backdrop-blur-sm px-6 py-3 rounded-full border border-[#006B7A]/30 flex items-center gap-3">
              <Users className="h-5 w-5 text-[#006B7A]" />
              <span className="text-white font-semibold">150+ Artisans</span>
            </div>
            <div className="bg-[#006B7A]/20 backdrop-blur-sm px-6 py-3 rounded-full border border-[#006B7A]/30 flex items-center gap-3">
              <Award className="h-5 w-5 text-[#006B7A]" />
              <span className="text-white font-semibold">100% Authentic</span>
            </div>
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

      {/* Features Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Free Delivery", desc: "Orders above 500 EGP", color: "text-blue-600" },
              { icon: Shield, title: "Quality Guarantee", desc: "100% Authentic Products", color: "text-green-600" },
              { icon: Clock, title: "24/7 Support", desc: "Always here to help", color: "text-purple-600" },
              { icon: Gift, title: "Exclusive Offers", desc: "Daily special discounts", color: "text-orange-600" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-4"
              >
                <div className={`w-16 h-16 mx-auto mb-3 ${feature.color} bg-gray-50 rounded-2xl flex items-center justify-center`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsman Workshop Carousel Section */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-6 bg-[#004A58]/10 text-[#004A58] px-6 py-3 text-lg">
              <Users className="h-5 w-5 mr-2" />
              Master Craftsmen
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold text-[#004A58] mb-6">
              Browse by
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent block">
                Craft Category
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover authentic Egyptian products from traditional craft villages where artisans have perfected their skills for generations
            </p>
          </motion.div>

          {/* Infinite Auto-Scroll Carousel */}
          <div className="overflow-hidden pb-4">
            <motion.div 
              className="flex gap-6 min-w-max"
              animate={{ x: ["-100%", "0%"] }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {[...categories, ...categories].map((category, index) => (
                <motion.div
                  key={`${category.id}-${index}`}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="flex-shrink-0 w-80"
                >
                  <Link to={`/marketplace/categories/${category.id}`}>
                    <Card className="group hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden bg-white">
                      <div className="relative h-48 overflow-hidden">
                        {/* Craftsperson Working Background */}
                        <img 
                          src={category.image} 
                          alt={category.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                        
                        {/* Workshop Scene Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center text-white">
                            <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                            <p className="text-white/80 text-lg">{category.location}</p>
                          </div>
                        </div>
                        
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-white/90 text-gray-800 font-semibold">
                            {category.count} items
                          </Badge>
                        </div>
                        
                        {/* Hover Effect */}
                        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="flex items-center justify-between text-white">
                            <span className="text-sm font-medium">Explore Collection</span>
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                      
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-bold text-[#004A58] group-hover:text-orange-600 transition-colors">
                              {category.name}
                            </h4>
                            <p className="text-sm text-gray-600">{category.location}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-orange-600">{category.count}</div>
                            <div className="text-xs text-gray-500">Products</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          {/* View All Categories Button */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Button asChild size="lg" className="bg-gradient-to-r from-[#004A58] to-[#006B7A] hover:from-[#003A46] hover:to-[#005A66] text-white px-8 py-4 text-lg group">
              <Link to="/marketplace/categories">
                <Filter className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                View All Categories
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Product Showcase Grid Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-[#004A58]/10 text-[#004A58] px-4 py-2">
                <Award className="h-4 w-4 mr-2" />
                Premium Selection
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-[#004A58] mb-3">
                Featured Products
              </h2>
              <p className="text-xl text-gray-600">Carefully selected premium items from master artisans</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="hidden md:block"
            >
              <Button asChild size="lg" variant="outline" className="border-[#004A58] text-[#004A58] hover:bg-[#004A58] hover:text-white px-6 py-3 group">
                <Link to="/marketplace/products">
                  View All Products
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden bg-white">
                  <div className="relative overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-red-500 text-white font-bold">
                        -{product.discount}%
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-orange-500 text-white font-bold">
                        {product.badge}
                      </Badge>
                    </div>
                    
                    {/* Wishlist Button */}
                    <Button
                      size="sm"
                      variant="secondary"
                      className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/90 hover:bg-white"
                    >
                      <Heart className="h-4 w-4 text-red-500" />
                    </Button>
                    
                    {/* Quick View on Hover */}
                    <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white text-gray-800">
                        <Eye className="h-4 w-4 mr-1" />
                        Quick View
                      </Button>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="font-bold text-xl text-[#004A58] mb-2 group-hover:text-orange-600 transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                        <MapPin className="h-4 w-4" />
                        <span className="font-medium">{product.seller}</span>
                        <span>•</span>
                        <span>{product.location}</span>
                      </div>
                    </div>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 text-yellow-500 fill-current" />
                        <span className="font-bold text-lg">{product.rating}</span>
                      </div>
                      <span className="text-gray-500">({product.reviews} reviews)</span>
                    </div>
                    
                    {/* Price and Add to Cart */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-orange-600">
                          {product.price} EGP
                        </span>
                        <span className="text-lg text-gray-400 line-through">
                          {product.originalPrice} EGP
                        </span>
                      </div>
                      <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-4 py-2 group">
                        <ShoppingCart className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          {/* Mobile View All Button */}
          <motion.div
            className="text-center mt-12 md:hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Button asChild size="lg" className="bg-gradient-to-r from-[#004A58] to-[#006B7A] text-white px-8 py-3">
              <Link to="/marketplace/products">
                View All Products
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Meet the Creator Circle Avatars Section */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-6 bg-[#004A58]/10 text-[#004A58] px-6 py-3 text-lg">
              <Users className="h-5 w-5 mr-2" />
              Master Artisans
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold text-[#004A58] mb-6">
              Meet the
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent block">
                Top Creators
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Featured artisans who have mastered their craft and offer the finest quality products with authentic Egyptian heritage
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {topSellers.map((seller, index) => (
              <motion.div
                key={seller.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Card className="text-center hover:shadow-2xl transition-all duration-500 border-0 bg-white overflow-hidden">
                  <CardContent className="p-8">
                    {/* Large Circle Avatar */}
                    <div className="relative mb-8">
                      <div className="w-32 h-32 mx-auto relative">
                        <img 
                          src={seller.avatar} 
                          alt={seller.name}
                          className="w-full h-full rounded-full object-cover border-4 border-orange-200 group-hover:border-orange-400 transition-colors duration-300"
                        />
                        <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      
                      {/* Ranking Badge */}
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 text-lg font-bold">
                          #{index + 1}
                        </Badge>
                      </div>
                      
                      {/* Verified Badge */}
                      <div className="absolute -top-2 -right-2">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">✓</span>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-[#004A58] mb-3 group-hover:text-orange-600 transition-colors">
                      {seller.name}
                    </h3>
                    
                    {/* Short Bio */}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {index === 0 && "Master potter specializing in traditional Fustat ceramics with 25+ years of experience."}
                      {index === 1 && "Bedouin artisan creating authentic Sinai textiles using ancestral weaving techniques."}
                      {index === 2 && "Heritage craftsman from Upper Egypt, expert in traditional woodwork and metalwork."}
                    </p>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      <div className="bg-orange-50 rounded-lg p-3">
                        <div className="text-2xl font-bold text-orange-600">{seller.products}</div>
                        <div className="text-sm text-gray-600 font-medium">Products</div>
                      </div>
                      <div className="bg-yellow-50 rounded-lg p-3">
                        <div className="text-2xl font-bold text-yellow-600 flex items-center justify-center gap-1">
                          <Star className="h-5 w-5 fill-current" />
                          {seller.rating}
                        </div>
                        <div className="text-sm text-gray-600 font-medium">Rating</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3">
                        <div className="text-2xl font-bold text-green-600">{seller.sales}</div>
                        <div className="text-sm text-gray-600 font-medium">Sales</div>
                      </div>
                    </div>
                    
                    {/* Visit Store Button */}
                    <Button asChild className="w-full bg-gradient-to-r from-[#004A58] to-[#006B7A] hover:from-[#003A46] hover:to-[#005A66] text-white py-3 group">
                      <Link to={`/marketplace/store/${seller.id}`}>
                        <ShoppingBag className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                        Visit Store
                        <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          {/* View All Sellers */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Button asChild size="lg" variant="outline" className="border-[#004A58] text-[#004A58] hover:bg-[#004A58] hover:text-white px-8 py-3 group">
              <Link to="/marketplace/sellers">
                <Users className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                Meet All Artisans
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Inverted Color Block CTA Section */}
      <section className="py-20 bg-[#004A58] text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-60 h-60 bg-orange-400/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-yellow-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-red-400/15 rounded-full blur-2xl animate-pulse delay-500" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-8 bg-white/20 text-white border-white/30 px-6 py-3 text-lg">
              <Zap className="h-5 w-5 mr-2" />
              Join Our Community
            </Badge>
            
            <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Are you a talented
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent block">
                Egyptian artisan?
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed text-white/90">
              Join our platform and start selling your authentic handmade products to thousands of customers 
              worldwide who appreciate genuine Egyptian heritage and craftsmanship.
            </p>
            
            {/* Benefits Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
              <motion.div
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">Global Reach</h3>
                <p className="text-white/80 text-sm">Connect with customers worldwide</p>
              </motion.div>
              
              <motion.div
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">Secure Platform</h3>
                <p className="text-white/80 text-sm">Safe payments and buyer protection</p>
              </motion.div>
              
              <motion.div
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">Grow Your Business</h3>
                <p className="text-white/80 text-sm">Marketing tools and analytics</p>
              </motion.div>
            </div>
            
            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <Button asChild size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-10 py-4 text-lg group">
                <Link to="/marketplace/sell">
                  <Zap className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
                  Start Selling Now
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-10 py-4 text-lg group">
                <Link to="/marketplace/sell">
                  <BookOpen className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
                  Learn More
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
            
            {/* Success Stats */}
            <motion.div
              className="flex justify-center gap-8 mt-16 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-full">
                <div className="text-2xl font-bold text-orange-400">150+</div>
                <div className="text-sm text-white/80">Active Sellers</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-full">
                <div className="text-2xl font-bold text-yellow-400">$2M+</div>
                <div className="text-sm text-white/80">Total Sales</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-full">
                <div className="text-2xl font-bold text-green-400">4.9★</div>
                <div className="text-sm text-white/80">Seller Rating</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}