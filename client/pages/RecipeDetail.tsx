import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  Users, 
  ChefHat, 
  Star, 
  Heart,
  ArrowLeft,
  CheckCircle,
  Timer,
  Flame,
  BookOpen,
  Share2,
  Download,
  Play
} from "lucide-react";

// Mock recipe data - في التطبيق الحقيقي سيأتي من API
const recipeData = {
  1: {
    id: 1,
    name: "كشري",
    nameEn: "Koshari",
    image: "/placeholder.svg",
    rating: 4.8,
    reviews: 234,
    cookTime: "45 دقيقة",
    prepTime: "15 دقيقة",
    serves: "4-6 أشخاص",
    difficulty: "متوسط",
    calories: "420 سعرة حرارية",
    description: "الطبق الشعبي الأول في مصر، مزيج رائع من النكهات والقوام يجمع بين الأرز والعدس والمكرونة",
    ingredients: [
      { item: "أرز أبيض", amount: "2 كوب", category: "حبوب" },
      { item: "عدس أسود", amount: "1 كوب", category: "بقوليات" },
      { item: "مكرونة قصيرة", amount: "1 كوب", category: "حبوب" },
      { item: "حمص مسلوق", amount: "1 كوب", category: "بقوليات" },
      { item: "بصل كبير", amount: "3 حبات", category: "خضروات" },
      { item: "طماطم", amount: "4 حبات", category: "خضروات" },
      { item: "ثوم", amount: "4 فصوص", category: "توابل" },
      { item: "زيت نباتي", amount: "نصف كوب", category: "دهون" },
      { item: "خل أبيض", amount: "ملعقتان كبيرتان", category: "توابل" },
      { item: "كمون", amount: "ملعقة صغيرة", category: "توابل" },
      { item: "شطة", amount: "حسب الرغبة", category: "توابل" }
    ],
    instructions: [
      {
        step: 1,
        title: "تحضير الأرز والعدس",
        description: "اسلقي الأرز والعدس كل منهما على حدة حتى ينضج تماماً. تأكدي من أن العدس طري والأرز منفصل الحبات.",
        time: "25 دقيقة",
        tips: "أضيفي قليل من الملح والزيت لماء السلق لمنع الالتصاق"
      },
      {
        step: 2,
        title: "سلق المكرونة",
        description: "اسلقي المكرونة في ماء مغلي مملح حتى تصبح طرية. صفيها واتركيها جانباً.",
        time: "10 دقائق",
        tips: "لا تتركي المكرونة تنضج أكثر من اللازم حتى لا تتفكك"
      },
      {
        step: 3,
        title: "تحضير البصل المقلي",
        description: "قطعي البصل شرائح رفيعة واقليه في الزيت حتى يصبح ذهبي اللون ومقرمش. احتفظي بجزء للتزيين.",
        time: "15 دقيقة",
        tips: "البصل المقرمش هو سر نجاح الكشري، لا تستعجلي في قليه"
      },
      {
        step: 4,
        title: "تحضير الصلصة",
        description: "في نفس المقلاة، أضيفي الطماطم المقطعة والثوم والتوابل. اتركي الخليط ينضج حتى يثخن قوامه.",
        time: "10 دقائق",
        tips: "أضيفي الخل في النهاية للحصول على الطعم الحامض المميز"
      },
      {
        step: 5,
        title: "التقديم والتجميع",
        description: "في طبق التقديم، ضعي طبقات من الأرز والعدس والمكرونة والحمص. اسكبي الصلصة وزيني بالبصل المقلي.",
        time: "5 دقائق",
        tips: "قدمي الكشري ساخناً مع الدقة (خليط الكمون والشطة) حسب الرغبة"
      }
    ],
    nutritionFacts: {
      calories: 420,
      protein: "15g",
      carbs: "75g",
      fat: "8g",
      fiber: "12g",
      sodium: "680mg"
    },
    tags: ["نباتي", "صحي", "اقتصادي", "سهل التحضير"],
    chef: {
      name: "الشيف فاطمة أحمد",
      image: "/placeholder.svg",
      bio: "خبيرة في الطبخ المصري التقليدي مع 20 سنة خبرة"
    }
  }
};

export default function RecipeDetail() {
  const { id } = useParams();
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [activeStep, setActiveStep] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const recipe = recipeData[id as keyof typeof recipeData];

  if (!recipe) {
    return <div>Recipe not found</div>;
  }

  const toggleStepComplete = (stepNumber: number) => {
    setCompletedSteps(prev => 
      prev.includes(stepNumber) 
        ? prev.filter(s => s !== stepNumber)
        : [...prev, stepNumber]
    );
  };

  const ingredientsByCategory = recipe.ingredients.reduce((acc, ingredient) => {
    if (!acc[ingredient.category]) {
      acc[ingredient.category] = [];
    }
    acc[ingredient.category].push(ingredient);
    return acc;
  }, {} as Record<string, typeof recipe.ingredients>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      {/* Hero Section */}
      <section className="relative py-8 bg-white">
        <div className="container mx-auto px-4">
          <Link to="/explore-dishes">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              العودة للأطباق
            </Button>
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge className="bg-orange-100 text-orange-800">
                  {recipe.difficulty}
                </Badge>
                <Badge variant="outline">
                  {recipe.tags[0]}
                </Badge>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                {recipe.name}
              </h1>
              <p className="text-xl text-gray-600 mb-4">{recipe.nameEn}</p>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-semibold">{recipe.rating}</span>
                  <span className="text-gray-600">({recipe.reviews} تقييم)</span>
                </div>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="flex items-center gap-1 text-gray-600 hover:text-red-500 transition-colors"
                >
                  <Heart className={`h-5 w-5 ${isFavorite ? 'text-red-500 fill-current' : ''}`} />
                  <span>إضافة للمفضلة</span>
                </button>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                {recipe.description}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <Clock className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900">{recipe.cookTime}</div>
                  <div className="text-sm text-gray-600">وقت الطبخ</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <Timer className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900">{recipe.prepTime}</div>
                  <div className="text-sm text-gray-600">وقت التحضير</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <Users className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900">{recipe.serves}</div>
                  <div className="text-sm text-gray-600">عدد الأشخاص</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <Flame className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900">{recipe.calories}</div>
                  <div className="text-sm text-gray-600">السعرات</div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <Button className="bg-orange-600 hover:bg-orange-700">
                  <Play className="h-4 w-4 mr-2" />
                  شاهد الفيديو
                </Button>
                <Button variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  مشاركة
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  تحميل PDF
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={recipe.image} 
                alt={recipe.name}
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute top-4 right-4">
                <Button size="sm" className="bg-white/90 text-gray-800 hover:bg-white">
                  <BookOpen className="h-4 w-4 mr-2" />
                  اقرأ القصة
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Ingredients */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ChefHat className="h-5 w-5 text-orange-600" />
                    المقادير
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {Object.entries(ingredientsByCategory).map(([category, ingredients]) => (
                    <div key={category} className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">
                        {category}
                      </h4>
                      <div className="space-y-2">
                        {ingredients.map((ingredient, index) => (
                          <div key={index} className="flex justify-between items-center p-2 hover:bg-orange-50 rounded-lg transition-colors">
                            <span className="text-gray-700">{ingredient.item}</span>
                            <span className="font-medium text-orange-600">{ingredient.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  
                  {/* Nutrition Facts */}
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">القيم الغذائية (لكل حصة)</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>السعرات: {recipe.nutritionFacts.calories}</div>
                      <div>البروتين: {recipe.nutritionFacts.protein}</div>
                      <div>الكربوهيدرات: {recipe.nutritionFacts.carbs}</div>
                      <div>الدهون: {recipe.nutritionFacts.fat}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Instructions */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>طريقة التحضير</CardTitle>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>إجمالي الوقت: {recipe.cookTime}</span>
                    <span>•</span>
                    <span>{recipe.instructions.length} خطوات</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {recipe.instructions.map((instruction) => (
                      <motion.div
                        key={instruction.step}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: instruction.step * 0.1 }}
                        className={`border rounded-lg p-6 transition-all ${
                          activeStep === instruction.step 
                            ? 'border-orange-500 bg-orange-50' 
                            : 'border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <button
                            onClick={() => toggleStepComplete(instruction.step)}
                            className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                              completedSteps.includes(instruction.step)
                                ? 'bg-green-500 border-green-500 text-white'
                                : 'border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white'
                            }`}
                          >
                            {completedSteps.includes(instruction.step) ? (
                              <CheckCircle className="h-4 w-4" />
                            ) : (
                              <span className="text-sm font-bold">{instruction.step}</span>
                            )}
                          </button>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-lg text-gray-900">
                                {instruction.title}
                              </h3>
                              <Badge variant="outline" className="text-xs">
                                {instruction.time}
                              </Badge>
                            </div>
                            
                            <p className="text-gray-700 leading-relaxed mb-3">
                              {instruction.description}
                            </p>
                            
                            {instruction.tips && (
                              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                                <p className="text-sm text-yellow-800">
                                  <strong>نصيحة:</strong> {instruction.tips}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  {/* Progress */}
                  <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">تقدم الطبخ</span>
                      <span className="text-sm text-gray-600">
                        {completedSteps.length} من {recipe.instructions.length}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(completedSteps.length / recipe.instructions.length) * 100}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}