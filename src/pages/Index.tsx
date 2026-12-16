import { Link } from "react-router-dom";
import { ArrowRight, Brain, Video, Upload, BarChart3, Clock, Sparkles, Layers, GraduationCap, BookOpen, Zap } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Brain, title: "AI Lecture Notes Generator", desc: "Auto-summarized notes from every uploaded lecture." },
  { icon: Video, title: "Smart Video Learning", desc: "Watch, learn, and revise with intelligent timestamps." },
  { icon: Upload, title: "Teacher Upload System", desc: "One-click uploads with class, section & semester." },
  { icon: BarChart3, title: "Student Progress Tracking", desc: "Track every lecture watched and milestone reached." },
];

const steps = [
  { icon: Upload, title: "Teacher uploads", desc: "Upload a lecture or notes with subject metadata." },
  { icon: Sparkles, title: "AI generates", desc: "Summary, key points and important questions in seconds." },
  { icon: GraduationCap, title: "Students learn", desc: "Instant access from any device, fully synced." },
];

const benefits = [
  { icon: Clock, title: "Saves time", desc: "Reduce note-taking by 80%." },
  { icon: Zap, title: "Improves learning", desc: "AI distills the essential." },
  { icon: BookOpen, title: "Smart revision", desc: "Key questions on tap." },
  { icon: Layers, title: "Centralized", desc: "One platform, every class." },
];

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section id="home" className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-primary opacity-20 blur-[120px] animate-pulse-glow pointer-events-none" />

        <div className="container relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-muted-foreground mb-8 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              AI-powered learning, redefined
            </div>
            <h1 className="font-display text-7xl md:text-9xl font-bold tracking-tighter animate-fade-in-up">
              CLASS<span className="text-gradient">x</span>
            </h1>
            <p className="text-2xl md:text-4xl font-display font-medium text-gradient mt-4 animate-fade-in-up delay-100">
              Define the Future
            </p>
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto animate-fade-in-up delay-200">
              AI-powered learning for students and teachers. Upload, summarize, and master every lecture — in one beautifully simple platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10 animate-fade-in-up delay-300">
              <Link to="/login/student">
                <Button size="lg" className="bg-gradient-primary border-0 shadow-elegant hover:scale-105 transition-transform px-8">
                  Student Login <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/login/teacher">
                <Button size="lg" variant="outline" className="glass hover:bg-secondary px-8">
                  Teacher Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="container py-24">
        <ScrollReveal className="text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-primary mb-3">About</p>
          <h2 className="text-4xl md:text-5xl font-bold">Bridging classrooms with <span className="text-gradient">AI-powered learning</span></h2>
          <p className="text-muted-foreground mt-5 text-lg">
            CLASSx connects teachers and students through intelligent content automation — turning every lecture into a structured, searchable, AI-enhanced learning experience.
          </p>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {[
            { icon: GraduationCap, title: "For students", desc: "Instant notes, key questions, and progress tracking." },
            { icon: Brain, title: "AI inside", desc: "Smart summaries that respect your time." },
            { icon: Layers, title: "For teachers", desc: "Upload once. Reach every class instantly." },
          ].map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 100}>
              <div className="glass rounded-2xl p-7 h-full hover:shadow-elegant transition-all hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                  <c.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-xl">{c.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{c.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="container py-24">
        <ScrollReveal className="text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-primary mb-3">Features</p>
          <h2 className="text-4xl md:text-5xl font-bold">Everything you need, <span className="text-gradient">nothing you don't</span></h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 80}>
              <div className="glass rounded-2xl p-6 h-full hover:shadow-elegant hover:-translate-y-1 transition-all group">
                <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-gradient-primary transition-colors">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{f.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="container py-24">
        <ScrollReveal className="text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-primary mb-3">How it works</p>
          <h2 className="text-4xl md:text-5xl font-bold">From upload to mastery in <span className="text-gradient">seconds</span></h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-5 mt-14 relative">
          {steps.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 120}>
              <div className="glass rounded-2xl p-7 h-full relative">
                <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center font-bold shadow-elegant">
                  {i + 1}
                </div>
                <s.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold text-xl">{s.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="container py-24">
        <ScrollReveal className="text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-primary mb-3">Benefits</p>
          <h2 className="text-4xl md:text-5xl font-bold">Built for outcomes</h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {benefits.map((b, i) => (
            <ScrollReveal key={b.title} delay={i * 80}>
              <div className="glass rounded-2xl p-6 text-center hover:shadow-elegant transition">
                <b.icon className="w-7 h-7 text-primary mx-auto mb-3" />
                <h3 className="font-semibold">{b.title}</h3>
                <p className="text-muted-foreground mt-1 text-sm">{b.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
