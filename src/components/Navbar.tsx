import React, { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { THERAPY_SERVICES, type ServiceId } from '../data/content';
import {
  getTopNavSection,
  routeToHash,
  type AppRoute,
} from '../utils/navigation';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onBookClick,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'about' | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const activeNav = getTopNavSection(currentRoute);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const navigateAndClose = (route: AppRoute) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileAboutOpen(false);
    onNavigate(route);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    navigateAndClose(route);
  };

  const handleServiceSelect = (serviceId: ServiceId) => {
    navigateAndClose({ page: 'service', serviceId });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-6">
        {/* Left: Brand Logo */}
        <a
          href={routeToHash({ page: 'home' })}
          onClick={(e) => handleLinkClick(e, { page: 'home' })}
          className="rounded-lg focus-visible:outline-offset-4"
          aria-label="Blooming Mind Therapy and Wellness Center Home"
        >
          <BrandMark />
        </a>

        {/* Center: 4 Main Desktop Navigation Items */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[15px] font-semibold text-[#132B47]"
        >
          {/* 1. Home */}
          <a
            href={routeToHash({ page: 'home' })}
            onClick={(e) => handleLinkClick(e, { page: 'home' })}
            className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
              activeNav === 'home'
                ? 'text-[#0C7C7B]'
                : 'text-[#132B47] hover:text-[#0C7C7B]'
            }`}
          >
            Home
            {activeNav === 'home' && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#0C7C7B]"
              />
            )}
          </a>

          {/* 2. Our Services (Dropdown to 5 Individual Service Pages) */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="menu"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
              }
              className={`inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 relative ${
                activeNav === 'services'
                  ? 'text-[#0C7C7B]'
                  : 'text-[#132B47] hover:text-[#0C7C7B]'
              }`}
            >
              <span>Our Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {activeNav === 'services' && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#0C7C7B]"
                />
              )}
            </button>

            {openDropdown === 'services' && (
              <div
                role="menu"
                aria-label="Our Services"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-72 rounded-2xl bg-white shadow-[0_14px_38px_rgba(19,43,71,0.12)] border border-slate-100 py-2 z-50"
              >
                {THERAPY_SERVICES.map((service) => {
                  const isCurrentService =
                    currentRoute.page === 'service' &&
                    currentRoute.serviceId === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleServiceSelect(service.id)}
                      className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors flex flex-col ${
                        isCurrentService
                          ? 'bg-[#EEF9F7] text-[#0C7C7B]'
                          : 'text-[#132B47] hover:bg-[#F1FAF8] hover:text-[#0C7C7B]'
                      }`}
                    >
                      <span>{service.title}</span>
                      <span className="text-xs font-normal text-[#4F6580] mt-0.5">
                        {service.shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. About Us (Submenu with About Blooming Mind & Our Team) */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'about'}
              aria-haspopup="menu"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'about' ? null : 'about'))
              }
              className={`inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 relative ${
                activeNav === 'about'
                  ? 'text-[#0C7C7B]'
                  : 'text-[#132B47] hover:text-[#0C7C7B]'
              }`}
            >
              <span>About Us</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {activeNav === 'about' && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#0C7C7B]"
                />
              )}
            </button>

            {openDropdown === 'about' && (
              <div
                role="menu"
                aria-label="About Us"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-60 rounded-2xl bg-white shadow-[0_14px_38px_rgba(19,43,71,0.12)] border border-slate-100 py-2 z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => navigateAndClose({ page: 'about' })}
                  className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors flex flex-col ${
                    currentRoute.page === 'about'
                      ? 'bg-[#EEF9F7] text-[#0C7C7B]'
                      : 'text-[#132B47] hover:bg-[#F1FAF8] hover:text-[#0C7C7B]'
                  }`}
                >
                  <span>About Blooming Mind</span>
                  <span className="text-xs font-normal text-[#4F6580] mt-0.5">
                    Our mission, approach &amp; story
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => navigateAndClose({ page: 'team' })}
                  className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors flex flex-col ${
                    currentRoute.page === 'team'
                      ? 'bg-[#EEF9F7] text-[#0C7C7B]'
                      : 'text-[#132B47] hover:bg-[#F1FAF8] hover:text-[#0C7C7B]'
                  }`}
                >
                  <span>Our Team</span>
                  <span className="text-xs font-normal text-[#4F6580] mt-0.5">
                    Meet our certified therapists
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* 4. Contact */}
          <a
            href={routeToHash({ page: 'contact' })}
            onClick={(e) => handleLinkClick(e, { page: 'contact' })}
            className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
              activeNav === 'contact'
                ? 'text-[#0C7C7B]'
                : 'text-[#132B47] hover:text-[#0C7C7B]'
            }`}
          >
            Contact
            {activeNav === 'contact' && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#0C7C7B]"
              />
            )}
          </a>
        </nav>

        {/* Right: Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center gap-2 bg-[#0C7C7B] hover:bg-[#096463] active:scale-[0.98] text-white text-[13.5px] font-semibold px-5 py-2.5 rounded-full shadow-sm transition-all duration-150 whitespace-nowrap shrink-0"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book an Appointment</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#132B47] hover:bg-[#F0F7F7] transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white border-t border-slate-100 shadow-lg px-4 pt-3 pb-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {/* Home */}
            <a
              href={routeToHash({ page: 'home' })}
              onClick={(e) => handleLinkClick(e, { page: 'home' })}
              className={`px-3 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                activeNav === 'home'
                  ? 'text-[#0C7C7B] bg-[#EEF9F7]'
                  : 'text-[#132B47] hover:bg-slate-50'
              }`}
            >
              Home
            </a>

            {/* Our Services accordion */}
            <div className="flex flex-col">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`flex items-center justify-between w-full px-3 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                  activeNav === 'services'
                    ? 'text-[#0C7C7B] bg-[#EEF9F7]'
                    : 'text-[#132B47] hover:bg-slate-50'
                }`}
              >
                <span>Our Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 pr-2 py-1 flex flex-col gap-1">
                  {THERAPY_SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleServiceSelect(service.id)}
                      className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        currentRoute.page === 'service' &&
                        currentRoute.serviceId === service.id
                          ? 'bg-[#EEF9F7] text-[#0C7C7B] font-semibold'
                          : 'text-[#2A425E] hover:bg-[#F1FAF8] hover:text-[#0C7C7B]'
                      }`}
                    >
                      {service.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* About Us accordion with Our Team submenu */}
            <div className="flex flex-col">
              <button
                type="button"
                aria-expanded={mobileAboutOpen}
                onClick={() => setMobileAboutOpen((prev) => !prev)}
                className={`flex items-center justify-between w-full px-3 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                  activeNav === 'about'
                    ? 'text-[#0C7C7B] bg-[#EEF9F7]'
                    : 'text-[#132B47] hover:bg-slate-50'
                }`}
              >
                <span>About Us</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAboutOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileAboutOpen && (
                <div className="pl-4 pr-2 py-1 flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ page: 'about' })}
                    className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      currentRoute.page === 'about'
                        ? 'bg-[#EEF9F7] text-[#0C7C7B] font-semibold'
                        : 'text-[#2A425E] hover:bg-[#F1FAF8] hover:text-[#0C7C7B]'
                    }`}
                  >
                    About Blooming Mind
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ page: 'team' })}
                    className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      currentRoute.page === 'team'
                        ? 'bg-[#EEF9F7] text-[#0C7C7B] font-semibold'
                        : 'text-[#2A425E] hover:bg-[#F1FAF8] hover:text-[#0C7C7B]'
                    }`}
                  >
                    Our Team
                  </button>
                </div>
              )}
            </div>

            {/* Contact */}
            <a
              href={routeToHash({ page: 'contact' })}
              onClick={(e) => handleLinkClick(e, { page: 'contact' })}
              className={`px-3 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                activeNav === 'contact'
                  ? 'text-[#0C7C7B] bg-[#EEF9F7]'
                  : 'text-[#132B47] hover:bg-slate-50'
              }`}
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-[#0C7C7B] hover:bg-[#096463] text-white text-[15px] font-semibold px-5 py-3.5 rounded-full shadow-sm transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book an Appointment</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
