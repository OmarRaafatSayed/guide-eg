import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Clock, 
  MapPin, 
  Crown, 
  Users, 
  Scroll,
  ChevronLeft,
  ChevronRight,
  Star
} from "lucide-react";

const foodStories = [
  {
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
          content: "لكن العبقرية المصرية لم تتوقف عند هذا الحد. أضاف الطهاة المصريون المكرونة والحمص، وابتكروا الصلصة الحارة والدقة (الخلطة) التي تُرش فوق الطبق.",
          image: "/placeholder.svg",
          timeline: "1870-1900"
        },
        {
          title: "ملك الشارع",
          content: "في بدايات القرن العشرين، انتشرت عربات الكشري في شوارع القاهرة. أصبح الطبق رمزاً للطعام الشعبي الرخيص والمُشبع، يأكله الغني والفقير على حد سواء.",
          image: "/placeholder.svg",
          timeline: "1900-1950"
        },
        {
          title: "الأسطورة الحديثة",
          content: "اليوم، يُعتبر الكشري الطبق الشعبي الأول في مصر. من محل 'أبو طارق' الشهير إلى المطاعم الفاخرة، الكل يقدم نسخته الخاصة من هذا الطبق السحري.",
          image: "/placeholder.svg",
          timeline: "1950-اليوم"
        }
      ],
      conclusion: "وهكذا تحول طبق بسيط من الهند إلى أيقونة مصرية خالصة، يحمل في طياته قصة شعب وتاريخ حضارة.",
      funFacts: [
        "يُباع في مصر أكثر من 2 مليون طبق كشري يومياً",
        "هناك أكثر من 50 نوع مختلف من الكشري في محافظات مصر",
        "أول مطعم كشري رسمي فُتح في القاهرة عام 1904"
      ]
    }
  },
  {
    id: 2,
    dish: "ملوخية",
    title: "ملوخية الفراعنة: من المقابر الملكية إلى المائدة المصرية",
    era: "العصر الفرعوني",
    region: "الدلتا",
    image: "/placeholder.svg",
    readTime: "7 دقائق",
    rating: 4.8,
    story: {
      introduction: "في أعماق التاريخ المصري، حيث الأسرار والألغاز، تكمن حكاية نبتة خضراء غيّرت مجرى الطبخ المصري...",
      chapters: [
        {
          title: "طعام الملوك",
          content: "اكتُشفت بذور الملوخية في مقابر الفراعنة، مما يدل على أنها كانت طعاماً ملكياً مقدساً. كان الفراعنة يعتقدون أنها تمنح القوة والحكمة.",
          image: "/placeholder.svg",
          timeline: "3000 ق.م"
        },
        {
          title: "منع وتحريم",
          content: "خلال العصر الفاطمي، مُنعت الملوخية لفترة لأن اسمها يُشبه كلمة 'ملوكية'، وخاف الحكام من أن يكون لها دلالة سياسية. لكن الشعب تمسك بها سراً.",
          image: "/placeholder.svg",
          timeline: "969-1171 م"
        },
        {
          title: "عودة الملكة",
          content: "عادت الملوخية بقوة في العصر الأيوبي، وأصبحت رمزاً للمقاومة الشعبية. طوّر الطهاة وصفات جديدة وأضافوا إليها الشوربة والتوابل.",
          image: "/placeholder.svg",
          timeline: "1171-1250 م"
        },
        {
          title: "ملكة المائدة",
          content: "اليوم، لا تخلو مائدة مصرية من الملوخية. أصبحت رمزاً للضيافة والكرم، وكل منطقة في مصر لها طريقتها الخاصة في طبخها.",
          image: "/placeholder.svg",
          timeline: "العصر الحديث"
        }
      ],
      conclusion: "من طعام الآلهة إلى طبق شعبي محبوب، الملوخية تحكي قصة مصر عبر العصور.",
      funFacts: [
        "الملوخية تحتوي على 32 نوع من الفيتامينات والمعادن",
        "مصر تنتج 70% من ملوخية العالم",
        "هناك أكثر من 15 طريقة مختلفة لطبخ الملوخية في مصر"
      ]
    }
  },
  {
    id: 3,
    dish: "أم علي",
    title: "أم علي: حكاية حب وانتقام في القصور الأيوبية",
    era: "العصر الأيوبي",
    region: "القاهرة",
    image: "/placeholder.svg",
    readTime: "6 دقائق",
    rating: 4.7,
    story: {
      introduction: "في قصور القاهرة الأيوبية، حيث الدسائس والمؤامرات، وُلدت حلوى تحمل اسم امرأة غيّرت التاريخ...",
      chapters: [
        {
          title: "الزوجة الأولى",
          content: "أم علي كانت الزوجة الأولى للسلطان عز الدين أيبك، أول سلاطين المماليك. كانت امرأة قوية وذكية، تدير شؤون القصر بحكمة.",
          image: "/placeholder.svg",
          timeline: "1250 م"
        },
        {
          title: "الغيرة والمؤامرة",
          content: "عندما تزوج السلطان من شجر الدر، اشتعلت نيران الغيرة في قلب أم علي. دبّرت مؤامرة للتخلص من ضرتها، وانتهت بمقتل شجر الدر.",
          image: "/placeholder.svg",
          timeline: "1257 م"
        },
        {
          title: "الاحتفال بالنصر",
          content: "احتفالاً بانتصارها، أمرت أم علي طهاة القصر بابتكار حلوى جديدة. خلطوا الخبز المحمص مع اللبن والمكسرات، وأطلقوا عليها اسمها.",
          image: "/placeholder.svg",
          timeline: "1257 م"
        },
        {
          title: "خلود الاسم",
          content: "انتشرت الحلوى من القصور إلى بيوت الشعب، وأصبحت رمزاً للاحتفال والفرح. حتى اليوم، تُقدم أم علي في المناسبات السعيدة.",
          image: "/placeholder.svg",
          timeline: "حتى اليوم"
        }
      ],
      conclusion: "وهكذا خلّدت امرأة اسمها في التاريخ، ليس بالسياسة فقط، بل بحلوى أصبحت جزءاً من الهوية المصرية.",
      funFacts: [
        "أم علي هي الحلوى المصرية الوحيدة المسماة على اسم شخص حقيقي",
        "تُقدم في أكثر من 40 دولة حول العالم",
        "هناك 12 طريقة مختلفة لتحضير أم علي في مصر"
      ]
    }
  }
];

export default function FoodStories() {
  const [selectedStory, setSelectedStory] = useState<number | null>(null);
  const [currentChapter, setCurrentChapter] = useState(0);

  const story = selectedStory ? foodStories.find(s => s.id === selectedStory) : null;

  const nextChapter = () => {
    if (story && currentChapter < story.story.chapters.length - 1) {
      setCurrentChapter(currentChapter + 1);
    }
  };

  const prevChapter = () => {
    if (currentChapter > 0) {
      setCurrentChapter(currentChapter - 1);
    }
  };

  if (selectedStory && story) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        {/* Story Header */}
        <section className="relative py-16 bg-gradient-to-r from-amber-800 via-orange-800 to-red-800 text-white">
          <div className="container mx-auto px-4">
            <Button 
              variant="ghost" 
              onClick={() => setSelectedStory(null)}
              className="mb-6 text-white hover:bg-white/20"
            >
              ← العودة للقصص
            </Button>
            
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
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-current" />
                    <span>{story.rating}</span>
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
            {/* Chapter Navigation */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-800">
                الفصل {currentChapter + 1}: {story.story.chapters[currentChapter].title}
              </h2>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={prevChapter}
                  disabled={currentChapter === 0}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <span className="text-sm text-gray-600">
                  {currentChapter + 1} من {story.story.chapters.length}
                </span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={nextChapter}
                  disabled={currentChapter === story.story.chapters.length - 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Chapter Content */}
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

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>تقدم القراءة</span>
                <span>{Math.round(((currentChapter + 1) / story.story.chapters.length) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-amber-500 to-orange-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentChapter + 1) / story.story.chapters.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Conclusion (shown on last chapter) */}
            {currentChapter === story.story.chapters.length - 1 && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Card className="p-8 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                  <div className="flex items-center gap-3 mb-4">
                    <Scroll className="h-6 w-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-amber-800">خاتمة القصة</h3>
                  </div>
                  <p className="text-lg leading-relaxed text-gray-700 mb-6">
                    {story.story.conclusion}
                  </p>
                  
                  <div className="bg-white p-6 rounded-lg">
                    <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <Crown className="h-5 w-5 text-yellow-600" />
                      حقائق مثيرة
                    </h4>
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
              </motion.div>
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-amber-800 via-orange-800 to-red-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <BookOpen className="h-12 w-12" />
              <Scroll className="h-10 w-10" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              حكايات الطعام المصري
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              رحلة عبر التاريخ لاكتشاف القصص المذهلة وراء أشهر الأطباق المصرية
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {foodStories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card 
                  className="h-full hover:shadow-2xl transition-all duration-300 group cursor-pointer overflow-hidden"
                  onClick={() => {
                    setSelectedStory(story.id);
                    setCurrentChapter(0);
                  }}
                >
                  <div className="relative">
                    <img 
                      src={story.image} 
                      alt={story.dish}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge className="mb-2 bg-amber-500 text-white">
                        {story.era}
                      </Badge>
                      <h3 className="text-white font-bold text-lg">
                        {story.dish}
                      </h3>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h4 className="font-bold text-xl mb-3 text-gray-800 line-clamp-2">
                      {story.title}
                    </h4>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{story.readTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{story.region}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span>{story.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 line-clamp-3 mb-4">
                      {story.story.introduction}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {story.story.chapters.length} فصول
                      </span>
                      <Button size="sm" className="bg-amber-600 hover:bg-amber-700">
                        اقرأ القصة
                        <BookOpen className="h-4 w-4 mr-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}