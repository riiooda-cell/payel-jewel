"use client";

import { usePathname } from "next/navigation";

export default function WhatsAppFloat() {
  const pathname = usePathname();

  // Hide WhatsApp float on admin dashboard to keep management UI clean
  if (pathname.startsWith("/admin")) return null;

  const phoneNumber = "919876543210";
  const message = encodeURIComponent(
    "Hello Payel Jewel! I am browsing your website and would like some assistance with imitation jewelry products."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 md:bottom-6 right-6 z-30 w-12.5 h-12.5 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-108 transition-all duration-300"
      aria-label="Contact Payel Jewel on WhatsApp"
      title="Chat with Us on WhatsApp"
    >
      {/* Handcrafted simple WhatsApp speech logo icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6.5 h-6.5"
      >
        <path
          fillRule="evenodd"
          d="M1.5 10.5a8.986 8.986 0 0 1 1.705-5.26L1.87 2.115A1 1 0 0 1 2.94.871l3.076.993A8.99 8.99 0 1 1 1.5 10.5ZM13 7.5a1 1 0 0 0-2 0v2.586L8.707 7.793a1 1 0 1 0-1.414 1.414L9.586 11H7a1 1 0 1 0 0 2h2.586l-2.293 2.293a1 1 0 1 0 1.414 1.414L11 14.414V17a1 1 0 1 0 2 0v-2.586l2.293 2.293a1 1 0 0 0 1.414-1.414L14.414 13H17a1 1 0 1 0 0-2h-2.586l2.293-2.293A1 1 0 0 0 15.293 7.29a1 1 0 0 0-1.414 0L13 10.086V7.5Z"
          clipRule="evenodd"
          className="hidden" // Just fallback
        />
        <path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.767.46 3.427 1.268 4.876L2 22l5.247-1.378a9.98 9.98 0 0 0 4.765 1.201c5.533 0 10.013-4.48 10.013-10.011C22.025 6.48 17.545 2 12.012 2Zm5.27 13.913c-.292.82-1.427 1.493-2.316 1.688-.609.136-1.405.244-4.083-.863-3.423-1.415-5.632-4.9-5.803-5.127-.17-.229-1.366-1.815-1.366-3.468 0-1.654.868-2.463 1.173-2.79.305-.327.678-.409.904-.409.227 0 .453.005.65.014.205.009.48-.077.75.572.278.673.953 2.327 1.033 2.495.082.168.137.363.023.59-.114.228-.173.364-.343.563-.17.2-.359.445-.513.599-.17.169-.35.35-.15.696.2.341.887 1.463 1.9 2.368 1.306 1.164 2.408 1.523 2.75 1.691.34.168.54.14.739-.091.2-.227.85-1.005 1.077-1.345.227-.34.453-.286.764-.173.313.114 1.977.932 2.318 1.104.34.173.568.254.654.399.086.146.086.846-.206 1.664Z" />
      </svg>
    </a>
  );
}
