
'use client';

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Star, Clock, Calendar, Heart, ShieldCheck, MapPin } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';

export const doctorsData = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    specialty: "Cardiologist",
    hospitalId: "kg-hospital",
    hospitalName: "KG Hospital",
    rating: 4.9,
    reviews: 156,
    availability: "Next available: Tomorrow, 9:00 AM",
    image: "https://picsum.photos/seed/doc2/400/400",
    experience: "12 Years",
    bio: "Specializing in interventional cardiology with a focus on preventive care and patient education."
  },
  {
    id: 2,
    name: "Dr. Robert Chen",
    specialty: "General Physician",
    hospitalId: "kmch",
    hospitalName: "KMCH",
    rating: 4.7,
    reviews: 210,
    availability: "Next available: Today, 3:30 PM",
    image: "https://picsum.photos/seed/doc3/400/400",
    experience: "8 Years",
    bio: "Passionate about holistic healthcare and family medicine for patients of all ages."
  },
  {
    id: 3,
    name: "Dr. Emily Taylor",
    specialty: "Pediatrician",
    hospitalId: "psg-hospitals",
    hospitalName: "PSG Hospitals",
    rating: 5.0,
    reviews: 94,
    availability: "Next available: Mon, May 20",
    image: "https://picsum.photos/seed/doc4/400/400",
    experience: "15 Years",
    bio: "Expert in childhood developmental health and pediatric nutrition."
  }
];

const specialties = ["All", "Cardiology", "Dermatology", "General Medicine", "Neurology", "Pediatrics", "Surgery"];

export default function DoctorsPage() {
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const filteredDoctors = doctorsData.filter(d => 
    selectedSpecialty === "All" || d.specialty.includes(selectedSpecialty)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Find a Specialist</h1>
        <p className="text-muted-foreground">Book appointments with top-rated healthcare professionals in Coimbatore.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search by name, hospital, or keywords..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-muted bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {specialties.map((s) => (
            <Button
              key={s}
              variant={selectedSpecialty === s ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedSpecialty(s)}
              className={selectedSpecialty === s ? "bg-primary" : "text-muted-foreground"}
            >
              {s}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="overflow-hidden group hover:border-primary/20 transition-all border-primary/5">
            <div className="flex flex-col sm:flex-row">
              <div className="relative w-full sm:w-48 h-48 sm:h-auto overflow-hidden">
                 <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                 />
                 <div className="absolute top-2 right-2">
                    <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/50 backdrop-blur rounded-full text-muted-foreground hover:text-red-500">
                      <Heart className="h-4 w-4" />
                    </Button>
                 </div>
              </div>
              <div className="flex-1 p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-primary">{doctor.name}</h3>
                    <p className="text-sm font-medium text-accent">{doctor.specialty}</p>
                  </div>
                  <div className="flex items-center text-yellow-500 bg-yellow-50 px-2 py-0.5 rounded text-xs font-semibold">
                    <Star className="h-3 w-3 fill-current mr-1" />
                    {doctor.rating} ({doctor.reviews})
                  </div>
                </div>
                
                <Link href={`/hospitals/${doctor.hospitalId}`} className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline">
                  <MapPin className="h-3 w-3 mr-1" />
                  {doctor.hospitalName}
                </Link>

                <p className="text-sm text-muted-foreground line-clamp-2">
                  {doctor.bio}
                </p>

                <div className="flex flex-wrap gap-4 text-xs font-medium text-muted-foreground pt-1">
                  <div className="flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-primary" />
                    {doctor.experience} Exp.
                  </div>
                  <div className="flex items-center gap-1 text-primary">
                    <Clock className="h-3 w-3" />
                    {doctor.availability}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button className="flex-1 bg-primary">Book Now</Button>
                  <Button variant="outline" className="flex-1">View Profile</Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
