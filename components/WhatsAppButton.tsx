"use client";

import { buildWhatsAppLink, enquiryMessage } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppLink(enquiryMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DHPL on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 active:scale-95"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C9.37 3 3.94 8.4 3.94 15.05c0 2.2.6 4.32 1.74 6.19L3 29l7.94-2.62a12.1 12.1 0 0 0 5.1 1.13h.01c6.67 0 12.1-5.4 12.1-12.05C28.15 8.4 22.72 3 16.04 3zm0 21.94h-.01a10 10 0 0 1-5.1-1.4l-.37-.22-4.71 1.55 1.58-4.58-.24-.38a9.86 9.86 0 0 1-1.53-5.31c0-5.46 4.46-9.9 9.95-9.9 2.66 0 5.16 1.04 7.03 2.92a9.83 9.83 0 0 1 2.91 6.99c0 5.46-4.46 9.93-9.51 9.93zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5-.17 0-.37-.02-.57-.02s-.52.07-.8.37c-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
      </svg>
    </a>
  );
}
