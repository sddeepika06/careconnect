import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Heart, Shield, Bot, Calendar, Users, Hospital } from 'lucide-react';
import { SymptomChatbotWidget } from '@/components/SymptomChatbotWidget';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="/">
          <Heart className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary">CareConnect</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/login">
            Login
          </Link>
          <Button asChild size="sm" variant="default" className="bg-primary">
            <Link href="/register">Join Now</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-background">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px] items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-primary">
                    Your Health, Seamlessly Connected.
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Experience secure telemedicine, AI-powered symptom analysis, and easy appointment management—all in one place.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="px-8 bg-primary">
                    <Link href="/register">Get Started</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="px-8">
                    <Link href="/login">Patient Portal</Link>
                  </Button>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4">
                  <div className="flex items-center gap-1">
                    <Shield className="h-4 w-4 text-accent" />
                    Secure & Private
                  </div>
                  <div className="flex items-center gap-1">
                    <Bot className="h-4 w-4 text-accent" />
                    AI-Powered Insights
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <Image
                  alt="Telemedicine Dashboard"
                  className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last border shadow-xl"
                  height="400"
                  src="https://picsum.photos/seed/hero/800/600"
                  width="800"
                  data-ai-hint="medical dashboard"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <div className="space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">Complete Health Management</h2>
              <p className="max-w-[900px] text-muted-foreground mx-auto text-lg md:text-xl">
                Our platform provides everything you need to manage your health interactions with ease and security.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "AI Symptom Checker",
                  desc: "Get preliminary health assessments powered by advanced AI.",
                  icon: Bot,
                },
                {
                  title: "Doctor Directory",
                  desc: "Search for specialists by specialty, availability, and location.",
                  icon: Users,
                },
                {
                  title: "Hospital Finder",
                  desc: "Access a comprehensive list of hospitals and clinics near you.",
                  icon: Hospital,
                },
                {
                  title: "Instant Booking",
                  desc: "Schedule appointments with your favorite doctors in seconds.",
                  icon: Calendar,
                },
                {
                  title: "Secure Records",
                  desc: "Manage your health history and appointments in a secure environment.",
                  icon: Shield,
                },
                {
                  title: "Portal Access",
                  desc: "Log in from any device to keep track of your health on the go.",
                  icon: Heart,
                },
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center space-y-4 p-6 border rounded-2xl bg-background/50 hover:bg-white hover:shadow-lg transition-all">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Chatbot Widget */}
      <SymptomChatbotWidget />

      {/* Footer */}
      <footer className="border-t py-8 bg-background">
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            <span className="font-bold text-primary">CareConnect</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 CareConnect Inc. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link className="text-xs hover:underline underline-offset-4 text-muted-foreground" href="#">
              Terms of Service
            </Link>
            <Link className="text-xs hover:underline underline-offset-4 text-muted-foreground" href="#">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
