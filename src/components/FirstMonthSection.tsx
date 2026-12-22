import React from 'react';

const FIRST_MONTH_STEPS = [
  {
    number: '1',
    title: 'Call or book online',
    description:
      "Tell us your child's age and what's on your mind. We book an assessment slot that suits your family.",
  },
  {
    number: '2',
    title: 'Assessment day',
    description:
      'Our therapists play and talk with your child while you stay in the room. It feels like a visit, not a test.',
  },
  {
    number: '3',
    title: 'A plan made with you',
    description:
      'We agree on goals together: which therapies, how often, and what progress should look like.',
  },
  {
    number: '4',
    title: 'Sessions and check-ins',
    description:
      'Regular one-to-one sessions, plus short activities to try at home. We review progress with you every month.',
  },
] as const;

export const FirstMonthSection: React.FC = () => {
  return (
    <section
      aria-labelledby="first-month-heading"
      className="py-12 sm:py-16 bg-white"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Left-aligned Heading & Intro */}
        <div className="max-w-[680px]">
          <h2
            id="first-month-heading"
            className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.18] tracking-[-0.01em] text-[#145550]"
            style={{ fontFamily: 'var(--font-hand)' }}
          >
            How your first month with
            <span className="block">us goes</span>
          </h2>
          <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#5B6E6B] max-w-[445px]">
            No long forms and no waiting list for the first call. Here&apos;s what
            happens after you get in touch.
          </p>
        </div>

        {/* 4 Steps with Gentle Wavy Green Dotted Connector */}
        <div className="relative mt-11 sm:mt-14">
          {/* Desktop undulating dotted path sweeping cleanly across the 4 leaf badges */}
          <svg
            viewBox="0 0 1100 72"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="hidden lg:block absolute top-[22px] left-0 w-full h-[54px] pointer-events-none z-0"
          >
            <path
              d="M 8 42 C 95 22, 185 56, 295 46 C 405 36, 480 12, 595 22 C 710 32, 795 62, 910 54 C 985 48, 1045 36, 1092 34"
              stroke="#7BC05C"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="1.5 11"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-9 gap-x-7 lg:gap-x-8">
            {FIRST_MONTH_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col items-start">
                {/* Green organic leaf badge with step number */}
                <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-12 h-12 text-[#64B744]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6 7 C6 5.5, 7.2 4.5, 9 4.5 C27 4.5, 42 15.5, 42 38 C42 40.5, 40.5 42.5, 38 42.5 C20 42.5, 6 31.5, 6 7 Z" />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[17px] font-extrabold text-white tabular-nums pr-0.5 pt-0.5">
                    {step.number}
                  </span>
                </div>

                {/* Step title */}
                <h3
                  className="mt-5 text-[18px] sm:text-[19px] font-bold text-[#145550] leading-snug"
                  style={{ fontFamily: 'var(--font-hand)' }}
                >
                  {step.title}
                </h3>

                {/* Step description */}
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5B6E6B] font-normal">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
