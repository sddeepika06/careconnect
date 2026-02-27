
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  ArrowRight, 
  Plus, 
  MessageSquare,
  Activity,
  Heart
} from 'lucide-react';
import Link from 'next/link';

const upcomingAppointments = [
  {
    id: 1,
    doctor: "Dr. J.S. Bhuvaneswaran",
    specialty: "Cardiology",
    date: "May 15, 2024",
    time: "10:30 AM",
    location: "KG Hospital",
    image: "https://picsum.photos/seed/doc_jsb/100/100"
  },
  {
    id: 2,
    doctor: "Dr. Mathew Cherian",
    specialty: "Radiology",
    date: "May 22, 2024",
    time: "2:15 PM",
    location: "KMCH",
    image: "https://picsum.photos/seed/doc_mathew/100/100"
  }
];

export default function PatientDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Welcome Back</h1>
          <p className="text-muted-foreground">Manage your health interactions and appointments in Coimbatore.</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-primary" asChild>
            <Link href="/doctors">
              <Plus className="mr-2 h-4 w-4" /> Book Appointment
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary text-primary-foreground overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Symptom Checker
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-primary-foreground/80 text-sm mb-4">
              Feeling unwell? Describe your symptoms for a preliminary assessment and local recommendations.
            </p>
            <Button variant="secondary" className="w-full" asChild>
              <Link href="/symptoms">Try AI Assistant</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-accent/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="h-5 w-5 text-accent" />
              Next Appointment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold">
                15
              </div>
              <div>
                <p className="font-semibold">Dr. J.S. Bhuvaneswaran</p>
                <p className="text-xs text-muted-foreground">Cardiology • May 15</p>
              </div>
            </div>
            <Button variant="outline" className="w-full text-accent border-accent/20 hover:bg-accent/10" asChild>
              <Link href="/appointments">View Details</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2 text-primary">
              <Heart className="h-5 w-5" />
              Health Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               <div className="flex justify-between items-center text-sm">
                 <span className="text-muted-foreground">Blood Pressure</span>
                 <span className="font-medium">120/80 mmHg</span>
               </div>
               <div className="flex justify-between items-center text-sm">
                 <span className="text-muted-foreground">Heart Rate</span>
                 <span className="font-medium">72 bpm</span>
               </div>
               <div className="flex justify-between items-center text-sm">
                 <span className="text-muted-foreground">Body Weight</span>
                 <span className="font-medium">68 kg</span>
               </div>
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Upcoming Appointments</CardTitle>
              <CardDescription>You have 2 consultations scheduled</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary" asChild>
              <Link href="/appointments">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.map((appt) => (
              <div key={appt.id} className="flex items-start gap-4 p-4 border rounded-xl hover:bg-muted/30 transition-colors">
                <img src={appt.image} alt={appt.doctor} className="h-12 w-12 rounded-full object-cover" />
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between">
                    <h4 className="font-semibold text-primary">{appt.doctor}</h4>
                    <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full font-medium">In-Person</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{appt.specialty}</p>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="mr-1 h-3 w-3" /> {appt.date}
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="mr-1 h-3 w-3" /> {appt.time}
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <MapPin className="mr-1 h-3 w-3" /> {appt.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
            <CardDescription>Your medical files and test results</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             {[
               { title: "Blood Test Results", date: "April 28, 2024", type: "Laboratory" },
               { title: "Chest X-Ray", date: "April 15, 2024", type: "Radiology" },
               { title: "General Physical Exam", date: "March 12, 2024", type: "Checkup" },
             ].map((report, i) => (
               <div key={i} className="flex items-center justify-between p-3 border-b last:border-0">
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-muted rounded-lg">
                     <MessageSquare className="h-4 w-4 text-primary" />
                   </div>
                   <div>
                     <p className="text-sm font-medium">{report.title}</p>
                     <p className="text-xs text-muted-foreground">{report.date} • {report.type}</p>
                   </div>
                 </div>
                 <Button variant="ghost" size="sm" className="text-xs">Download</Button>
               </div>
             ))}
             <Button className="w-full mt-4" variant="outline">View Full History</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
