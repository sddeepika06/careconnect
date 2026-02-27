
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
    name: "Dr. J.S. Bhuvaneswaran",
    specialty: "Cardiologist",
    hospitalId: "kg-hospital",
    hospitalName: "KG Hospital",
    rating: 4.9,
    reviews: 512,
    availability: "Next available: Tomorrow, 10:00 AM",
    image: "https://picsum.photos/seed/doc_jsb/400/400",
    experience: "25+ Years",
    bio: "A renowned Interventional Cardiologist in Coimbatore, specializing in complex coronary interventions and preventive cardiology at KG Hospital."
  },
  {
    id: 2,
    name: "Dr. Mathew Cherian",
    specialty: "Interventional Radiologist",
    hospitalId: "kmch",
    hospitalName: "KMCH",
    rating: 4.8,
    reviews: 320,
    availability: "Next available: Today, 4:00 PM",
    image: "https://picsum.photos/seed/doc_mathew/400/400",
    experience: "20+ Years",
    bio: "Head of Radiology at KMCH, internationally recognized for pioneering work in vascular and interventional radiology."
  },
  {
    id: 3,
    name: "Dr. P. Guhan",
    specialty: "Medical Oncologist",
    hospitalId: "sri-ramakrishna",
    hospitalName: "Sri Ramakrishna Hospital",
    rating: 5.0,
    reviews: 445,
    availability: "Next available: Wed, May 22",
    image: "https://picsum.photos/seed/doc_guhan/400/400",
    experience: "22 Years",
    bio: "Director of Sri Ramakrishna Institute of Oncology and Research, leading cancer care and research in the region."
  },
  {
    id: 4,
    name: "Dr. S. Ramalingam",
    specialty: "Orthopedic Surgeon",
    hospitalId: "psg-hospitals",
    hospitalName: "PSG Hospitals",
    rating: 4.7,
    reviews: 215,
    availability: "Next available: Mon, May 20",
    image: "https://picsum.photos/seed/doc_psg/400/400",
    experience: "18 Years",
    bio: "Specializing in joint replacement and trauma surgery, dedicated to providing advanced orthopedic care at PSG Institute."
  }
];

const specialties = ["All", "Cardiology", "Radiology", "Oncology", "Orthopaedics", "General Medicine"];

export default function DoctorsPage() {
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const filteredDoctors = doctorsData.filter(d => 
    selectedSpecialty === "All" || d.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Find a Specialist</h1>
        <p className="text-muted-foreground">Book appointments with Coimbatore's leading healthcare professionals.</p>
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
