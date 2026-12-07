import { lazy, Suspense, useEffect, useState } from 'react';

import { Navbar } from './components/Navbar';
import { IntroCurtain } from './components/IntroCurtain';
import { HeroSection } from './components/HeroSection';
import { BookingBar, type BookingQuery } from './components/BookingBar';
import { IntroSection } from './components/IntroSection';
import { RoomsSection } from './components/RoomsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { SignatureExperienceSection } from './components/SignatureExperienceSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationSection } from './components/LocationSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import type { RoomCategory } from './data/hotelData';
import { ScrollTrigger } from './motion/gsapSetup';

// Lazy-load on-demand dialogs so initial page load stays lean
const RoomDetailModal = lazy(() =>
  import('./components/RoomDetailModal').then((m) => ({ default: m.RoomDetailModal }))
);
const BookingModal = lazy(() =>
  import('./components/BookingModal').then((m) => ({ default: m.BookingModal }))
);
const LegalPage = lazy(() =>
  import('./components/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const UnderDevelopmentPage = lazy(() =>
  import('./components/UnderDevelopmentPage').then((m) => ({
    default: m.UnderDevelopmentPage,
  }))
);

type SubPage =
  | 'privacy'
  | 'terms'
  | 'contact'
  | 'about'
  | 'rooms'
  | 'dining'
  | 'banquets'
  | 'spa-wellness'
  | 'travel-guide'
  | null;

const UNDER_DEV_TITLES: Record<
  'about' | 'rooms' | 'dining' | 'banquets' | 'spa-wellness' | 'travel-guide',
  string
> = {
  about: 'About Us',
  rooms: 'Rooms & Suites',
  dining: 'Dining',
  banquets: 'Banquets',
  'spa-wellness': 'Spa & Wellness',
  'travel-guide': 'Travel Guide',
};

function getPageFromPath(): SubPage {
  if (typeof window === 'undefined') return null;
  const p = window.location.pathname;
  if (p === '/privacy-policy') return 'privacy';
  if (p === '/terms-and-conditions') return 'terms';
  if (p === '/contact') return 'contact';
  if (p === '/about') return 'about';
  if (p === '/rooms') return 'rooms';
  if (p === '/dining') return 'dining';
  if (p === '/banquets') return 'banquets';
  if (p === '/spa-wellness') return 'spa-wellness';
  if (p === '/travel-guide') return 'travel-guide';
  return null;
}

export function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingQuery, setBookingQuery] = useState<BookingQuery | null>(null);
  const [enquirySubject, setEnquirySubject] = useState<string | undefined>(undefined);
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory | null>(null);
  const [activePage, setActivePage] = useState<SubPage>(getPageFromPath);

  useEffect(() => {
    const onPopState = () => setActivePage(getPageFromPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigatePage = (page: SubPage) => {
    setActivePage(page);
    const pathMap: Record<Exclude<SubPage, null>, string> = {
      privacy: '/privacy-policy',
      terms: '/terms-and-conditions',
      contact: '/contact',
      about: '/about',
      rooms: '/rooms',
      dining: '/dining',
      banquets: '/banquets',
      'spa-wellness': '/spa-wellness',
      'travel-guide': '/travel-guide',
    };
    const nextPath = page ? pathMap[page] : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  // Recalculate ScrollTrigger positions once web fonts & images settle
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh, { once: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }
    return () => {
      window.removeEventListener('load', refresh);
    };
  }, []);

  const openGeneralBooking = () => {
    setBookingQuery(null);
    setEnquirySubject(undefined);
    setBookingModalOpen(true);
  };

  const handleCheckAvailability = (query: BookingQuery) => {
    setBookingQuery(query);
    setEnquirySubject(undefined);
    setBookingModalOpen(true);
  };

  const handleBookRoom = (room: RoomCategory) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(today.getDate() + 2);
    const fmt = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
      ).padStart(2, '0')}`;

    setBookingQuery({
      checkIn: fmt(tomorrow),
      checkOut: fmt(dayAfter),
      guests: 2,
      rooms: 1,
      nights: 1,
      roomCategory: room.name,
    });
    setEnquirySubject(undefined);
    setBookingModalOpen(true);
  };

  const handleEnquireSubject = (subject: string) => {
    setBookingQuery(null);
    setEnquirySubject(subject);
    setBookingModalOpen(true);
  };

  const handleNavigate = (href: string) => {
    if (href === '#home' || href === '/') {
      navigatePage(null);
      return;
    }
    if (href === '#location' || href === '/contact') {
      navigatePage('contact');
      return;
    }
    const routeMap: Record<string, SubPage> = {
      '#about': 'about',
      '#rooms': 'rooms',
      '#dining': 'dining',
      '#banquets': 'banquets',
      '#spa-wellness': 'spa-wellness',
      '#travel-guide': 'travel-guide',
    };
    if (routeMap[href]) {
      navigatePage(routeMap[href]);
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#171717]">
      {activePage === null && <IntroCurtain />}
      <Navbar
        onBookNow={openGeneralBooking}
        onNavigate={handleNavigate}
        solidHeader={activePage !== null}
      />

      {activePage === 'contact' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <ContactPage onBackHome={() => navigatePage(null)} />
        </Suspense>
      ) : activePage === 'privacy' || activePage === 'terms' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <LegalPage
            docType={activePage}
            onBackHome={() => navigatePage(null)}
            onSwitchDoc={(doc) => navigatePage(doc)}
          />
        </Suspense>
      ) : activePage && activePage in UNDER_DEV_TITLES ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <UnderDevelopmentPage
            pageTitle={
              UNDER_DEV_TITLES[
                activePage as keyof typeof UNDER_DEV_TITLES
              ]
            }
            onBackHome={() => navigatePage(null)}
            onContact={() => navigatePage('contact')}
          />
        </Suspense>
      ) : (
        <main>
          <HeroSection />
          <BookingBar onCheckAvailability={handleCheckAvailability} />
          <IntroSection />
          <RoomsSection
            onSelectRoomDetails={(room) => setSelectedRoom(room)}
            onBookRoom={handleBookRoom}
          />
          <FacilitiesSection onEnquireFacility={handleEnquireSubject} />
          <SignatureExperienceSection onPlanStay={openGeneralBooking} />
          <GallerySection />
          <TestimonialsSection />
          <LocationSection
            onOpenContactEnquiry={() => navigatePage('contact')}
          />
          <FinalCtaSection
            onBookStay={openGeneralBooking}
            onContactUs={() => navigatePage('contact')}
          />
        </main>
      )}

      <Footer
        onSelectRoom={(room) => setSelectedRoom(room)}
        onOpenLegal={(doc) => navigatePage(doc)}
        onOpenEnquiry={() => navigatePage('contact')}
        onNavigate={handleNavigate}
      />

      <Suspense fallback={null}>
        {selectedRoom && (
          <RoomDetailModal
            room={selectedRoom}
            onClose={() => setSelectedRoom(null)}
            onBookRoom={handleBookRoom}
          />
        )}

        {bookingModalOpen && (
          <BookingModal
            isOpen={bookingModalOpen}
            initialQuery={bookingQuery}
            initialSubject={enquirySubject}
            onClose={() => setBookingModalOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
}

export default App;
