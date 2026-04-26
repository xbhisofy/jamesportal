import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Courses from "@/components/Courses";
import Products from "@/components/Products";
import LiveClasses from "@/components/LiveClasses";
import RecordedVideos from "@/components/RecordedVideos";
import YouTubeSection from "@/components/YouTubeSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Courses />
      <Products />
      <LiveClasses />
      <RecordedVideos />
      <YouTubeSection />
      <Footer />
    </div>
  );
};

export default Index;
