import { lazy, Suspense, useEffect, useState } from 'react';

import { Navbar } from './components/layout/Navbar';
import { IntroCurtain } from './components/layout/IntroCurtain';
import { Footer } from './components/layout/Footer';
import { BookingBar, type BookingQuery } from './components/shared/BookingBar';
import { FloatingContact } from './components/shared/FloatingContact';

import { HeroSection } from './sections/home/HeroSection';
import { IntroSection } from './sections/home/IntroSection';
import { RoomsSection } from './sections/home/RoomsSection';
import { FacilitiesSection } from './sections/home/FacilitiesSection';
import { SignatureExperienceSection } from './sections/home/SignatureExperienceSection';
import { GallerySection } from './sections/home/GallerySection';
import { TestimonialsSection } from './sections/home/TestimonialsSection';
import { LocationSection } from './sections/home/LocationSection';
import { FinalCtaSection } from './sections/home/FinalCtaSection';

import type { RoomCategory } from './data/hotelData';
import { ScrollTrigger } from './motion/gsapSetup';

// Lazy-load secondary pages & on-demand dialogs
const RoomDetailModal = lazy(() =>
  import('./components/shared/RoomDetailModal').then((m) => ({
    default: m.RoomDetailModal,
  }))
);
const BookingModal = lazy(() =>
  import('./components/shared/BookingModal').then((m) => ({
    default: m.BookingModal,
  }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const RoomsSuitesPage = lazy(() =>
  import('./pages/RoomsSuitesPage').then((m) => ({
    default: m.RoomsSuitesPage,
  }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const DiningPage = lazy(() =>
  import('./pages/DiningPage').then((m) => ({ default: m.DiningPage }))
);
const BanquetsPage = lazy(() =>
  import('./pages/BanquetsPage').then((m) => ({ default: m.BanquetsPage }))
);
const TravelGuidePage = lazy(() =>
  import('./pages/TravelGuidePage').then((m) => ({
    default: m.TravelGuidePage,
  }))
);
const SpaWellnessPage = lazy(() =>
  import('./pages/SpaWellnessPage').then((m) => ({
    default: m.SpaWellnessPage,
  }))
);

type SubPage =
  | 'privacy'
  | 'terms'
  | 'cancellation'
  | 'contact'
  | 'about'
  | 'rooms'
  | 'dining'
  | 'banquets'
  | 'spa-wellness'
  | 'travel-guide'
  | null;

const PAGE_META: Record<
  'home' | Exclude<SubPage, null>,
  { title: string; description: string }
> = {
  home: {
    title: 'Hotel Anju Shree — Experience Comfort. Discover Hospitality.',
    description:
      'Welcome to Hotel Anju Shree, Ujjain — where warm Indian hospitality, thoughtful comfort, refined dining, and memorable guest experiences come together.',
  },
  rooms: {
    title: 'Rooms & Suites — Hotel Anju Shree, Ujjain',
    description:
      'Explore luxury Rooms & Suites at Hotel Anju Shree, Ujjain — from Deluxe and Executive Rooms to the Presidential Suite.',
  },
  about: {
    title: 'About Us — Hotel Anju Shree, Ujjain',
    description:
      'Discover the hospitality philosophy, spaces and thoughtful experiences that define Hotel Anju Shree.',
  },
  dining: {
    title: 'Dining & Fine Dining — Hotel Anju Shree, Ujjain',
    description:
      'Savor multi-cuisine dining at Reshmie Restaurant and evening conversations at The Sapphire Lounge at Hotel Anju Shree.',
  },
  banquets: {
    title: 'Banquets & Events — Hotel Anju Shree, Ujjain',
    description:
      'Host grand weddings, receptions and corporate gatherings across Jal-Tarang Lawn, Mridang Hall, Sitar Hall, Sarangi Hall and Veena Hall.',
  },
  'travel-guide': {
    title: 'Ujjain Travel Guide — Hotel Anju Shree',
    description:
      'Explore Mahakaleshwar Temple, Mahakal Mahalok, Ram Ghat and the heritage landmarks of Ujjain with Hotel Anju Shree as your stay.',
  },
  'spa-wellness': {
    title: 'Spa & Wellness — Hotel Anju Shree, Ujjain',
    description:
      'Return to yourself at Hotel Anju Shree’s serene wellness sanctuary in Ujjain.',
  },
  contact: {
    title: 'Contact Us — Hotel Anju Shree, Ujjain',
    description:
      'Get in touch with Hotel Anju Shree for room reservations, banquets, dining and guest enquiries.',
  },
  privacy: {
    title: 'Privacy Policy — Hotel Anju Shree',
    description: 'Privacy Policy for Hotel Anju Shree.',
  },
  terms: {
    title: 'Terms & Conditions — Hotel Anju Shree',
    description: 'Terms and Conditions for Hotel Anju Shree.',
  },
  cancellation: {
    title: 'Cancellation Policy — Hotel Anju Shree',
    description: 'Cancellation and reservation modification policy for Hotel Anju Shree.',
  },
};

function getPageFromPath(): SubPage {
  if (typeof window === 'undefined') return null;
  const p = window.location.pathname;
  if (p === '/privacy-policy') return 'privacy';
  if (p === '/terms-and-conditions') return 'terms';
  if (p === '/cancellation-policy') return 'cancellation';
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
  const [enquirySubject, setEnquirySubject] = useState<string | undefined>(
    undefined
  );
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory | null>(null);
  const [activePage, setActivePage] = useState<SubPage>(getPageFromPath);

  useEffect(() => {
    const onPopState = () => setActivePage(getPageFromPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update per-route SEO title and meta description
  useEffect(() => {
    const meta = PAGE_META[activePage ?? 'home'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [activePage]);

  const navigatePage = (page: SubPage) => {
    setActivePage(page);
    const pathMap: Record<Exclude<SubPage, null>, string> = {
      privacy: '/privacy-policy',
      terms: '/terms-and-conditions',
      cancellation: '/cancellation-policy',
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

      {activePage === 'about' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <AboutPage
            onExploreRooms={() => navigatePage('rooms')}
            onBookStay={openGeneralBooking}
          />
        </Suspense>
      ) : activePage === 'spa-wellness' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <SpaWellnessPage />
        </Suspense>
      ) : activePage === 'travel-guide' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <TravelGuidePage
            onBookStay={openGeneralBooking}
            onExploreRooms={() => navigatePage('rooms')}
            onExploreDining={() => navigatePage('dining')}
            onContact={() => navigatePage('contact')}
          />
        </Suspense>
      ) : activePage === 'banquets' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <BanquetsPage onContact={() => navigatePage('contact')} />
        </Suspense>
      ) : activePage === 'dining' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <DiningPage
            onEnquireDining={(subject) => handleEnquireSubject(subject)}
            onExploreRooms={() => navigatePage('rooms')}
            onContact={() => navigatePage('contact')}
          />
        </Suspense>
      ) : activePage === 'rooms' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <RoomsSuitesPage
            onBookRoom={(title) => handleEnquireSubject(title)}
            onCheckAvailability={handleCheckAvailability}
            onBookGeneral={openGeneralBooking}
          />
        </Suspense>
      ) : activePage === 'contact' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <ContactPage onBackHome={() => navigatePage(null)} />
        </Suspense>
      ) : activePage === 'privacy' || activePage === 'terms' || activePage === 'cancellation' ? (
        <Suspense fallback={<div className="min-h-screen bg-[#FFFDF8]" />}>
          <LegalPage
            docType={activePage}
            onBackHome={() => navigatePage(null)}
            onSwitchDoc={(doc) => navigatePage(doc)}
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

      <FloatingContact />
    </div>
  );
}

export default App;
