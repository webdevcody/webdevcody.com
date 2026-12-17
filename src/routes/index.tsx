import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/landing/about";
import FeaturedCourses from "@/components/landing/featured-courses";
import FeaturedProducts from "@/components/landing/featured-products";
import HeroSection from "@/components/landing/hero-section";
import LatestVideo from "@/components/landing/latest-video";
import NewsletterCTA from "@/components/landing/newsletter-cta";
import VideoSuggestionCTA from "@/components/landing/video-suggestion-cta";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <NewsletterCTA />
      <FeaturedProducts />
      <FeaturedCourses />
      <LatestVideo />
      <AboutSection />
      <VideoSuggestionCTA />
    </div>
  );
}
