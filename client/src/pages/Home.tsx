import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ArrowRight, Users, Shield, Award, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/modern_university_students_collaborating_in_a_bright_campus_atrium.png";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background opacity-60"></div>
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20">
                🚀 The Future of Internships
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                Connect. Learn. <br />
                <span className="text-primary">Build Your Future.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-[600px] leading-relaxed">
                UniPlace is the central hub for university projects and internships. Bridging the gap between academic theory and real-world practice.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-1" asChild>
                  <Link href="/register">Get Started Now</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base border-primary/20 hover:bg-primary/5" asChild>
                  <Link href="/student">Browse Projects</Link>
                </Button>
              </div>
            </div>
            <div className="flex-1 relative w-full max-w-[600px]">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur-3xl opacity-20 animate-pulse"></div>
              <img 
                src={heroImage} 
                alt="Students collaborating" 
                className="relative rounded-2xl shadow-2xl border border-white/10 w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Why UniPlace?</h2>
            <p className="text-muted-foreground text-lg">We solve the disconnect between students needing experience and projects needing talent.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Scattered Info", desc: "No more digging through endless emails to find opportunities.", icon: Lightbulb },
              { title: "Missed Deadlines", desc: "Centralized tracking ensures you never miss a submission date.", icon: Award },
              { title: "Lack of Feedback", desc: "Direct communication channels with mentors and supervisors.", icon: Users },
              { title: "Verification", desc: "Official academic records of your project contributions.", icon: Shield },
            ].map((item, i) => (
              <Card key={i} className="border-none shadow-md hover:shadow-lg transition-all hover:-translate-y-1 bg-background">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
             <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                   <div className="bg-primary/5 p-6 rounded-2xl h-40 flex flex-col justify-center items-center text-center border border-primary/10">
                      <h3 className="font-bold text-3xl text-primary">500+</h3>
                      <p className="text-sm text-muted-foreground">Active Projects</p>
                   </div>
                   <div className="bg-muted p-6 rounded-2xl h-40 flex flex-col justify-center items-center text-center">
                      <h3 className="font-bold text-3xl">1200+</h3>
                      <p className="text-sm text-muted-foreground">Students Placed</p>
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="bg-muted p-6 rounded-2xl h-40 flex flex-col justify-center items-center text-center">
                      <h3 className="font-bold text-3xl">50+</h3>
                      <p className="text-sm text-muted-foreground">Partner Companies</p>
                   </div>
                   <div className="bg-primary/5 p-6 rounded-2xl h-40 flex flex-col justify-center items-center text-center border border-primary/10">
                      <h3 className="font-bold text-3xl text-primary">98%</h3>
                      <p className="text-sm text-muted-foreground">Success Rate</p>
                   </div>
                </div>
             </div>
             <div className="flex-1 space-y-8">
                <h2 className="text-3xl md:text-4xl font-bold">Built for Academic Excellence</h2>
                <ul className="space-y-4">
                  {[
                    "Streamlined application process for all parties",
                    "Real-time progress tracking and reporting",
                    "Integrated communication tools",
                    "Automated certificate generation"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button size="lg" variant="ghost" className="group">
                  Learn more about features <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
             </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Who is UniPlace for?</h2>
            <p className="text-primary-foreground/80 text-lg">Tailored experiences for every stakeholder in the ecosystem.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { role: "Students", desc: "Find internships, manage projects, and build your portfolio." },
              { role: "Teachers", desc: "Create projects, mentor students, and track academic progress." },
              { role: "Administrators", desc: "Oversee the entire process, generate reports, and manage data." }
            ].map((item, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:bg-white/20 transition-colors">
                <h3 className="text-2xl font-bold mb-4">{item.role}</h3>
                <p className="text-white/80 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
