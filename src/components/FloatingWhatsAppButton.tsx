import React from 'react';
import { CONTACT_INFO } from '../data/content';

export const FloatingWhatsAppButton: React.FC = () => {
  return (
    <a
      href={CONTACT_INFO.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Blooming Mind on WhatsApp"
      className="group fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] active:scale-95 text-white shadow-[0_8px_24px_rgba(37,211,102,0.42)] transition-all duration-150"
    >
      {/* Expanding pulse ring */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-55 animate-ping motion-reduce:animate-none pointer-events-none"
      />
      {/* Soft ambient pulse glow */}
      <span
        aria-hidden="true"
        className="absolute -inset-1.5 rounded-full bg-[#25D366]/25 animate-pulse motion-reduce:animate-none pointer-events-none"
      />

      {/* Crisp WhatsApp glyph */}
      <svg
        viewBox="0 0 32 32"
        className="relative z-10 w-7 h-7 fill-current transition-transform duration-150 group-hover:scale-105"
        aria-hidden="true"
      >
        <path d="M16.002 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.9l6.678-1.752a12.74 12.74 0 0 0 6.224 1.622h.006c7.056 0 12.796-5.742 12.796-12.8 0-3.418-1.332-6.632-3.75-9.048A12.712 12.712 0 0 0 16.002 3.2zm0 23.404h-.004a10.6 10.6 0 0 1-5.404-1.478l-.388-.23-3.962 1.04 1.058-3.862-.252-.4a10.562 10.562 0 0 1-1.624-5.674c0-5.854 4.764-10.618 10.622-10.618 2.836 0 5.502 1.106 7.506 3.112a10.556 10.556 0 0 1 3.106 7.51c-.002 5.856-4.766 10.6-10.658 10.6zm5.826-7.954c-.32-.16-1.888-.932-2.182-1.038-.292-.106-.504-.16-.716.16-.212.318-.824 1.038-1.01 1.25-.186.212-.372.24-.692.08-.318-.16-1.348-.496-2.568-1.584-.95-.846-1.59-1.892-1.776-2.212-.186-.318-.02-.49.14-.65.144-.142.32-.372.478-.558.16-.186.212-.318.32-.532.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.622-.522-.538-.716-.548l-.612-.01c-.212 0-.558.08-.85.398-.292.32-1.116 1.092-1.116 2.662s1.142 3.086 1.302 3.3c.16.212 2.25 3.434 5.45 4.814.762.328 1.356.526 1.82.672.764.242 1.46.208 2.01.126.612-.092 1.888-.772 2.154-1.518.266-.746.266-1.384.186-1.518-.08-.134-.292-.214-.612-.374z" />
      </svg>
    </a>
  );
};
