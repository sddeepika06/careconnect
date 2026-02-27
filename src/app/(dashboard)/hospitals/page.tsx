
'use client';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Phone, Hospital as HospitalIcon, Star, Info } from 'lucide-react';
import Image from 'next/image';

const hospitals = [
  {
    id: 1,
    name: "Grace Medical Center",
    location: "450 Serenity Lane, Health City",
    contact: "(555) 012-3456",
    rating: 4.8,
    reviews: 120,
    services: ["Cardiology", "Emergency", "Maternity", "Pediatrics"],
    image: "https://picsum.photos/seed/hospital1/800/600",
  },
  {
    id: 2,
    name: "City Health General Hospital",
    location: "128 Metro Ave, Downtown",
    contact: "(555) 987-6543",
    rating: 4.5,
    reviews: 245,
    services: ["Emergency", "Surgery", "Oncology", "Radiology"],
    image: "https://picsum.photos/seed/hospital2/800/600",
  },
  {
    id: 3,
    name: "Pineview Wellness Clinic",
    location: "22 Forest Ridge, Northern District",
    contact: "(555) 444-5555",
    rating: 4.9,
    reviews: 89,
    services: ["Physiotherapy", "Wellness", "Nutrition", "Yoga Therapy"],
    image: "https://picsum.photos/seed/hospital3/800/600",
  }
];

export default function HospitalsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Hospital Directory</h1>
        <p className="text-muted-foreground">Find the best healthcare facilities near you.</p>
      </div>

      <div className="flex items-center max-w-xl relative">
        <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search by name, service, or location..." 
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-muted bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hospitals.map((hospital) => (
          <Card key={hospital.id} className="overflow-hidden hover:shadow-md transition-shadow flex flex-col group">
            <div className="relative h-48 w-full overflow-hidden">
              <Image 
                src={hospital.image} 
                alt={hospital.name} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-500" 
                data-ai-hint="hospital"
              />
            </div>
            <CardHeader className="p-4 pb-0">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg font-bold text-primary">{hospital.name}</CardTitle>
                <div className="flex items-center text-yellow-500 bg-yellow-50 px-2 py-0.5 rounded text-xs font-semibold">
                  <Star className="h-3 w-3 fill-current mr-1" />
                  {hospital.rating}
                </div>
              </div>
              <div className="flex items-center text-sm text-muted-foreground mt-1">
                <MapPin className="h-3 w-3 mr-1" />
                {hospital.location}
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-4 flex-1">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {hospital.services.map((service) => (
                    <Badge key={service} variant="secondary" className="text-[10px] font-medium px-2 py-0">
                      {service}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center text-sm">
                  <Phone className="h-3 w-3 mr-2 text-primary" />
                  <span className="text-muted-foreground">{hospital.contact}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 gap-2">
              <Button variant="outline" className="flex-1 text-xs">
                <Info className="h-3 w-3 mr-1" /> View Details
              </Button>
              <Button className="flex-1 text-xs bg-primary">
                Book Visit
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
