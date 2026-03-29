import AboutUs from '@/components/AboutUs';

export default function AboutPage() {
  return (
    <main>
      <div style={{ paddingTop: '100px', paddingBottom: '20px', backgroundColor: 'var(--off-white)' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '3rem', color: 'var(--navy)', textAlign: 'center' }}>
            About Company
          </h1>
        </div>
      </div>
      <AboutUs />
    </main>
  );
}
