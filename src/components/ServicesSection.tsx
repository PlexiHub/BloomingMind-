import React from 'react';
import { ArrowRight } from 'lucide-react';
import { THERAPY_SERVICES, type ServiceId } from '../data/content';
import { ServiceIllustration } from './ServiceIcons';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-8 sm:py-12 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading with teal flanking divider lines */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <span aria-hidden="true" className="h-[1.5px] w-10 sm:w-16 bg-[#4EC3C3] rounded-full" />
            <h2 className="text-[26px] sm:text-[32px] font-extrabold tracking-[-0.015em] text-[#132B47]">
              Our Therapy Services
            </h2>
            <span aria-hidden="true" className="h-[1.5px] w-10 sm:w-16 bg-[#4EC3C3] rounded-full" />
          </div>
          <p className="mt-2 text-[15px] sm:text-[16px] text-[#354C68] font-medium">
            Comprehensive support for your child&apos;s development
          </p>
        </div>

        {/* 5 Pastel Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {THERAPY_SERVICES.map((service) => (
            <article
              key={service.id}
              className={`${service.cardBg} ${service.cardHoverBg} rounded-[22px] px-5 py-6 flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_10px_26px_rgba(19,43,71,0.07)]`}
            >
              <div className="mb-4 flex items-center justify-center h-14">
                <ServiceIllustration serviceId={service.id} />
              </div>

              <h3 className="text-[16px] sm:text-[16.5px] font-extrabold text-[#132B47] leading-snug min-h-[44px] flex items-center justify-center">
                {service.title}
              </h3>

              <p className="mt-2 text-[13.5px] leading-[1.45] text-[#324963] font-medium flex-1">
                {service.shortDesc}
              </p>

              <button
                type="button"
                onClick={() => onSelectService(service.id)}
                aria-label={`Learn more about ${service.title}`}
                className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#132B47] hover:text-[#0C7C7B] transition-colors py-1.5 px-2 rounded-lg whitespace-nowrap"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
