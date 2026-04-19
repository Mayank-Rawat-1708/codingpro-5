"use client";
import { AuthProvider }       from "@/context/AuthContext";
import Navbar                 from "@/components/Navbar";
import Hero, { ProgramsSection } from "@/components/Hero";
import CurriculumExplorer     from "@/components/CurriculumExplorer";
import { RecognitionBar, Features, AITools, Mentors } from "@/components/Sections";
import { Testimonials, FAQ, CTABanner, Footer }        from "@/components/Bottom";

export default function Home() {
  return (
    <AuthProvider>
      <Navbar />
      <Hero />
      <RecognitionBar />
      <ProgramsSection />
      <Features />
      <hr className="divider" />
      <CurriculumExplorer />
      <AITools />
      <Mentors />
      <hr className="divider" />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </AuthProvider>
  );
}
