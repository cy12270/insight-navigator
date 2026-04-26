
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap, Database, BrainCircuit, Activity } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#13072C]">
      {/* Header */}
      <header className="px-6 h-20 flex items-center justify-between border-b border-white/5 backdrop-blur-lg fixed top-0 w-full z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            Insight Navigator
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <Link href="#" className="hover:text-accent transition-colors">Platform</Link>
          <Link href="#" className="hover:text-accent transition-colors">Solutions</Link>
          <Link href="#" className="hover:text-accent transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-accent transition-colors">Pricing</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-white/80">Log in</Button>
          <Button asChild className="bg-accent hover:bg-accent/90 text-white">
            <Link href="/dashboard">Get Started <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
      </header>

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="py-24 px-6 relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] -z-10" />
          
          <div className="max-w-6xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-semibold">
              <Zap className="w-3 h-3" /> Now powered by Gemini 2.0 Flash
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight">
              Navigate your knowledge with <span className="text-accent">AI Precision</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Securely upload documents and chat with an intelligent assistant that knows your private data inside out. Built for sophisticated document analytics and rapid insight discovery.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="h-14 px-8 bg-accent hover:bg-accent/90 text-lg">
                <Link href="/dashboard">Launch Platform</Link>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 border-white/10 hover:bg-white/5 text-lg">
                View Demo
              </Button>
            </div>
          </div>

          <div className="mt-20 max-w-5xl mx-auto relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-[#13072C] to-transparent z-10" />
            <div className="relative rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-accent/10">
              <Image 
                src="https://picsum.photos/seed/analytics1/1200/800" 
                alt="Dashboard Preview" 
                width={1200} 
                height={800}
                className="w-full h-auto opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                data-ai-hint="abstract data"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-6 bg-[#0E0520]/50 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-white">Private & Secure</h3>
                <p className="text-white/60 leading-relaxed">
                  Your documents are encrypted and stored in your private vault. Our AI models process data without compromising your confidentiality.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Database className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-white">Semantic Knowledge</h3>
                <p className="text-white/60 leading-relaxed">
                  Leveraging advanced RAG (Retrieval Augmented Generation) to ensure the AI only answers based on your specific document context.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-white">Instant Insights</h3>
                <p className="text-white/60 leading-relaxed">
                  Generate document summaries or section-specific deep dives in seconds. Transform thousands of pages into actionable bullet points.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/5 text-center text-white/40 text-sm">
        <p>&copy; 2024 Insight Navigator. Designed for modern data intelligence.</p>
      </footer>
    </div>
  );
}
