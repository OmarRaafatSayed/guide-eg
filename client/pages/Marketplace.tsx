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
  Percent
} from "lucide-react";

const categories = [
  { id: "pottery", name: "Pottery", location: "Fustat Pottery Village", count: 45, color: "from-amber-500 to-red-500" },
  { id: "jewelry", name: "Jewelry", location: "Khan El Khalili", count: 89, color: "from-yellow-500 to-orange-500" },
  { id: "carpets", name: "Carpets & Rugs", location: "Harraniya Village", count: 67, color: "from-purple-500 to-pink-500" },
  { id: "metalwork", name: "Metalwork", location: "Islamic Cairo", count: 34, color: "from-gray-500 to-slate-600" },
  { id: "textiles", name: "Textiles", location: "Akhmim & Assiut", count: 56, color: "from-blue-500 to-cyan-500" },
  { id: "spices", name: "Spices & Herbs", location: "Spice Bazaar", count: 78, color: "from-green-500 to-emerald-500" }
];

const featuredProducts = [
  {
    id: 1,
    name: "Handwoven Aswan Carpet",
    price: 1200,
    originalPrice: 1500,
    image: "/placeholder.svg",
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
    image: "/placeholder.svg",
    rating: 4.8,
    reviews: 89,
    seller: "Khan El Khalili Jewelry",
    location: "Cairo",
    badge: "New",
    discount: 23
  },
  {
    id: 3,
    name: "Authentic Egyptian Spice Set",
    price: 180,
    originalPrice: 220,
    image: "/placeholder.svg",
    rating: 4.7,
    reviews: 234,
    seller: "Spice House",
    location: "Alexandria",
    badge: "Limited Offer",
    discount: 18
  }
];

const topSellers = [
  { id: 1, name: "Fustat Workshop", avatar: "/placeholder.svg", products: 45, rating: 4.9, sales: "2.5k" },
  { id: 2, name: "Sinai Crafts", avatar: "/placeholder.svg", products: 32, rating: 4.8, sales: "1.8k" },
  { id: 3, name: "Upper Egypt Heritage", avatar: "/placeholder.svg", products: 28, rating: 4.7, sales: "1.2k" }
];

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-orange-600 via-red-600 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-60 h-60 bg-yellow-400/20 rounded-full blur-2xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-pink-400/15 rounded-full blur-xl animate-pulse delay-500" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-yellow-200 to-orange-200 bg-clip-text text-transparent">
              Egyptian Marketplace
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Discover authentic Egyptian treasures - from traditional handicrafts to modern artisan products
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search for products, artisans, or categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-4 py-4 text-lg bg-white/95 backdrop-blur-sm border-0 rounded-2xl shadow-xl"
                />
                <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-xl">
                  Search
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex justify-center gap-6 text-sm md:text-base">
              <div className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" />
                <span>900+ Products</span>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>150+ Artisans</span>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm flex items-center gap-2">
                <Award className="h-4 w-4" />
                <span>100% Authentic</span>
              </div>
            </div>
          </motion.div>
        </div>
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

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Browse by Category
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover authentic Egyptian products from traditional craft villages
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Link to={`/food-regions`}>
                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 overflow-hidden">
                    <div className={`h-32 bg-gradient-to-br ${category.color} relative`}>
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                      <Badge className="absolute top-2 right-2 bg-white/90 text-gray-800">
                        {category.count}
                      </Badge>
                    </div>
                    <CardContent className="p-4 text-center">
                      <h3 className="font-semibold text-gray-800 mb-1">{category.name}</h3>
                      <p className="text-xs text-gray-500">{category.location}</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Featured Products
              </h2>
              <p className="text-gray-600">Carefully selected premium items</p>
            </div>
            <Button asChild variant="outline" className="hidden md:flex">
              <Link to="/food-regions">
                View All
                <ArrowRight className="h-4 w-4 mr-2" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
              >
                <Card className="group hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-red-500 text-white">
                        -{product.discount}%
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-orange-500 text-white">
                        {product.badge}
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg text-gray-800 mb-1 line-clamp-2">
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="h-3 w-3" />
                          <span>{product.seller}</span>
                          <span>•</span>
                          <span>{product.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{product.rating}</span>
                      </div>
                      <span className="text-gray-400">({product.reviews})</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-orange-600">
                          {product.price} EGP
                        </span>
                        <span className="text-gray-400 line-through">
                          {product.originalPrice} EGP
                        </span>
                      </div>
                      <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                        <ShoppingCart className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Sellers */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Top Sellers
            </h2>
            <p className="text-gray-600 text-lg">Featured artisans offering the finest quality products</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {topSellers.map((seller, index) => (
              <motion.div
                key={seller.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="text-center hover:shadow-xl transition-all duration-300 border-0">
                  <CardContent className="p-8">
                    <div className="relative mb-6">
                      <img 
                        src={seller.avatar} 
                        alt={seller.name}
                        className="w-20 h-20 rounded-full mx-auto border-4 border-orange-200"
                      />
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-orange-500 text-white">
                          #{index + 1}
                        </Badge>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{seller.name}</h3>
                    
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div>
                        <div className="text-2xl font-bold text-orange-600">{seller.products}</div>
                        <div className="text-sm text-gray-600">Products</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-orange-600">{seller.rating}</div>
                        <div className="text-sm text-gray-600">Rating</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-orange-600">{seller.sales}</div>
                        <div className="text-sm text-gray-600">Sales</div>
                      </div>
                    </div>
                    
                    <Button asChild className="w-full bg-orange-600 hover:bg-orange-700">
                      <Link to={`/food-regions`}>
                        Visit Store
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Are you a talented artisan?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join our platform and start selling your products to thousands of customers interested in Egyptian heritage
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                <Link to="/food-regions">
                  <Zap className="h-5 w-5 mr-2" />
                  Start Selling Now
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
                <Link to="/food-regions">
                  Learn More
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}