
'use client';

import { useParams, useRouter } from 'next/navigation';
import { hospitalsData } from '../page';
import { doctorsData } from '../../doctors/page';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  Globe, 
  Clock, 
  Star, 
  Heart, 
  ShieldCheck,
  Stethoscope
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function HospitalDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const hospitalId = params.hospitalId as string;

  const hospital = hospitalsData.find(h => h.id === hospitalId);
  const doctorsAtHospital = doctorsData.filter(d => d.hospitalId === hospitalId);

  if (!hospital) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <h2 className="text-2xl font-bold text-primary">Hospital Not Found</h2>
        <p className="text-muted-foreground">We couldn't find the facility you're looking for.</p>
        <Button onClick={() => router.push('/hospitals')}>Back to Directory</Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <Button 
        variant="ghost" 
        className="text-muted-foreground hover:text-primary -ml-2"
        onClick={() => router.back()}
      >
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Search
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Hospital Header & Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative h-80 w-full rounded-2xl overflow-hidden shadow-xl">
            <Image 
              src={hospital.image} 
              alt={hospital.name} 
              fill 
              className="object-cover" 
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <Badge className="mb-2 bg-primary/90 border-none">Main Facility</Badge>
              <h1 className="text-3xl font-bold">{hospital.name}</h1>
              <div className="flex items-center gap-4 mt-2 text-sm text-white/90">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {hospital.rating} ({hospital.reviews} Reviews)
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {hospital.location}
                </span>
              </div>
            </div>
          </div>

          <Card className="border-primary/5">
            <CardHeader>
              <CardTitle>About this Facility</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                {hospital.name} is a premier healthcare institution in Coimbatore, dedicated to providing 
                world-class medical services with state-of-the-art infrastructure. Known for its 
                compassionate care and clinical excellence, the hospital offers a wide range of 
                multi-specialty treatments.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">Contact</p>
                    <p className="text-sm font-semibold">{hospital.contact}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl">
                  <Globe className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">Website</p>
                    <p className="text-sm font-semibold">www.healthcare.in</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-sm">Primary Services</h4>
                <div className="flex flex-wrap gap-2">
                  {hospital.services.map((service) => (
                    <Badge key={service} variant="secondary" className="px-3 py-1">
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar: Doctors & Quick Actions */}
        <div className="space-y-6">
          <Card className="border-primary/10 shadow-lg">
            <CardHeader className="bg-primary/5 pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-primary" />
                Available Doctors
              </CardTitle>
              <CardDescription>
                Top specialists at this location
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 px-4">
              <div className="space-y-4">
                {doctorsAtHospital.length > 0 ? (
                  doctorsAtHospital.map((doctor) => (
                    <div key={doctor.id} className="flex items-center gap-3 p-3 border rounded-xl hover:bg-muted/30 transition-colors group">
                      <Image 
                        src={doctor.image} 
                        alt={doctor.name} 
                        width={48} 
                        height={48} 
                        className="rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-primary truncate">{doctor.name}</p>
                        <p className="text-[10px] text-muted-foreground">{doctor.specialty}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="h-2 w-2 fill-yellow-400 text-yellow-400" />
                          <span className="text-[10px] font-medium">{doctor.rating}</span>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" className="h-8 w-8 rounded-full p-0">
                        <ArrowLeft className="h-4 w-4 rotate-180" />
                      </Button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No individual doctor profiles listed for this facility yet.
                  </p>
                )}
              </div>
              <Button className="w-full mt-6 bg-primary" asChild>
                <Link href="/doctors">View Full Directory</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-accent/5 border-accent/20">
            <CardHeader>
              <CardTitle className="text-sm">Patient Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="text-3xl font-bold text-primary">{hospital.rating}</div>
                <div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className={`h-3 w-3 ${i <= Math.floor(hospital.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                    ))}
                  </div>
                  <p className="text-[10px] text-muted-foreground">Based on {hospital.reviews} ratings</p>
                </div>
              </div>
              <Button variant="outline" className="w-full text-xs">Write a Review</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
