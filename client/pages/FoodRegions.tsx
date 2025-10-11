import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  MapPin, 
  Star, 
  Clock, 
  Phone, 
  ArrowLeft,
  Search,
  Filter,
  Utensils,
  DollarSign,
  Navigation
} from "lucide-react";

const restaurantsByRegion = {
  cairo: [
    {
      id: 1,
      name: "أبو طارق",
      nameEn: "Abu Tarek",
      specialty: "كشري",
      image: "/placeholder.svg",
      rating: 4.8,
      reviews: 1250,
      priceRange: "$",
      address: "شارع شامبليون، وسط البلد",
      phone: "02-25749387",
      openHours: "10:00 ص - 2:00 ص",
      description: "أشهر مطعم كشري في مصر، يقدم الكشري الأصلي منذ 1950",
      specialties: ["كشري عادي", "كشري بالفراخ", "كشري بالسجق"],
      features: ["توصيل", "تيك أواي", "دفع كاش"]
    },
    {
      id: 2,
      name: "فلفلة",
      nameEn: "Felfelah",
      specialty: "مأكولات شعبية",
      image: "/placeholder.svg",
      rating: 4.6,
      reviews: 890,
      priceRange: "$$",
      address: "شارع حسن الأكبر، النزهة الجديدة",
      phone: "02-26221200",
      openHours: "12:00 ص - 1:00 ص",
      description: "مطعم عائلي يقدم أشهى المأكولات المصرية التقليدية",
      specialties: ["ملوخية", "محشي", "رقاق باللحمة"],
      features: ["عائلي", "مكيف", "مواقف سيارات"]
    },
    {
      id: 3,
      name: "زوبا",
      nameEn: "Zooba",
      specialty: "ستريت فود عصري",
      image: "/placeholder.svg",
      rating: 4.7,
      reviews: 650,
      priceRange: "$$",
      address: "سيتي ستارز، مدينة نصر",
      phone: "02-24802020",
      openHours: "11:00 ص - 12:00 ص",
      description: "مفهوم عصري للطعام المصري الشعبي بلمسة حديثة",
      specialties: ["فول وطعمية", "كشري", "فتة"],
      features: ["عصري", "واي فاي", "بطاقات ائتمان"]
    }
  ],
  alexandria: [
    {
      id: 4,
      name: "محمد أحمد",
      nameEn: "Mohamed Ahmed",
      specialty: "فول وطعمية",
      image: "/placeholder.svg",
      rating: 4.9,
      reviews: 2100,
      priceRange: "$",
      address: "شارع صفية زغلول، المنشية",
      phone: "03-4876543",
      openHours: "6:00 ص - 12:00 ص",
      description: "أقدم وأشهر محل فول وطعمية في الإسكندرية منذ 1914",
      specialties: ["فول مدمس", "طعمية", "سلطة طحينة"],
      features: ["تاريخي", "شعبي", "إفطار"]
    },
    {
      id: 5,
      name: "سمكمك",
      nameEn: "Samkmak",
      specialty: "مأكولات بحرية",
      image: "/placeholder.svg",
      rating: 4.5,
      reviews: 780,
      priceRange: "$$$",
      address: "كورنيش الإسكندرية، ستانلي",
      phone: "03-5467890",
      openHours: "1:00 ص - 1:00 ص",
      description: "مطعم مأكولات بحرية بإطلالة رائعة على البحر المتوسط",
      specialties: ["سمك مشوي", "جمبري", "كاليماري"],
      features: ["إطلالة بحرية", "مأكولات بحرية", "رومانسي"]
    }
  ]
};

const regions = [
  { id: "cairo", name: "القاهرة", nameEn: "Cairo", count: 45, image: "/placeholder.svg" },
  { id: "alexandria", name: "الإسكندرية", nameEn: "Alexandria", count: 32, image: "/placeholder.svg" },
  { id: "upper-egypt", name: "الصعيد", nameEn: "Upper Egypt", count: 28, image: "/placeholder.svg" },
  { id: "sinai", name: "سيناء", nameEn: "Sinai", count: 15, image: "/placeholder.svg" },
  { id: "delta", name: "الدلتا", nameEn: "Delta", count: 38, image: "/placeholder.svg" },
  { id: "red-sea", name: "البحر الأحمر", nameEn: "Red Sea", count: 12, image: "/placeholder.svg" }
];

export default function FoodRegions() {
  const { region } = useParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");

  // If no region specified, show all regions
  if (!region) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl" />
            <div className="absolute bottom-20 right-20 w-48 h-48 bg-yellow-400/20 rounded-full blur-2xl" />
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
                🍽️ استكشف المناطق
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
                رحلة عبر نكهات مصر الأصيلة - كل منطقة لها طعمها وحكايتها
              </p>
              <div className="flex justify-center gap-4 text-lg">
                <span className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  🏛️ تراث عريق
                </span>
                <span className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  🌶️ نكهات متنوعة
                </span>
                <span className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  👨‍🍳 طهاة محترفون
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="text-3xl font-bold text-orange-600">170+</div>
                <div className="text-gray-600">مطعم مميز</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="text-3xl font-bold text-orange-600">6</div>
                <div className="text-gray-600">مناطق رئيسية</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="text-3xl font-bold text-orange-600">50+</div>
                <div className="text-gray-600">تخصص مختلف</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <div className="text-3xl font-bold text-orange-600">4.8⭐</div>
                <div className="text-gray-600">متوسط التقييم</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Regions Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                اختر منطقتك المفضلة
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                من شوارع القاهرة العريقة إلى شواطئ الإسكندرية الساحرة
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regions.map((region, index) => (
                <motion.div
                  key={region.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Link to={`/food-regions/${region.id}`}>
                    <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden border-0 bg-white/80 backdrop-blur-sm">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-red-500/20 z-10" />
                        <img 
                          src={region.image} 
                          alt={region.name}
                          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-20" />
                        <div className="absolute bottom-6 left-6 text-white z-30">
                          <h3 className="text-2xl md:text-3xl font-bold mb-1 drop-shadow-lg">{region.name}</h3>
                          <p className="text-white/90 text-lg">{region.nameEn}</p>
                        </div>
                        <div className="absolute top-6 right-6 z-30">
                          <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 text-sm font-semibold shadow-lg">
                            {region.count} مطعم
                          </Badge>
                        </div>
                        <div className="absolute top-6 left-6 z-30">
                          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                            <Utensils className="h-6 w-6 text-white" />
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2 text-gray-600">
                            <MapPin className="h-4 w-4" />
                            <span className="text-sm">منطقة مميزة</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium">4.8</span>
                          </div>
                        </div>
                        <Button className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                          <Utensils className="h-4 w-4 mr-2" />
                          استكشف المطاعم
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Show restaurants for specific region
  const currentRegion = regions.find(r => r.id === region);
  const restaurants = restaurantsByRegion[region as keyof typeof restaurantsByRegion] || [];

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         restaurant.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = priceFilter === "all" || restaurant.priceRange === priceFilter;
    return matchesSearch && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      {/* Header */}
      <section className="py-12 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="container mx-auto px-4">
          <Link to="/food-regions">
            <Button variant="ghost" className="mb-6 text-white hover:bg-white/20">
              <ArrowLeft className="h-4 w-4 mr-2" />
              العودة للمناطق
            </Button>
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <h1 className="text-4xl font-bold">{currentRegion?.name}</h1>
            <Badge className="bg-white/20 text-white">
              {restaurants.length} مطعم
            </Badge>
          </div>
          
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="ابحث عن مطعم أو تخصص..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/90"
              />
            </div>
            <div className="flex gap-2">
              {["all", "$", "$$", "$$$"].map(price => (
                <Button
                  key={price}
                  variant={priceFilter === price ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => setPriceFilter(price)}
                  className="bg-white/90 text-gray-800"
                >
                  {price === "all" ? "الكل" : price}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Restaurants Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRestaurants.map((restaurant, index) => (
              <motion.div
                key={restaurant.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group">
                  <div className="relative">
                    <img 
                      src={restaurant.image} 
                      alt={restaurant.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-orange-500 text-white">
                        {restaurant.specialty}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">{restaurant.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl">{restaurant.name}</CardTitle>
                        <p className="text-gray-600">{restaurant.nameEn}</p>
                      </div>
                      <div className="text-orange-600 font-bold">
                        {restaurant.priceRange}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-gray-700 mb-4 line-clamp-2">
                      {restaurant.description}
                    </p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{restaurant.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{restaurant.openHours}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="h-4 w-4" />
                        <span>{restaurant.phone}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {restaurant.features.slice(0, 3).map((feature, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button asChild className="flex-1 bg-orange-600 hover:bg-orange-700">
                        <Link to={`/restaurant/${restaurant.id}`}>
                          عرض التفاصيل
                        </Link>
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(`https://maps.google.com/maps?q=${encodeURIComponent(restaurant.address)}`, '_blank')}
                        title="الاتجاهات"
                      >
                        <Navigation className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(`tel:${restaurant.phone}`, '_self')}
                        title="اتصال"
                      >
                        <Phone className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          {filteredRestaurants.length === 0 && (
            <div className="text-center py-12">
              <Utensils className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                لم نجد مطاعم تطابق البحث
              </h3>
              <p className="text-gray-500">
                جرب تغيير معايير البحث أو التصفية
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}