import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';
import { BrandMark } from './BrandMark';

import type { AppRoute } from '../utils/navigation';
import { routeToHash } from '../utils/navigation';

interface FooterProps {
  onNavigate?: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="contact" className="relative pt-6 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Contact & Social Row */}
        <div className="py-6 sm:py-7 flex flex-col lg:flex-row items-center justify-between gap-6">
          <a
            href={routeToHash({ page: 'home' })}
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate({ page: 'home' });
              }
            }}
            aria-label="Back to top — Blooming Mind Therapy and Wellness Center"
            className="rounded-lg"
          >
            <BrandMark compact />
          </a>

          {/* Contact details */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[14px] font-semibold text-[#132B47]">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-2 hover:text-[#0C7C7B] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#132B47] shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>

            <a
              href={CONTACT_INFO.emailHref}
              className="inline-flex items-center gap-2 hover:text-[#0C7C7B] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#132B47] shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.email}</span>
            </a>

            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <MapPin className="w-4 h-4 text-[#132B47] shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.location}</span>
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-[14px] font-bold text-[#132B47] mr-1">
              Follow Us:
            </span>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Blooming Mind on Facebook"
              className="w-8 h-8 rounded-full bg-[#132B47] hover:bg-[#0C7C7B] text-white flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Blooming Mind on YouTube"
              className="w-8 h-8 rounded-full bg-[#132B47] hover:bg-[#0C7C7B] text-white flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418c-.86.23-1.538.908-1.768 1.768C2 7.746 2 12 2 12s0 4.254.418 5.814c.23.86.908 1.538 1.768 1.768C5.746 20 12 20 12 20s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 16.254 22 12 22 12s0-4.254-.418-5.814zM10 15.464V8.536L16 12l-6 3.464z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Blooming Mind on Instagram"
              className="w-8 h-8 rounded-full bg-[#132B47] hover:bg-[#0C7C7B] text-white flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Hairline divider */}
        <div className="border-t border-[#E6EFF4]" />
      </div>

      {/* Bottom Copyright + Gentle Soft-Green Curved Wave */}
      <div className="relative pt-4 pb-8 sm:pb-10 overflow-hidden">
        <p className="relative z-10 text-center text-[12.5px] sm:text-[13px] font-medium text-[#3C526D] px-4">
          {CONTACT_INFO.copyright}
        </p>

        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-10 sm:h-12 pointer-events-none"
        >
          <path
            d="M0,45 C220,10 420,65 720,50 C1020,35 1220,10 1440,42 L1440,70 L0,70 Z"
            fill="#C7E9CE"
            opacity="0.75"
          />
          <path
            d="M0,58 C300,26 560,68 920,44 C1180,26 1340,32 1440,54 L1440,70 L0,70 Z"
            fill="#B7E2C2"
            opacity="0.65"
          />
        </svg>
      </div>
    </footer>
  );
};
