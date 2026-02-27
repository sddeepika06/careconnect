
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, MoreVertical, XCircle, RefreshCw, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const appointments = [
  {
    id: 1,
    doctor: "Dr. Sarah Mitchell",
    specialty: "Cardiologist",
    date: "May 15, 2024",
    time: "10:30 AM",
    location: "Grace Medical Center",
    status: "Upcoming",
    type: "In-Person",
    image: "https://picsum.photos/seed/doc2/100/100"
  },
  {
    id: 2,
    doctor: "Dr. Robert Chen",
    specialty: "General Physician",
    date: "May 22, 2024",
    time: "2:15 PM",
    location: "City Health Hospital",
    status: "Upcoming",
    type: "Telemedicine",
    image: "https://picsum.photos/seed/doc3/100/100"
  },
  {
    id: 3,
    doctor: "Dr. Emily Taylor",
    specialty: "Pediatrician",
    date: "April 10, 2024",
    time: "11:00 AM",
    location: "Pineview Clinic",
    status: "Completed",
    type: "In-Person",
    image: "https://picsum.photos/seed/doc4/100/100"
  }
];

export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Your Appointments</h1>
          <p className="text-muted-foreground">View and manage your scheduled health consultations.</p>
        </div>
        <Button className="bg-primary">Book New Appointment</Button>
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px] mb-8">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past Records</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {appointments.filter(a => a.status === "Upcoming").map((appt) => (
              <Card key={appt.id} className="overflow-hidden border-primary/5 hover:border-primary/20 transition-all shadow-sm">
                <CardHeader className="p-4 bg-muted/30 flex flex-row items-center justify-between">
                  <Badge variant={appt.type === "Telemedicine" ? "outline" : "secondary"} className="text-[10px] font-bold uppercase tracking-wider">
                    {appt.type}
                  </Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="flex items-center gap-2">
                        <RefreshCw className="h-4 w-4" /> Reschedule
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center gap-2 text-destructive">
                        <XCircle className="h-4 w-4" /> Cancel
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex gap-4 items-start mb-6">
                    <img src={appt.image} alt={appt.doctor} className="h-16 w-16 rounded-2xl object-cover shadow-sm" />
                    <div>
                      <h3 className="text-lg font-bold text-primary">{appt.doctor}</h3>
                      <p className="text-sm font-medium text-accent">{appt.specialty}</p>
                      <div className="flex items-center text-xs text-muted-foreground mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {appt.location}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 p-4 bg-background rounded-xl border border-muted/50">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Calendar className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Date</p>
                        <p className="text-sm font-semibold">{appt.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Time</p>
                        <p className="text-sm font-semibold">{appt.time}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <div className="px-6 pb-6 flex gap-2">
                   <Button className="flex-1 text-xs" variant="outline">Preparation Guide</Button>
                   <Button className="flex-1 text-xs bg-primary">Join Consultation</Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>History</CardTitle>
              <CardDescription>Records of your past medical visits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointments.filter(a => a.status === "Completed").map((appt) => (
                  <div key={appt.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-xl hover:bg-muted/30 transition-colors gap-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center text-primary font-bold">
                        {appt.doctor.split(' ').pop()?.[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-primary">{appt.doctor}</h4>
                        <p className="text-xs text-muted-foreground">{appt.specialty} • {appt.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Completed</Badge>
                      <Button variant="ghost" size="sm" className="text-primary text-xs flex items-center gap-1">
                        <FileText className="h-3 w-3" /> Report
                      </Button>
                      <Button variant="ghost" size="sm" className="text-primary text-xs">Re-book</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
