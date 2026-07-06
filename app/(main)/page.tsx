import HeroSection from '@/components/landing/HeroSection';
import FeatureBar from '@/components/landing/FeatureBar';
import ServicesSection from '@/components/landing/ServicesSection';
import StepsSection from '@/components/landing/StepsSection';
import ReviewsSection from '@/components/landing/ReviewsSection';
import BlogsSection from '@/components/landing/BlogsSection';
import { cn } from '@/src/lib/utils';

export default function HomePage() {
    return (
        <div className="w-full flex flex-col">
            <HeroSection />
            <FeatureBar />
            <ServicesSection />
            <div className='bg-[linear-gradient(210.98deg,rgba(153,202,255,0.5)_0%,rgba(255,255,255,0.5)_44.43%)]'>
                <StepsSection />
                <ReviewsSection />
                <BlogsSection />
            </div>
        </div>
    );
}
