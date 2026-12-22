import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { FirstMonthSection } from './components/FirstMonthSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { AppointmentModal, StoryModal } from './components/Modals';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { ContactPage } from './pages/ContactPage';
import { THERAPY_SERVICES, type ServiceId } from './data/content';
import type {
  ConfirmedAppointment,
  ConfirmedContactInquiry,
} from './utils/booking';
import {
  parseHashRoute,
  routeToHash,
  type AppRoute,
} from './utils/navigation';

const BOOKINGS_STORAGE_KEY = 'blooming_mind_appointments_v1';
const INQUIRIES_STORAGE_KEY = 'blooming_mind_inquiries_v1';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(window.location.hash)
  );
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<
    ServiceId | undefined
  >(undefined);
  const [storyModalOpen, setStoryModalOpen] = useState(false);

  const [, setSavedBookings] = useState<ConfirmedAppointment[]>(() => {
    try {
      const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ConfirmedAppointment[]) : [];
    } catch {
      return [];
    }
  });

  const [, setSavedInquiries] = useState<ConfirmedContactInquiry[]>(() => {
    try {
      const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ConfirmedContactInquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenBooking = (serviceId?: ServiceId) => {
    setPreselectedServiceId(serviceId);
    setBookingModalOpen(true);
  };

  const handleBookingConfirmed = (booking: ConfirmedAppointment) => {
    setSavedBookings((prev) => {
      const updated = [booking, ...prev];
      try {
        window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors in private contexts
      }
      return updated;
    });
  };

  const handleInquirySubmitted = (inquiry: ConfirmedContactInquiry) => {
    setSavedInquiries((prev) => {
      const updated = [inquiry, ...prev];
      try {
        window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors in private contexts
      }
      return updated;
    });
  };

  const activeService =
    route.page === 'service'
      ? THERAPY_SERVICES.find((s) => s.id === route.serviceId) ?? THERAPY_SERVICES[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#132B47]">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onBookClick={() => handleOpenBooking()}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <>
            <HeroSection
              onBookClick={() => handleOpenBooking()}
              onWatchStoryClick={() => setStoryModalOpen(true)}
            />
            <ServicesSection
              onSelectService={(serviceId) =>
                navigate({ page: 'service', serviceId })
              }
            />
            <FirstMonthSection />
            <AboutSection />
            <WhyChooseSection />
            <TestimonialsSection />
            <CtaBanner onBookClick={() => handleOpenBooking()} />
          </>
        )}

        {route.page === 'service' && activeService && (
          <ServiceDetailPage
            service={activeService}
            onNavigate={navigate}
            onBookService={(serviceId) => handleOpenBooking(serviceId)}
          />
        )}

        {route.page === 'about' && (
          <AboutPage
            onNavigate={navigate}
            onBookClick={() => handleOpenBooking()}
          />
        )}

        {route.page === 'team' && (
          <TeamPage
            onNavigate={navigate}
            onBookClick={() => handleOpenBooking()}
          />
        )}

        {route.page === 'contact' && (
          <ContactPage
            onBookClick={() => handleOpenBooking()}
            onInquirySubmitted={handleInquirySubmitted}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <FloatingWhatsAppButton />

      <AppointmentModal
        isOpen={bookingModalOpen}
        initialServiceId={preselectedServiceId}
        onClose={() => setBookingModalOpen(false)}
        onBookingConfirmed={handleBookingConfirmed}
      />

      <StoryModal
        isOpen={storyModalOpen}
        onClose={() => setStoryModalOpen(false)}
        onBookClick={() => handleOpenBooking()}
      />
    </div>
  );
}
