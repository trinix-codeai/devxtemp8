import Hero from '../components/home/Hero';
import CountryGrid from '../components/home/CountryGrid';
import FeaturedHotels from '../components/home/FeaturedHotels';
import DealsSlider from '../components/home/DealsSlider';
import Testimonials from '../components/home/Testimonials';

const HomePage = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Hero />
            <CountryGrid />
            <FeaturedHotels />
            <DealsSlider />
            <Testimonials />
        </div>
    );
};

export default HomePage;
