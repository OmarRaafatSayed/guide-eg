import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Clock, 
  Calendar, 
  MapPin, 
  Star, 
  ExternalLink, 
  Camera, 
  Users, 
  DollarSign,
  Info,
  Ticket,
  Phone,
  Globe
} from "lucide-react";

interface POIDetailModalProps {
  poi: any;
  isOpen: boolean;
  onClose: () => void;
}

export function POIDetailModal({ poi, isOpen, onClose }: POIDetailModalProps) {
  if (!poi) return null;

  const getBookingUrl = (poiName: string, type: string) => {
    // Mock booking URLs - in real app, these would come from the POI data
    const bookingUrls: Record<string, string> = {
      "Great Pyramid of Giza": "https://egymonuments.gov.eg/en/monuments/great-pyramid-giza",
      "Egyptian Museum": "https://egymonuments.gov.eg/en/museums/egyptian-museum",
      "Karnak Temple": "https://egymonuments.gov.eg/en/monuments/karnak-temple",
      "Valley of the Kings": "https://egymonuments.gov.eg/en/monuments/valley-kings",
      "Abu Simbel": "https://egymonuments.gov.eg/en/monuments/abu-simbel",
      "Philae Temple": "https://egymonuments.gov.eg/en/monuments/philae-temple"
    };
    
    return bookingUrls[poiName] || `https://egymonuments.gov.eg/search?q=${encodeURIComponent(poiName)}`;
  };

  const getOpeningHours = (type: string) => {
    const hours: Record<string, string> = {
      "Historical Site": "8:00 AM - 5:00 PM",
      "Museum": "9:00 AM - 4:00 PM", 
      "Temple": "6:00 AM - 5:00 PM",
      "Mosque": "24 hours (prayer times)",
      "Market": "9:00 AM - 10:00 PM",
      "Beach": "24 hours",
      "Natural": "24 hours"
    };
    return hours[type] || "9:00 AM - 5:00 PM";
  };

  const getClosedDays = (type: string) => {
    const closedDays: Record<string, string> = {
      "Museum": "Fridays & National Holidays",
      "Historical Site": "No regular closure",
      "Temple": "No regular closure", 
      "Mosque": "Open daily",
      "Market": "Fridays (morning)",
      "Beach": "Open daily",
      "Natural": "Open daily"
    };
    return closedDays[type] || "Check locally";
  };

  const getEstimatedTime = (type: string) => {
    const times: Record<string, string> = {
      "Historical Site": "2-4 hours",
      "Museum": "2-3 hours",
      "Temple": "1-2 hours", 
      "Mosque": "30-60 minutes",
      "Market": "1-3 hours",
      "Beach": "Half day",
      "Natural": "2-6 hours"
    };
    return times[type] || "2-3 hours";
  };

  const getTicketPrice = (type: string) => {
    const prices: Record<string, string> = {
      "Historical Site": "200-400 EGP",
      "Museum": "100-300 EGP",
      "Temple": "140-300 EGP",
      "Mosque": "Free",
      "Market": "Free entry",
      "Beach": "Free-50 EGP",
      "Natural": "Free-100 EGP"
    };
    return prices[type] || "Varies";
  };

  const needsBooking = ["Historical Site", "Museum", "Temple"].includes(poi.type);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-[#004A58] to-[#006B7A] bg-clip-text text-transparent">
            {poi.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Hero Image */}
          <div className="relative h-48 bg-gradient-to-r from-[#004A58] to-[#006B7A] rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute bottom-4 left-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{poi.city}, {poi.governorate}</span>
              </div>
              <Badge className="bg-white/20 text-white border-white/30">
                {poi.type}
              </Badge>
            </div>
            <div className="absolute top-4 right-4">
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>4.{Math.floor(Math.random() * 9) + 1}</span>
              </div>
            </div>
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-[#006B7A]/20">
              <CardContent className="p-4 text-center">
                <Clock className="h-6 w-6 text-[#006B7A] mx-auto mb-2" />
                <div className="text-sm font-medium">Opening Hours</div>
                <div className="text-xs text-gray-600 mt-1">{getOpeningHours(poi.type)}</div>
              </CardContent>
            </Card>
            
            <Card className="border-[#006B7A]/20">
              <CardContent className="p-4 text-center">
                <Calendar className="h-6 w-6 text-[#006B7A] mx-auto mb-2" />
                <div className="text-sm font-medium">Closed Days</div>
                <div className="text-xs text-gray-600 mt-1">{getClosedDays(poi.type)}</div>
              </CardContent>
            </Card>
            
            <Card className="border-[#006B7A]/20">
              <CardContent className="p-4 text-center">
                <Users className="h-6 w-6 text-[#006B7A] mx-auto mb-2" />
                <div className="text-sm font-medium">Visit Duration</div>
                <div className="text-xs text-gray-600 mt-1">{getEstimatedTime(poi.type)}</div>
              </CardContent>
            </Card>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Info className="h-5 w-5 text-[#006B7A]" />
              About This Place
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {poi.description || `Discover the wonders of ${poi.name}, one of ${poi.governorate}'s most remarkable ${poi.type.toLowerCase()}s. This incredible destination offers visitors a unique glimpse into Egypt's rich history and culture.`}
            </p>
          </div>

          {/* Practical Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-[#006B7A]" />
                Ticket Information
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Entry Fee:</span>
                  <span className="font-medium">{getTicketPrice(poi.type)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Student Discount:</span>
                  <span className="font-medium">50% off</span>
                </div>
                <div className="flex justify-between">
                  <span>Photography:</span>
                  <span className="font-medium">+50 EGP</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Camera className="h-4 w-4 text-[#006B7A]" />
                Visitor Tips
              </h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Best time: Early morning or late afternoon</li>
                <li>• Bring water and sun protection</li>
                <li>• Comfortable walking shoes recommended</li>
                <li>• Guided tours available on-site</li>
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
            {needsBooking && (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                <Button 
                  className="w-full bg-gradient-to-r from-[#006B7A] to-[#004A58] hover:from-[#005A66] hover:to-[#003A46] text-white shadow-lg"
                  onClick={() => window.open(getBookingUrl(poi.name, poi.type), '_blank')}
                >
                  <Ticket className="h-4 w-4 mr-2" />
                  Book Tickets Now
                </Button>
              </motion.div>
            )}
            
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
              <Button 
                variant="outline" 
                className="w-full border-[#006B7A] text-[#006B7A] hover:bg-[#006B7A] hover:text-white"
                onClick={() => window.open(`https://maps.google.com/search/${encodeURIComponent(poi.name + ' ' + poi.city)}`, '_blank')}
              >
                <MapPin className="h-4 w-4 mr-2" />
                View on Map
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                variant="outline" 
                size="icon"
                className="border-[#006B7A] text-[#006B7A] hover:bg-[#006B7A] hover:text-white"
                onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(poi.name + ' Egypt official website')}`, '_blank')}
              >
                <Globe className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}