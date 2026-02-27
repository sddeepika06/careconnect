
'use client';

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Phone, Star, Info } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const hospitalsData = [
  {
    id: 1,
    name: "KG Hospital & Post Graduate Medical Institute",
    location: "Government Arts College Road, Coimbatore",
    contact: "+91 422 221 2121",
    rating: 4.8,
    reviews: 1205,
    services: ["Cardiology", "Emergency", "Neurology", "Gastroenterology"],
    image: PlaceHolderImages.find(img => img.id === 'hospital-1')?.imageUrl || "https://picsum.photos/seed/hospital1/800/600",
    imageHint: "hospital building"
  },
  {
    id: 2,
    name: "Kovai Medical Center and Hospital (KMCH)",
    location: "Avinashi Road, Coimbatore",
    contact: "+91 422 432 3333",
    rating: 4.7,
    reviews: 2450,
    services: ["Oncology", "Organ Transplant", "Emergency", "Radiology"],
    image: PlaceHolderImages.find(img => img.id === 'hospital-2')?.imageUrl || "https://picsum.photos/seed/hospital2/800/600",
    imageHint: "medical center"
  },
  {
    id: 3,
    name: "PSG Hospitals",
    location: "Avinashi Road, Peelamedu, Coimbatore",
    contact: "+91 422 257 0170",
    rating: 4.6,
    reviews: 1890,
    services: ["General Medicine", "Pediatrics", "Surgery", "Research"],
    image: PlaceHolderImages.find(img => img.id === 'hospital-3')?.imageUrl || "https://picsum.photos/seed/hospital3/800/600",
    imageHint: "pediatric clinic"
  },
  {
    id: 4,
    name: "Sri Ramakrishna Hospital",
    location: "Sarojini Naidu Road, Siddhapudur, Coimbatore",
    contact: "+91 422 450 0000",
    rating: 4.9,
    reviews: 3200,
    services: ["Wellness", "Diagnostics", "Maternity", "Critical Care"],
    image: PlaceHolderImages.find(img => img.id === 'hospital-1')?.imageUrl || "https://picsum.photos/seed/hospital4/800/600",
    imageHint: "modern hospital"
  }
];

export default function HospitalsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHospitals = hospitalsData.filter(h => 
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.services.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Hospitals in Coimbatore</h1>
        <p className="text-muted-foreground">Find and book visits at leading healthcare facilities in the city.</p>
      </div>

      <div className="flex items-center max-w-xl relative">
        <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search by hospital name, service, or location..." 
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-muted bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHospitals.map((hospital) => (
          <Card key={hospital.id} className="overflow-hidden hover:shadow-md transition-shadow flex flex-col group">
            <div className="relative h-48 w-full overflow-hidden">
              <Image 
                src={hospital.image} 
                alt={hospital.name} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-500" 
                data-ai-hint={hospital.imageHint}
              />
            </div>
            <CardHeader className="p-4 pb-0">
              <div className="flex justify-between items-start gap-2">
                <CardTitle className="text-lg font-bold text-primary leading-tight">{hospital.name}</CardTitle>
                <div className="flex items-center text-yellow-500 bg-yellow-50 px-2 py-0.5 rounded text-xs font-semibold shrink-0">
                  <Star className="h-3 w-3 fill-current mr-1" />
                  {hospital.rating}
                </div>
              </div>
              <div className="flex items-center text-sm text-muted-foreground mt-2">
                <MapPin className="h-3 w-3 mr-1 shrink-0" />
                <span className="truncate">{hospital.location}</span>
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
                  <Phone className="h-3 w-3 mr-2 text-primary shrink-0" />
                  <span className="text-muted-foreground">{hospital.contact}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 gap-2">
              <Button variant="outline" className="flex-1 text-xs">
                <Info className="h-3 w-3 mr-1" /> Details
              </Button>
              <Button className="flex-1 text-xs bg-primary">
                Book Visit
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {filteredHospitals.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No hospitals found matching your search.</p>
        </div>
      )}
    </div>
  );
}
