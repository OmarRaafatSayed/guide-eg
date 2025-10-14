import { useLocation, useNavigate } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import { attractions as allAttractions } from "@/lib/egypt-data";
import { STORAGE_KEYS, load, save } from "@/lib/offline";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Save, ArrowLeft, MapPin, Clock, Star, Users, DollarSign, FileText, MessageCircle, Sparkles, Plus, Bookmark } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { exportItineraryToPDF } from "@/lib/pdf-export";
import { AIAssistantChat } from "@/components/planner/AIAssistantChat";

interface SelectedItem {
  id: string;
  name: string;
  type: string;
  governorate: string;
  city: string;
}

interface QuestionnaireAnswers {
  days: string;
  budget: string;
  travelers: string;
}

type Slot = { 
  time: string; 
  name: string; 
  city: string; 
  type: string;
  description?: string;
  duration?: string;
  transport?: string;
};

export default function PlannerPage() {
  const location = useLocation() as any;
  const navigate = useNavigate();
  const wizard = location?.state?.wizard === true;
  const selections: SelectedItem[] = location?.state?.selections || [];
  const answers: QuestionnaireAnswers = location?.state?.answers || {};
  
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<Slot[][]>([]);
  const [generatedAt, setGeneratedAt] = useState<Date | null>(null);
  const [showAIChat, setShowAIChat] = useState(false);
  const [savedPlans, setSavedPlans] = useState<any[]>([]);
  const [activePlan, setActivePlan] = useState<any>(null);
  const [expandedDay, setExpandedDay] = useState<number>(0);

  // Load saved plans and set active plan
  useEffect(() => {
    const saved = load(STORAGE_KEYS.savedPlans) || [];
    setSavedPlans(saved);
    
    if (wizard && selections.length > 0 && answers.days) {
      generateItinerary();
    } else {
      // Load most recent plan or current itinerary
      const currentItinerary = load(STORAGE_KEYS.itinerary);
      if (currentItinerary) {
        setActivePlan(currentItinerary);
        setItinerary(currentItinerary.plan || []);
        setGeneratedAt(currentItinerary.generatedAt ? new Date(currentItinerary.generatedAt) : null);
      } else if (saved.length > 0) {
        const mostRecent = saved[0];
        setActivePlan(mostRecent);
        setItinerary(mostRecent.plan || []);
        setGeneratedAt(mostRecent.generatedAt ? new Date(mostRecent.generatedAt) : null);
      }
    }
  }, [wizard, selections, answers]);

  function generateItinerary() {
    setLoading(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      const days = parseDays(answers.days);
      const pace = mapPaceFromAnswers(answers.budget);
      const generated = createPersonalizedItinerary(selections, days, pace, answers);
      setItinerary(generated);
      setGeneratedAt(new Date());
      setLoading(false);
      
      // Save to offline storage
      const planData = {
        id: Date.now().toString(),
        days,
        selections: selections.map(s => s.id),
        plan: generated,
        answers,
        generatedAt: new Date().toISOString(),
        title: `Egypt Adventure - ${days} Days`,
        totalPOIs: generated.flat().length,
        cities: [...new Set(generated.flat().map(slot => slot.city))]
      };
      
      save(STORAGE_KEYS.itinerary, planData);
      setActivePlan(planData);
      
      // Add to saved plans
      const currentSaved = load(STORAGE_KEYS.savedPlans) || [];
      const updatedSaved = [planData, ...currentSaved.slice(0, 9)];
      save(STORAGE_KEYS.savedPlans, updatedSaved);
      setSavedPlans(updatedSaved);
    }, 2000);
  }

  function parseDays(daysAnswer: string): number {
    if (daysAnswer.includes('3-5')) return 4;
    if (daysAnswer.includes('6-10')) return 7;
    if (daysAnswer.includes('11-14')) return 12;
    if (daysAnswer.includes('15+')) return 15;
    const num = parseInt(daysAnswer);
    return isNaN(num) ? 7 : num;
  }

  function mapPaceFromAnswers(budget: string): 'relaxed' | 'moderate' | 'active' {
    if (budget === 'budget') return 'relaxed';
    if (budget === 'luxury' || budget === 'premium') return 'active';
    return 'moderate';
  }

  function createPersonalizedItinerary(
    selections: SelectedItem[], 
    days: number, 
    pace: 'relaxed' | 'moderate' | 'active',
    answers: QuestionnaireAnswers
  ): Slot[][] {
    const activitiesPerDay = pace === 'relaxed' ? 2 : pace === 'active' ? 4 : 3;
    const timeSlots = ['09:00', '11:30', '14:00', '16:30', '19:00'];
    
    const result: Slot[][] = [];
    let selectionIndex = 0;
    
    for (let day = 0; day < days; day++) {
      const daySlots: Slot[] = [];
      
      for (let slot = 0; slot < activitiesPerDay && selectionIndex < selections.length; slot++) {
        const selection = selections[selectionIndex];
        const attraction = allAttractions.find(a => a.id === selection.id);
        
        if (attraction) {
          daySlots.push({
            time: timeSlots[slot] || '18:00',
            name: attraction.name,
            city: attraction.city,
            type: attraction.type,
            description: attraction.description,
            duration: attraction.estHours ? `${attraction.estHours}h` : '2h',
            transport: attraction.bestTransport?.[0] || 'Taxi'
          });
        }
        
        selectionIndex++;
      }
      
      // Add travel/rest time for multi-city trips
      if (day > 0 && daySlots.length > 0) {
        const prevDay = result[day - 1];
        const prevCity = prevDay[prevDay.length - 1]?.city;
        const currentCity = daySlots[0]?.city;
        
        if (prevCity && currentCity && prevCity !== currentCity) {
          daySlots.unshift({
            time: '08:00',
            name: `Travel from ${prevCity} to ${currentCity}`,
            city: currentCity,
            type: 'transport',
            duration: '2h',
            transport: answers.budget === 'luxury' || answers.budget === 'premium' ? 'Private Car' : 'Train/Bus'
          });
        }
      }
      
      result.push(daySlots);
    }
    
    return result;
  }



  function exportPDF() {
    if (!generatedAt || itinerary.length === 0) return;
    
    const pdfData = {
      selections,
      answers,
      itinerary,
      generatedAt
    };
    
    exportItineraryToPDF(pdfData);
  }

  const handlePlanSelect = (plan: any) => {
    setActivePlan(plan);
    setItinerary(plan.plan || []);
    setGeneratedAt(plan.generatedAt ? new Date(plan.generatedAt) : null);
    save(STORAGE_KEYS.itinerary, plan);
  };

  // Show empty state only if no plans exist at all
  if (!wizard && !activePlan && savedPlans.length === 0) {
    return (
      <section className="container py-8">
        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center pb-6 bg-gradient-to-r from-[#006B7A]/5 to-[#004A58]/5">
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
              My Travel Plans
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <MapPin className="h-16 w-16 text-[#006B7A] mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-3">No Travel Plans Yet</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Start planning your perfect Egypt adventure! Use our interactive map to select destinations and create your personalized itinerary.
              </p>
              <Button 
                onClick={() => navigate('/map')}
                className="bg-gradient-to-r from-[#006B7A] to-[#004A58] hover:from-[#005A66] hover:to-[#003A46] text-white px-8 py-3 rounded-xl shadow-lg"
              >
                <MapPin className="h-4 w-4 mr-2" />
                Start Planning
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="container py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent mb-2">
              My Travel Plans
            </h1>
            <p className="text-gray-600">
              Your Egypt adventure control center - view, modify, and manage your itineraries.
            </p>
          </div>
          <Button 
            onClick={() => navigate('/map')}
            variant="outline"
            className="border-[#006B7A] text-[#006B7A] hover:bg-[#006B7A] hover:text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create New Plan
          </Button>
        </div>
        
        {/* Saved Plans Quick Access */}
        {savedPlans.length > 1 && (
          <Card className="mb-6 border-[#006B7A]/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Bookmark className="h-4 w-4 text-[#006B7A]" />
                <span className="text-sm font-medium">Your Saved Plans ({savedPlans.length})</span>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {savedPlans.map((plan, index) => (
                  <Button
                    key={plan.id}
                    variant={activePlan?.id === plan.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePlanSelect(plan)}
                    className={`whitespace-nowrap ${
                      activePlan?.id === plan.id 
                        ? "bg-gradient-to-r from-[#006B7A] to-[#004A58] text-white" 
                        : "border-[#006B7A]/30 text-[#006B7A] hover:bg-[#006B7A]/10"
                    }`}
                  >
                    {plan.title || `Plan ${index + 1}`}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Trip Overview & Controls */}
        <div className="lg:col-span-1 space-y-6">
          {/* Active Plan Summary */}
          <Card className="border-0 shadow-xl">
            <CardHeader className="pb-4 bg-gradient-to-r from-[#006B7A]/5 to-[#004A58]/5">
              <CardTitle className="text-lg font-semibold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
                Current Plan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              {activePlan ? (
                <>
                  <div className="text-center mb-4">
                    <h3 className="font-bold text-lg text-gray-900 mb-1">
                      {activePlan.title}
                    </h3>
                    {generatedAt && (
                      <Badge variant="secondary" className="text-xs">
                        Created {generatedAt.toLocaleDateString()}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <Clock className="h-5 w-5 text-[#006B7A] mx-auto mb-1" />
                      <div className="text-sm font-medium">{activePlan.days} Days</div>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <MapPin className="h-5 w-5 text-[#006B7A] mx-auto mb-1" />
                      <div className="text-sm font-medium">{activePlan.totalPOIs} Places</div>
                    </div>
                  </div>
                  
                  {activePlan.cities && (
                    <div>
                      <h4 className="font-medium mb-2 text-sm">Cities to Visit</h4>
                      <div className="flex flex-wrap gap-1">
                        {activePlan.cities.map((city: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {city}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-4">
                  <Clock className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">No active plan</p>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Action Buttons */}
          <Card className="border-0 shadow-xl">
            <CardContent className="p-6 space-y-3">
              <Button 
                onClick={() => setShowAIChat(true)} 
                disabled={!activePlan}
                className="w-full bg-gradient-to-r from-[#006B7A] to-[#004A58] hover:from-[#005A66] hover:to-[#003A46] text-white shadow-lg rounded-xl"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Modify with AI Guide
              </Button>
              
              <Button 
                variant="outline" 
                onClick={exportPDF} 
                disabled={!activePlan}
                className="w-full border-[#006B7A] text-[#006B7A] hover:bg-[#006B7A] hover:text-white rounded-xl"
              >
                <FileText className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Itinerary */}
        <div className="lg:col-span-3">
          <Card className="border-0 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#006B7A]/5 to-[#004A58]/5">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
                  Day-by-Day Itinerary
                </CardTitle>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#006B7A]" />
                  <span className="text-sm text-gray-600">Visual route map</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006B7A] mx-auto mb-4"></div>
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    Creating your personalized itinerary...
                  </p>
                  <p className="text-sm text-gray-500">
                    Our AI is crafting the perfect Egypt adventure for you
                  </p>
                </div>
              ) : itinerary.length === 0 ? (
                <div className="text-center py-12">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    No itinerary available
                  </p>
                  <p className="text-sm text-gray-500 mb-6">
                    Create a new plan or select from your saved plans above
                  </p>
                  <Button 
                    onClick={() => navigate('/map')}
                    className="bg-gradient-to-r from-[#006B7A] to-[#004A58] text-white"
                  >
                    Start Planning
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Visual Map Summary Placeholder */}
                  <div className="bg-gradient-to-r from-[#006B7A]/10 to-[#004A58]/10 rounded-xl p-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-[#004A58]">Route Overview</h3>
                      <Badge className="bg-[#006B7A] text-white">
                        {itinerary.length} Days • {itinerary.flat().length} Activities
                      </Badge>
                    </div>
                    <div className="h-32 bg-white/50 rounded-lg flex items-center justify-center border-2 border-dashed border-[#006B7A]/30">
                      <div className="text-center">
                        <MapPin className="h-8 w-8 text-[#006B7A] mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Interactive route map coming soon</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Day-by-Day Accordion */}
                  <div className="space-y-3">
                    {itinerary.map((day, dayIndex) => (
                      <Card key={dayIndex} className="border-[#006B7A]/20 overflow-hidden">
                        <button
                          onClick={() => setExpandedDay(expandedDay === dayIndex ? -1 : dayIndex)}
                          className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gradient-to-r from-[#006B7A] to-[#004A58] text-white rounded-full flex items-center justify-center text-sm font-bold">
                                {dayIndex + 1}
                              </div>
                              <div>
                                <h3 className="font-bold text-lg text-gray-900">
                                  Day {dayIndex + 1}
                                </h3>
                                <p className="text-sm text-gray-600">
                                  {day.length} activities • {day[0]?.city || 'Multiple cities'}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {day.reduce((total, slot) => {
                                  const duration = slot.duration?.replace('h', '') || '2';
                                  return total + parseInt(duration);
                                }, 0)}h total
                              </Badge>
                              <div className={`transform transition-transform ${
                                expandedDay === dayIndex ? 'rotate-180' : ''
                              }`}>
                                ▼
                              </div>
                            </div>
                          </div>
                        </button>
                        
                        {expandedDay === dayIndex && (
                          <div className="border-t border-gray-100 bg-gray-50/50">
                            {day.length === 0 ? (
                              <div className="p-6 text-center">
                                <p className="text-gray-500 italic">
                                  Free day for rest or personal exploration
                                </p>
                              </div>
                            ) : (
                              <div className="p-6 space-y-4">
                                {day.map((slot, slotIndex) => (
                                  <div key={slotIndex} className="flex gap-4 p-4 bg-white rounded-lg border border-gray-100">
                                    <div className="text-sm font-mono text-[#006B7A] font-bold min-w-[70px] bg-[#006B7A]/10 px-3 py-1 rounded-full text-center">
                                      {slot.time}
                                    </div>
                                    <div className="flex-1">
                                      <div className="font-semibold text-gray-900 mb-1">{slot.name}</div>
                                      {slot.description && (
                                        <div className="text-sm text-gray-600 mb-2">
                                          {slot.description}
                                        </div>
                                      )}
                                      <div className="flex items-center gap-4 text-xs">
                                        <span className="flex items-center gap-1 text-gray-500">
                                          <MapPin className="h-3 w-3" /> {slot.city}
                                        </span>
                                        {slot.duration && (
                                          <span className="flex items-center gap-1 text-gray-500">
                                            <Clock className="h-3 w-3" /> {slot.duration}
                                          </span>
                                        )}
                                        {slot.transport && (
                                          <span className="flex items-center gap-1 text-gray-500">
                                            🚗 {slot.transport}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* AI Assistant Chat */}
      <AIAssistantChat
        isOpen={showAIChat}
        onClose={() => setShowAIChat(false)}
        currentItinerary={itinerary}
        onItineraryUpdate={setItinerary}
      />
    </section>
  );
}


