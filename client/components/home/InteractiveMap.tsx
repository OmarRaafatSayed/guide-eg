import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  X, 
  ArrowRight,
  Maximize2
} from "lucide-react";
import { 
  governorates, 
  governorateInfo,
  getAttractionsByType,
  Attraction
} from "@/lib/egypt-data";
import { 
  GOV_CENTROIDS,
  project
} from "@/lib/egypt-geo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";


interface SelectedItem {
  id: string;
  name: string;
  type: string;
  governorate: string;
  city: string;
}

type CategoryType = "museums" | "historical" | "coastal" | "hotels" | "info";

const CATEGORIES = {
  museums: { icon: "🏛️", label: "Museums" },
  historical: { icon: "🏺", label: "Historical Sites" },
  coastal: { icon: "🌊", label: "Coastal Areas" },
  hotels: { icon: "🏨", label: "Hotels" },
  info: { icon: "ℹ️", label: "Governorate Info" }
};

export function InteractiveMap({ 
  onPlanTrip 
}: { 
  onPlanTrip: (selections: SelectedItem[]) => void 
}) {
  const navigate = useNavigate();
  const [selectedGov, setSelectedGov] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<Attraction | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selections, setSelections] = useState<SelectedItem[]>([]);
  
  const availableGovs = useMemo(() => Object.keys(governorates), []);
  
  const centers = useMemo(() =>
    availableGovs
      .map((g) => {
        const c = GOV_CENTROIDS.find((x) => x.gov === g);
        if (!c) return null;
        const p = project(c.lng, c.lat, 100, 100);
        return { gov: g, x: p.x, y: p.y };
      })
      .filter(Boolean) as { gov: string; x: number; y: number }[],
  [availableGovs]);

  const handleGovernorateClick = (gov: string) => {
    setSelectedGov(gov);
    setSelectedCategory(null);
    setSelectedPlace(null);
  };

  const handleCategoryClick = (category: CategoryType) => {
    setSelectedCategory(category);
    setSelectedPlace(null);
  };

  const handlePlaceSelect = (attraction: Attraction) => {
    const item: SelectedItem = {
      id: attraction.id,
      name: attraction.name,
      type: attraction.type,
      governorate: attraction.governorate,
      city: attraction.city,
    };
    
    const exists = selections.find(s => s.id === item.id);
    if (exists) {
      setSelections(selections.filter(s => s.id !== item.id));
    } else {
      setSelections([...selections, item]);
    }
  };

  const closeAll = () => {
    setSelectedGov(null);
    setSelectedCategory(null);
    setSelectedPlace(null);
  };

  const closeFullscreen = () => {
    setIsFullscreen(false);
    closeAll();
  };

  const currentAttractions = selectedGov && selectedCategory 
    ? getAttractionsByType(selectedGov, selectedCategory)
    : [];

  const currentGovInfo = selectedGov ? governorateInfo[selectedGov] : null;

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-black">
        <div className="relative h-full w-full">
          <img src="/new-egypt-map.jpg" className="h-full w-full object-contain" alt="Map of Egypt" />
          
          {/* Close Button */}
          <button
            onClick={closeFullscreen}
            className="absolute top-4 right-4 z-20 bg-white/90 hover:bg-white p-3 rounded-lg shadow-lg transition-all duration-200"
          >
            <X className="h-6 w-6 text-[#004A58]" />
          </button>
          
          {/* Governorate pins - Only Giza */}
          {centers.filter(center => center.gov === "Giza").map((center) => (
            <div
              key={center.gov}
              className="absolute"
              style={{ 
                left: `${center.x}%`, 
                top: `${center.y}%`, 
                transform: "translate(-50%, -50%)" 
              }}
            >
              <button
                className={`group relative inline-flex items-center justify-center w-10 h-10 rounded-full border-2 bg-white/95 shadow-lg hover:shadow-xl transition-all duration-300 ${
                  selectedGov === center.gov 
                    ? "border-[#004A58] ring-4 ring-[#004A58]/20 bg-[#004A58] shadow-lg" 
                    : "border-gray-200 hover:border-[#004A58] hover:shadow-md"
                }`}
                onClick={() => handleGovernorateClick(center.gov)}
              >
                <MapPin className={`h-5 w-5 ${
                  selectedGov === center.gov ? "text-white" : "text-[#004A58]"
                }`} />
              </button>
              
              {/* Governorate Name Tooltip */}
              <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-3 py-2 rounded text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                {center.gov}
              </div>
              
              {/* Governorate Name Display when selected */}
              <AnimatePresence>
                {selectedGov === center.gov && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-[#004A58] text-white px-4 py-2 rounded-lg text-lg font-bold whitespace-nowrap z-30"
                  >
                    {center.gov}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          
          {/* Governorate Info Popup */}
          <AnimatePresence>
            {selectedGov && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute top-4 left-4 right-4 z-10 max-w-md"
              >
                <Card className="shadow-lg">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg font-bold text-[#004A58]">
                        {selectedGov}
                      </CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={closePopup}
                        className="h-8 w-8 p-0"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {currentGovInfo && (
                      <div className="space-y-3">
                        <p className="text-sm text-gray-600">
                          {currentGovInfo.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {currentGovInfo.highlights.map((highlight, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
      {/* Map Section */}
      <div className="lg:col-span-2 relative">
        <div className="relative h-full w-full rounded-xl border overflow-hidden bg-gradient-to-br from-sky-50 to-emerald-50">
          <img src="/new-egypt-map.jpg" className="absolute inset-0 h-full w-full object-contain bg-white" alt="Map of Egypt" />
          
          {/* Fullscreen Button */}
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute top-4 right-4 z-20 bg-white/90 hover:bg-white p-2 rounded-lg shadow-lg transition-all duration-200"
          >
            <Maximize2 className="h-5 w-5 text-[#004A58]" />
          </button>

          {/* Governorate pins - Only Giza */}
          {centers.filter(center => center.gov === "Giza").map((center) => (
            <div
              key={center.gov}
              className="absolute"
              style={{ 
                left: `${center.x}%`, 
                top: `${center.y}%`, 
                transform: "translate(-50%, -50%)" 
              }}
            >
              <button
                className={`group relative inline-flex items-center justify-center w-8 h-8 rounded-full border-2 bg-white/95 shadow-lg hover:shadow-xl transition-all duration-300 ${
                  selectedGov === center.gov 
                    ? "border-[#004A58] ring-4 ring-[#004A58]/20 bg-[#004A58] shadow-lg" 
                    : "border-gray-200 hover:border-[#004A58] hover:shadow-md"
                }`}
                onClick={() => handleGovernorateClick(center.gov)}
              >
                <MapPin className={`h-4 w-4 ${
                  selectedGov === center.gov ? "text-white" : "text-[#004A58]"
                }`} />
              </button>
              
              {/* Governorate Name Tooltip */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                {center.gov}
              </div>
              
              {/* Governorate Name Display */}
              <AnimatePresence>
                {selectedGov === center.gov && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-[#004A58] text-white px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap z-30"
                  >
                    {center.gov}
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Category Icons around selected governorate */}
              <AnimatePresence>
                {selectedGov === center.gov && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    className="absolute inset-0 pointer-events-none"
                  >
                    {Object.entries(CATEGORIES).map(([key, category], index) => {
                      const angle = (index * 72) - 90;
                      const radius = 50;
                      const x = Math.cos(angle * Math.PI / 180) * radius;
                      const y = Math.sin(angle * Math.PI / 180) * radius;
                      
                      return (
                        <motion.button
                          key={key}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2, delay: 0.3 + index * 0.1 }}
                          className="absolute w-10 h-10 rounded-full bg-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 pointer-events-auto z-10 flex items-center justify-center"
                          style={{
                            left: `calc(50% + ${x}px)`,
                            top: `calc(50% + ${y}px)`,
                            transform: 'translate(-50%, -50%)'
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCategoryClick(key as CategoryType);
                          }}
                          title={category.label}
                        >
                          <span className="text-lg">{category.icon}</span>
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {/* Category Places Popup */}
          <AnimatePresence>
            {selectedGov && selectedCategory && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute top-4 left-4 right-4 z-10"
              >
                <Card className="shadow-lg max-h-96 overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg font-bold text-[#004A58]">
                        {CATEGORIES[selectedCategory].icon} {CATEGORIES[selectedCategory].label} in {selectedGov}
                      </CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={closeAll}
                        className="h-8 w-8 p-0"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="max-h-64 overflow-y-auto">
                    {selectedCategory === 'info' ? (
                      currentGovInfo && (
                        <div className="space-y-3">
                          <p className="text-sm text-gray-600">
                            {currentGovInfo.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {currentGovInfo.highlights.map((highlight, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {highlight}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )
                    ) : (
                      <div className="space-y-2">
                        {currentAttractions.map((attraction) => {
                          const isSelected = selections.some(s => s.id === attraction.id);
                          return (
                            <div key={attraction.id} className="p-3 rounded-lg border hover:border-[#004A58]/50 transition">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h4 className="font-medium text-sm">{attraction.name}</h4>
                                  {attraction.description && (
                                    <p className="text-xs text-gray-600 mt-1">
                                      {attraction.description}
                                    </p>
                                  )}
                                  <div className="flex items-center gap-2 mt-2">
                                    <Button
                                      size="sm"
                                      variant={isSelected ? "secondary" : "outline"}
                                      className="text-xs h-7 px-3"
                                      onClick={() => handlePlaceSelect(attraction)}
                                    >
                                      {isSelected ? '✓ Selected' : 'Select'}
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="text-xs h-7 px-3"
                                      onClick={() => navigate(`/place/${attraction.id}`)}
                                    >
                                      Details <ArrowRight className="h-3 w-3 ml-1" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                        {currentAttractions.length === 0 && (
                          <p className="text-sm text-gray-500 text-center py-4">
                            No {CATEGORIES[selectedCategory].label.toLowerCase()} found in {selectedGov}
                          </p>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Trip List Sidebar */}
      <div className="lg:col-span-1">
        <Card className="h-full flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#004A58]">
              My Trip List
            </CardTitle>
            <p className="text-sm text-gray-600">
              {selections.length} {selections.length === 1 ? 'place' : 'places'} selected
            </p>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <div className="flex-1 overflow-y-auto mb-4">
              {selections.length === 0 ? (
                <div className="text-center py-8">
                  <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">
                    Click on governorates and select places to build your trip
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {selections.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-2 rounded-lg border bg-gray-50"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <p className="text-xs text-gray-500">
                          {item.city}, {item.governorate}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelections(selections.filter(s => s.id !== item.id))}
                        className="h-6 w-6 p-0"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <Button
              className="w-full bg-[#004A58] hover:bg-[#006B7A]"
              disabled={selections.length === 0}
              onClick={() => onPlanTrip(selections)}
            >
              Generate Plan ({selections.length})
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}