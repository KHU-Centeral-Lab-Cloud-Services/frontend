import HeroSection from '@/components/landing/HeroSection';
import FeatureBar from '@/components/landing/FeatureBar';
import ServicesSection from '@/components/landing/ServicesSection';
import StepsSection from '@/components/landing/StepsSection';
import ReviewsSection from '@/components/landing/ReviewsSection';
import BlogsSection from '@/components/landing/BlogsSection';

export default function HomePage() {
    return (
        <div className="w-full flex flex-col">
            <HeroSection />
            <FeatureBar />
            <ServicesSection />
            <StepsSection />
            <ReviewsSection />
            <BlogsSection />
        </div>
    );
}
