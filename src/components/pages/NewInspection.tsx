import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { 
  MapPin, 
  Camera, 
  Upload, 
  Check, 
  X, 
  AlertTriangle,
  Thermometer,
  Calendar,
  Clock,
  Save,
  Send
} from 'lucide-react';

interface NewInspectionProps {
  onNavigate: (page: string) => void;
}

export function NewInspection({ onNavigate }: NewInspectionProps) {
  const [currentSection, setCurrentSection] = useState(0);
  const [inspectionData, setInspectionData] = useState({
    venue: {
      name: '',
      address: '',
      type: '',
      license: '',
    },
    checklist: {
      kitchenHygiene: [],
      storageTemp: [],
      expiryDates: [],
      staffHygiene: [],
      documentation: [],
    },
    photos: [],
    notes: '',
    signature: null,
  });

  const sections = [
    { id: 'venue', title: 'Venue Information', icon: MapPin },
    { id: 'kitchen', title: 'Kitchen Hygiene', icon: Check },
    { id: 'storage', title: 'Storage & Temperature', icon: Thermometer },
    { id: 'documentation', title: 'Documentation', icon: Calendar },
    { id: 'review', title: 'Review & Submit', icon: Send },
  ];

  const kitchenItems = [
    { id: 'surfaces_clean', label: 'All surfaces clean and sanitized', required: true },
    { id: 'handwash_stations', label: 'Hand washing stations properly stocked', required: true },
    { id: 'equipment_clean', label: 'Cooking equipment clean and maintained', required: true },
    { id: 'pest_control', label: 'No evidence of pest activity', required: true },
    { id: 'waste_disposal', label: 'Proper waste disposal and storage', required: false },
  ];

  const storageItems = [
    { id: 'fridge_temp', label: 'Refrigerator temperature below 40°F (4°C)', required: true, temp: true },
    { id: 'freezer_temp', label: 'Freezer temperature below 0°F (-18°C)', required: true, temp: true },
    { id: 'dry_storage', label: 'Dry storage clean and organized', required: true },
    { id: 'fifo_system', label: 'First In, First Out system in place', required: true },
    { id: 'expiry_check', label: 'No expired products found', required: true },
  ];

  const progress = ((currentSection + 1) / sections.length) * 100;

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
    }
  };

  const handlePrev = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleSaveDraft = () => {
    // Save draft logic
    onNavigate('dashboard');
  };

  const handleSubmit = () => {
    // Submit logic
    onNavigate('dashboard');
  };

  const renderVenueSection = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
        <MapPin className="h-5 w-5 text-green-400" />
        <div>
          <p className="font-medium text-green-400">GPS Location Detected</p>
          <p className="text-sm text-muted-foreground">123 Main St, Downtown - 40.7128°N, 74.0060°W</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="venue-name">Venue Name</Label>
          <Input
            id="venue-name"
            placeholder="Enter establishment name"
            value={inspectionData.venue.name}
            onChange={(e) => setInspectionData({
              ...inspectionData,
              venue: { ...inspectionData.venue, name: e.target.value }
            })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="venue-type">Establishment Type</Label>
          <Input
            id="venue-type"
            placeholder="Restaurant, Deli, Grocery, etc."
            value={inspectionData.venue.type}
            onChange={(e) => setInspectionData({
              ...inspectionData,
              venue: { ...inspectionData.venue, type: e.target.value }
            })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="venue-address">Address</Label>
          <Input
            id="venue-address"
            placeholder="Full address"
            value={inspectionData.venue.address}
            onChange={(e) => setInspectionData({
              ...inspectionData,
              venue: { ...inspectionData.venue, address: e.target.value }
            })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="venue-license">License Number</Label>
          <Input
            id="venue-license"
            placeholder="Food service license number"
            value={inspectionData.venue.license}
            onChange={(e) => setInspectionData({
              ...inspectionData,
              venue: { ...inspectionData.venue, license: e.target.value }
            })}
          />
        </div>
      </div>
    </div>
  );

  const renderChecklistSection = (items: any[], sectionKey: string) => (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id} className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <Checkbox
                id={item.id}
                className="mt-1"
              />
              <div className="flex-1 space-y-2">
                <Label htmlFor={item.id} className="text-base cursor-pointer">
                  {item.label}
                  {item.required && <span className="text-red-400 ml-1">*</span>}
                </Label>
                {item.temp && (
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Temperature"
                      className="w-24"
                    />
                    <span className="text-sm text-muted-foreground">°F</span>
                  </div>
                )}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Camera className="h-4 w-4" />
                    Photo
                  </Button>
                  <Button variant="outline" size="sm">
                    Note
                  </Button>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8 text-green-400 hover:bg-green-500/10">
                  <Check className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 text-red-400 hover:bg-red-500/10">
                  <X className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 text-amber-400 hover:bg-amber-500/10">
                  <AlertTriangle className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderReviewSection = () => (
    <div className="space-y-8">
      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Inspection Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-500/10 rounded-lg border border-green-500/20">
              <div className="text-2xl font-bold text-green-400">12</div>
              <div className="text-sm text-muted-foreground">Items Passed</div>
            </div>
            <div className="text-center p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
              <div className="text-2xl font-bold text-amber-400">3</div>
              <div className="text-sm text-muted-foreground">Warnings</div>
            </div>
            <div className="text-center p-4 bg-red-500/10 rounded-lg border border-red-500/20">
              <div className="text-2xl font-bold text-red-400">1</div>
              <div className="text-sm text-muted-foreground">Violations</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Photos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Photos & Evidence
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-muted/20 rounded-lg border-dashed border-2 border-border flex items-center justify-center">
                <div className="text-center">
                  <Upload className="h-6 w-6 text-muted-foreground mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Photo {i}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Add any additional observations, recommendations, or follow-up items..."
            rows={4}
            value={inspectionData.notes}
            onChange={(e) => setInspectionData({ ...inspectionData, notes: e.target.value })}
          />
        </CardContent>
      </Card>

      {/* Signature */}
      <Card>
        <CardHeader>
          <CardTitle>Digital Signature</CardTitle>
          <CardDescription>Manager/Owner signature required</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-32 bg-muted/20 rounded-lg border-dashed border-2 border-border flex items-center justify-center">
            <p className="text-muted-foreground">Signature pad would appear here</p>
          </div>
          <div className="mt-4 flex gap-2">
            <Button variant="outline">Clear</Button>
            <Button variant="outline">Save Signature</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 0:
        return renderVenueSection();
      case 1:
        return renderChecklistSection(kitchenItems, 'kitchenHygiene');
      case 2:
        return renderChecklistSection(storageItems, 'storageTemp');
      case 3:
        return renderChecklistSection([], 'documentation');
      case 4:
        return renderReviewSection();
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">New Food Safety Inspection</h1>
          <p className="text-muted-foreground">Complete the inspection checklist step by step</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSaveDraft} className="gap-2">
            <Save className="h-4 w-4" />
            Save Draft
          </Button>
          <Button variant="outline" onClick={() => onNavigate('dashboard')}>
            Exit
          </Button>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              {sections.map((section, index) => (
                <span
                  key={section.id}
                  className={`${index <= currentSection ? 'text-primary' : ''}`}
                >
                  {section.title}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <Button
              key={section.id}
              variant={index === currentSection ? 'default' : 'outline'}
              className="shrink-0 gap-2"
              onClick={() => setCurrentSection(index)}
            >
              <Icon className="h-4 w-4" />
              {section.title}
            </Button>
          );
        })}
      </div>

      {/* Current Section Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {(() => {
              const Icon = sections[currentSection].icon;
              return <Icon className="h-5 w-5" />;
            })()}
            {sections[currentSection].title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {renderCurrentSection()}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrev}
          disabled={currentSection === 0}
        >
          Previous
        </Button>
        <div className="flex gap-2">
          {currentSection === sections.length - 1 ? (
            <Button onClick={handleSubmit} className="gap-2">
              <Send className="h-4 w-4" />
              Submit Inspection
            </Button>
          ) : (
            <Button onClick={handleNext}>
              Next
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}