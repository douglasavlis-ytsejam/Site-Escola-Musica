import {useState, useEffect} from 'react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {CoursesSection} from './components/CoursesSection';
import {MethodologySection} from './components/MethodologySection';
import {StructureSection} from './components/StructureSection';
import {BandPracticeSection} from './components/BandPracticeSection';
import {RecitalsSection} from './components/RecitalsSection';
import {GallerySection} from './components/GallerySection';
import {FacultySection} from './components/FacultySection';
import {ContactSection} from './components/ContactSection';
import {FaqSection} from './components/FaqSection';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';

export default function App() {
  const [preselectedCourse, setPreselectedCourse] = useState<string>('Guitarra');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const scrollToContact = (courseName?: string) => {
    if (courseName) {
      setPreselectedCourse(courseName);
    }
    const target = document.getElementById('contato');
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header />

      <main className="flex-1">
        <HeroSection onScheduleTrial={() => scrollToContact()} />
        <AboutSection />
        <CoursesSection onSelectCourseForContact={(course) => scrollToContact(course)} />
        <MethodologySection />
        <StructureSection />
        <BandPracticeSection onJoinBandPractice={() => scrollToContact('Prática de Bandas')} />
        <RecitalsSection />
        <GallerySection />
        <FacultySection />
        <ContactSection preselectedCourse={preselectedCourse} />
        <FaqSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
