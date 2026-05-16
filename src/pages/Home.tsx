import HeroSection from '../components/home/HeroSection';
import DiscoverSection from '../components/home/DiscoverSection';
import RoomsSection from '../components/home/RoomsSection';
import PackagesSection from '../components/home/PackagesSection';

export default function Home() {
  return (
    <div className="w-full bg-resort-sand flex flex-col pt-0">
      <HeroSection />
      <DiscoverSection />
      <RoomsSection />
      <PackagesSection />
    </div>
  );
}
