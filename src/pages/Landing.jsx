import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import HowItWorks from "../components/home/HowItWorks";
import InterviewModes from "../components/home/InterviewModes";
import FeedbackPreview from "../components/home/FeedbackPreview";
import FinalCTA from "../components/home/FinalCTA";
import Footer from "../components/layout/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#263339]">
      <Navbar />
      <Hero />
      <HowItWorks />
      <InterviewModes />
      <FeedbackPreview />
      <FinalCTA />
      <Footer />
    </div>
  );
}