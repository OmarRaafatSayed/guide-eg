import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft,
  BookOpen,
  Clock,
  MapPin,
  Star,
  Crown,
  Scroll,
  ChevronLeft,
  ChevronRight,
  Share2,
  Heart,
  ChefHat
} from "lucide-react";

// Mock story data
const dishStories = {
  1: {
    id: 1,
    dish: "كشري",
    title: "حكاية الكشري: من الهند إلى شوارع القاهرة",
    era: "القرن التاسع عشر",
    region: "القاهرة",
    image: "/placeholder.svg",
    readTime: "5 دقائق",
    rating: 4.9,
    story: {
      introduction: "في أزقة القاهرة القديمة، حيث تختلط الروائح والأصوات، وُلد طبق أصبح رمزاً لمصر كلها...",
      chapters: [
        {
          title: "البدايات الهندية",
          content: "يحكى أن الكشري وصل إلى مصر مع الجنود الهنود الذين جاءوا مع الجيش البريطاني في القرن التاسع عشر. كان طبقاً بسيطاً يُسمى 'خيتشري' مكون من الأرز والعدس فقط.",
          image: "/placeholder.svg",
          timeline: "1850-1870"
        },
        {
          title: "التطوير المصري",
          content: "لكن العبقرية المصرية لم تتوقف عند هذا الحد. أضاف الطهاة المصريون المكرونة والحمص، وابتكروا الصلصة الحارة والدقة التي تُرش فوق الطبق.",
          image: "/placeholder.svg",
          timeline: "1870-1900"
        }
      ],
      conclusion: "وهكذا تحول طبق بسيط من الهند إلى أيقونة مصرية خالصة، يحمل في طياته قصة شعب وتاريخ حضارة.",
      funFacts: [
        "يُباع في مصر أكثر من 2 مليون طبق كشري يومياً",
        "هناك أكثر من 50 نوع مختلف من الكشري في محافظات مصر"
      ]
    }
  }
};

export default function DishStory() {
  const { id } = useParams();
  const [currentChapter, setCurrentChapter] = useState(0);

  const story = dishStories[id as keyof typeof dishStories];

  if (!story) {
    return <div>Story not found</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Story Header */}
      <section className="relative py-16 bg-gradient-to-r from-amber-800 via-orange-800 to-red-800 text-white">
        <div className="container mx-auto px-4">
          <Link to="/explore-dishes">
            <Button variant="ghost" className="mb-6 text-white hover:bg-white/20">
              <ArrowLeft className="h-4 w-4 mr-2" />
              العودة للأطباق
            </Button>
          </Link>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                {story.era}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {story.title}
              </h1>
              <div className="flex items-center gap-4 text-white/80 mb-6">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{story.readTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{story.region}</span>
                </div>
              </div>
              <p className="text-lg leading-relaxed">
                {story.story.introduction}
              </p>
            </div>
            <div className="relative">
              <img 
                src={story.image} 
                alt={story.dish}
                className="w-full h-80 object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentChapter}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="mb-8 overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="p-8">
                    <Badge className="mb-4 bg-amber-100 text-amber-800">
                      {story.story.chapters[currentChapter].timeline}
                    </Badge>
                    <h2 className="text-2xl font-bold mb-4">
                      {story.story.chapters[currentChapter].title}
                    </h2>
                    <p className="text-lg leading-relaxed text-gray-700">
                      {story.story.chapters[currentChapter].content}
                    </p>
                  </div>
                  <div className="relative h-64 md:h-auto">
                    <img 
                      src={story.story.chapters[currentChapter].image} 
                      alt={story.story.chapters[currentChapter].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between items-center mb-8">
            <Button 
              variant="outline" 
              onClick={() => setCurrentChapter(Math.max(0, currentChapter - 1))}
              disabled={currentChapter === 0}
            >
              <ChevronRight className="h-4 w-4 mr-2" />
              السابق
            </Button>
            <span className="text-gray-600">
              {currentChapter + 1} من {story.story.chapters.length}
            </span>
            <Button 
              variant="outline"
              onClick={() => setCurrentChapter(Math.min(story.story.chapters.length - 1, currentChapter + 1))}
              disabled={currentChapter === story.story.chapters.length - 1}
            >
              التالي
              <ChevronLeft className="h-4 w-4 ml-2" />
            </Button>
          </div>

          {/* Conclusion */}
          {currentChapter === story.story.chapters.length - 1 && (
            <Card className="p-8 bg-gradient-to-br from-amber-50 to-orange-50">
              <h3 className="text-xl font-bold text-amber-800 mb-4">خاتمة القصة</h3>
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                {story.story.conclusion}
              </p>
              
              <div className="bg-white p-6 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-4">حقائق مثيرة</h4>
                <ul className="space-y-2">
                  {story.story.funFacts.map((fact, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span className="text-gray-700">{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}