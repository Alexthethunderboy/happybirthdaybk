import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BentoGallery from "@/components/BentoGallery";
import MessageSection from "@/components/MessageSection";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import AudioPlayer from "@/components/AudioPlayer";
import StardustTrail from "@/components/StardustTrail";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-500 relative">
      <CustomCursor />
      <StardustTrail />
      <Header />
      <AudioPlayer />
      <Hero />
      <BentoGallery />
      <MessageSection />
      <Footer />
    </main>
  );
}
