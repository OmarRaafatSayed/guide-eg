import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  Phone,
  Navigation,
  Share2,
  Heart,
  DollarSign,
  Users,
  Wifi,
  Car,
  CreditCard,
  Camera,
  MessageCircle
} from "lucide-react";

// Mock restaurant data
const restaurantData = {
  1: {
    id: 1,
    name: "أبو طارق",
    nameEn: "Abu Tarek",
    specialty: "كشري",
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
    rating: 4.8,
    reviews: 1250,
    priceRange: "$",
    address: "شارع شامبليون، وسط البلد، القاهرة",
    phone: "02-25749387",
    openHours: "10:00 ص - 2:00 ص",
    description: "أشهر مطعم كشري في مصر، يقدم الكشري الأصلي منذ 1950. تأسس على يد الحاج أبو طارق وما زال يحافظ على نفس الوصفة الأصلية والطعم المميز الذي جعله وجهة لكل محبي الكشري من جميع أنحاء العالم.",
    features: ["توصيل", "تيك أواي", "دفع كاش", "مكيف", "عائلي"],
    location: {
      lat: 30.0444,
      lng: 31.2357
    },
    menu: [
      {
        category: "الكشري",
        items: [
          { name: "كشري عادي", price: "25 جنيه", description: "الكشري التقليدي بالأرز والعدس والمكرونة" },
          { name: "كشري بالفراخ", price: "35 جنيه", description: "كشري مع قطع الفراخ المشوية" },
          { name: "كشري بالسجق", price: "30 جنيه", description: "كشري مع السجق البلدي" },
          { name: "كشري كبير", price: "40 جنيه", description: "حجم كبير للأشخاص الجائعين" }
        ]
      },
      {
        category: "المشروبات",
        items: [
          { name: "شاي", price: "5 جنيه", description: "شاي أحمر طازج" },
          { name: "عصير قصب", price: "10 جنيه", description: "عصير قصب طبيعي" },
          { name: "مياه", price: "3 جنيه", description: "مياه معدنية" }
        ]
      }
    ],
    reviews: [
      {
        id: 1,
        name: "أحمد محمد",
        rating: 5,
        date: "منذ أسبوع",
        comment: "أفضل كشري في مصر بلا منازع! الطعم أصيل والخدمة ممتازة",
        helpful: 12
      },
      {
        id: 2,
        name: "سارة علي",
        rating: 4,
        date: "منذ أسبوعين",
        comment: "مكان تاريخي وطعم رائع، لكن المكان مزدحم دائماً",
        helpful: 8
      },
      {
        id: 3,
        name: "محمود حسن",
        rating: 5,
        date: "منذ شهر",
        comment: "تجربة لا تُنسى! الكشري هنا له طعم مختلف عن أي مكان آخر",
        helpful: 15
      }
    ],
    workingHours: [
      { day: "السبت", hours: "10:00 ص - 2:00 ص" },
      { day: "الأحد", hours: "10:00 ص - 2:00 ص" },
      { day: "الاثنين", hours: "10:00 ص - 2:00 ص" },
      { day: "الثلاثاء", hours: "10:00 ص - 2:00 ص" },
      { day: "الأربعاء", hours: "10:00 ص - 2:00 ص" },
      { day: "الخميس", hours: "10:00 ص - 2:00 ص" },
      { day: "الجمعة", hours: "12:00 ص - 2:00 ص" }
    ]
  }
};

export default function RestaurantDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("menu");
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const restaurant = restaurantData[id as keyof typeof restaurantData];

  if (!restaurant) {
    return <div>Restaurant not found</div>;
  }

  const tabs = [
    { id: "menu", label: "المنيو", icon: DollarSign },
    { id: "reviews", label: "التقييمات", icon: MessageCircle },
    { id: "info", label: "معلومات", icon: Clock }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      {/* Header */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <Link to="/food-regions/cairo">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              العودة للمطاعم
            </Button>
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Images */}
            <div>
              <div className="relative mb-4">
                <img 
                  src={restaurant.images[selectedImage]} 
                  alt={restaurant.name}
                  className="w-full h-80 object-cover rounded-lg"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button size="sm" variant="secondary" className="bg-white/90">
                    <Camera className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    className="bg-white/90"
                    onClick={() => setIsFavorite(!isFavorite)}
                  >
                    <Heart className={`h-4 w-4 ${isFavorite ? 'text-red-500 fill-current' : ''}`} />
                  </Button>
                </div>
              </div>
              <div className="flex gap-2">
                {restaurant.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-orange-500' : 'border-gray-200'
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
            
            {/* Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {restaurant.name}
                  </h1>
                  <p className="text-xl text-gray-600">{restaurant.nameEn}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <span className="font-bold text-lg">{restaurant.rating}</span>
                    <span className="text-gray-600">({restaurant.reviews.length} تقييم)</span>
                  </div>
                  <div className="text-orange-600 font-bold text-lg">
                    {restaurant.priceRange}
                  </div>
                </div>
              </div>
              
              <Badge className="mb-4 bg-orange-100 text-orange-800">
                {restaurant.specialty}
              </Badge>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                {restaurant.description}
              </p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-gray-500" />
                  <span className="text-gray-700">{restaurant.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-gray-500" />
                  <span className="text-gray-700">{restaurant.openHours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gray-500" />
                  <span className="text-gray-700">{restaurant.phone}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {restaurant.features.map((feature, index) => (
                  <Badge key={index} variant="outline">
                    {feature}
                  </Badge>
                ))}
              </div>
              
              <div className="flex gap-3">
                <Button className="flex-1 bg-orange-600 hover:bg-orange-700">
                  <Navigation className="h-4 w-4 mr-2" />
                  الاتجاهات
                </Button>
                <Button variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  اتصال
                </Button>
                <Button variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  مشاركة
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Tab Navigation */}
          <div className="flex border-b mb-8">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-600 hover:text-orange-600'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "menu" && (
            <div className="space-y-8">
              {restaurant.menu.map((category, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl text-orange-600">
                      {category.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex justify-between items-start p-4 hover:bg-orange-50 rounded-lg transition-colors">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-1">
                              {item.name}
                            </h4>
                            <p className="text-gray-600 text-sm">
                              {item.description}
                            </p>
                          </div>
                          <div className="text-orange-600 font-bold text-lg ml-4">
                            {item.price}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-6">
              {restaurant.reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-gray-500 text-sm">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-3">{review.comment}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span>مفيد ({review.helpful})</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "info" && (
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>ساعات العمل</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {restaurant.workingHours.map((day, index) => (
                      <div key={index} className="flex justify-between">
                        <span className="font-medium">{day.day}</span>
                        <span className="text-gray-600">{day.hours}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>الخدمات المتاحة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {restaurant.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}