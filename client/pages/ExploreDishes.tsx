import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Clock, 
  Users, 
  ChefHat, 
  MapPin, 
  Star,
  Heart,
  Filter
} from "lucide-react";

const dishes = [
  {
    id: 1,
    name: "كشري",
    nameEn: "Koshari",
    image: "/placeholder.svg",
    region: "القاهرة",
    difficulty: "متوسط",
    cookTime: "45 دقيقة",
    serves: "4-6 أشخاص",
    rating: 4.8,
    category: "وجبة رئيسية",
    ingredients: ["أرز", "عدس", "مكرونة", "حمص", "بصل مقلي"],
    description: "الطبق الشعبي الأول في مصر، مزيج رائع من النكهات والقوام",
    isVegetarian: true,
    spiceLevel: 2
  },
  {
    id: 2,
    name: "ملوخية",
    nameEn: "Molokhia",
    image: "/placeholder.svg",
    region: "الدلتا",
    difficulty: "سهل",
    cookTime: "30 دقيقة",
    serves: "4 أشخاص",
    rating: 4.6,
    category: "شوربة",
    ingredients: ["ملوخية", "شوربة فراخ", "ثوم", "كزبرة"],
    description: "الشوربة الخضراء المحبوبة في كل بيت مصري",
    isVegetarian: false,
    spiceLevel: 1
  },
  {
    id: 3,
    name: "فتة",
    nameEn: "Fatteh",
    image: "/placeholder.svg",
    region: "الصعيد",
    difficulty: "متوسط",
    cookTime: "60 دقيقة",
    serves: "6 أشخاص",
    rating: 4.7,
    category: "وجبة رئيسية",
    ingredients: ["لحمة", "أرز", "خبز", "طحينة", "خل"],
    description: "طبق احتفالي تقليدي يقدم في المناسبات الخاصة",
    isVegetarian: false,
    spiceLevel: 2
  },
  {
    id: 4,
    name: "بامية",
    nameEn: "Bamia",
    image: "/placeholder.svg",
    region: "الإسكندرية",
    difficulty: "سهل",
    cookTime: "40 دقيقة",
    serves: "4 أشخاص",
    rating: 4.4,
    category: "وجبة رئيسية",
    ingredients: ["بامية", "لحمة", "طماطم", "بصل", "ثوم"],
    description: "طبق صيفي منعش بنكهة البحر المتوسط",
    isVegetarian: false,
    spiceLevel: 2
  },
  {
    id: 5,
    name: "رقاق باللحمة",
    nameEn: "Roqaq with Meat",
    image: "/placeholder.svg",
    region: "الصعيد",
    difficulty: "صعب",
    cookTime: "90 دقيقة",
    serves: "8 أشخاص",
    rating: 4.9,
    category: "وجبة رئيسية",
    ingredients: ["عجين رقاق", "لحمة ضاني", "بصل", "طماطم"],
    description: "طبق تراثي من الصعيد يتطلب مهارة في التحضير",
    isVegetarian: false,
    spiceLevel: 3
  },
  {
    id: 6,
    name: "أم علي",
    nameEn: "Om Ali",
    image: "/placeholder.svg",
    region: "القاهرة",
    difficulty: "سهل",
    cookTime: "20 دقيقة",
    serves: "4 أشخاص",
    rating: 4.8,
    category: "حلويات",
    ingredients: ["عجين جلاش", "لبن", "مكسرات", "جوز هند"],
    description: "الحلوى المصرية الأشهر، دافئة ولذيذة",
    isVegetarian: true,
    spiceLevel: 0
  }
];

const categories = ["الكل", "وجبة رئيسية", "شوربة", "حلويات", "مقبلات"];
const regions = ["الكل", "القاهرة", "الإسكندرية", "الدلتا", "الصعيد"];
const difficulties = ["الكل", "سهل", "متوسط", "صعب"];

export default function ExploreDishes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [selectedRegion, setSelectedRegion] = useState("الكل");
  const [selectedDifficulty, setSelectedDifficulty] = useState("الكل");
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredDishes = dishes.filter(dish => {
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dish.nameEn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "الكل" || dish.category === selectedCategory;
    const matchesRegion = selectedRegion === "الكل" || dish.region === selectedRegion;
    const matchesDifficulty = selectedDifficulty === "الكل" || dish.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesRegion && matchesDifficulty;
  });

  const toggleFavorite = (dishId: number) => {
    setFavorites(prev => 
      prev.includes(dishId) 
        ? prev.filter(id => id !== dishId)
        : [...prev, dishId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-orange-600 via-red-600 to-yellow-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              استكشف الأطباق المصرية
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              رحلة عبر النكهات الأصيلة والوصفات التراثية من كل محافظات مصر
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="ابحث عن طبقك المفضل..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-4 text-lg bg-white/90 border-0 rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Filter className="h-5 w-5 text-orange-600" />
              <span className="font-semibold text-gray-800 text-lg">تصفية الأطباق</span>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {/* Category Filter */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700 text-sm">الفئة</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map(category => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full transition-all ${
                        selectedCategory === category 
                          ? "bg-orange-600 hover:bg-orange-700" 
                          : "hover:border-orange-600 hover:text-orange-600"
                      }`}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
              
              {/* Region Filter */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700 text-sm">المنطقة</h3>
                <div className="flex flex-wrap gap-2">
                  {regions.map(region => (
                    <Button
                      key={region}
                      variant={selectedRegion === region ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedRegion(region)}
                      className={`rounded-full transition-all ${
                        selectedRegion === region 
                          ? "bg-orange-600 hover:bg-orange-700" 
                          : "hover:border-orange-600 hover:text-orange-600"
                      }`}
                    >
                      {region}
                    </Button>
                  ))}
                </div>
              </div>
              
              {/* Difficulty Filter */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700 text-sm">مستوى الصعوبة</h3>
                <div className="flex flex-wrap gap-2">
                  {difficulties.map(difficulty => (
                    <Button
                      key={difficulty}
                      variant={selectedDifficulty === difficulty ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedDifficulty(difficulty)}
                      className={`rounded-full transition-all ${
                        selectedDifficulty === difficulty 
                          ? "bg-orange-600 hover:bg-orange-700" 
                          : "hover:border-orange-600 hover:text-orange-600"
                      }`}
                    >
                      {difficulty}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dishes Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDishes.map((dish, index) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group overflow-hidden">
                  <div className="relative">
                    <img 
                      src={dish.image} 
                      alt={dish.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button
                      onClick={() => toggleFavorite(dish.id)}
                      className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                    >
                      <Heart 
                        className={`h-5 w-5 ${
                          favorites.includes(dish.id) 
                            ? 'text-red-500 fill-current' 
                            : 'text-gray-600'
                        }`} 
                      />
                    </button>
                    <div className="absolute bottom-4 left-4">
                      <Badge className="bg-orange-500 text-white">
                        {dish.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl font-bold text-gray-800">
                          {dish.name}
                        </CardTitle>
                        <p className="text-sm text-gray-500">{dish.nameEn}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">{dish.rating}</span>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {dish.description}
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{dish.region}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{dish.cookTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{dish.serves}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <ChefHat className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">صعوبة: {dish.difficulty}</span>
                        {dish.isVegetarian && (
                          <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                            نباتي
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-3">
                        {dish.ingredients.slice(0, 3).map((ingredient, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {ingredient}
                          </Badge>
                        ))}
                        {dish.ingredients.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{dish.ingredients.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-6">
                      <Button asChild className="flex-1 bg-orange-600 hover:bg-orange-700">
                        <Link to={`/recipe/${dish.id}`}>
                          عرض الوصفة
                        </Link>
                      </Button>
                      <Button asChild variant="outline" className="flex-1">
                        <Link to={`/dish-story/${dish.id}`}>
                          اقرأ القصة
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          {filteredDishes.length === 0 && (
            <div className="text-center py-12">
              <ChefHat className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                لم نجد أطباق تطابق البحث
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