import Hero from '@/components/Hero';
import SearchBar from '@/components/SearchBar';
import FeaturedProperties from '@/components/FeaturedProperties';
import AboutUs from '@/components/AboutUs';

export default function Home() {
  return (
    <>
      <Hero />
      <SearchBar />
      <FeaturedProperties />
      <AboutUs />
    </>
  );
}
