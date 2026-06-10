import type { Metadata } from "next";
import "./globals.css";
import { MountainSnow, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export const metadata: Metadata = {
  title: "Nainital Retreat | Boutique Hotel",
  description: "Experience luxury in the heart of the Himalayas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-grow">
          {children}
        </main>

        <footer className="bg-forest text-sand/80 py-12 border-t border-forest/20 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            <MountainSnow className="h-10 w-10 text-gold mb-4 opacity-50" />
            <p className="mb-6">123 Mall Road, Nainital, Uttarakhand, India</p>
            <div className="flex space-x-6 mb-8">
              <a href="#" className="text-sand/60 hover:text-gold transition-colors duration-300">
                <InstagramIcon size={24} />
              </a>
              <a href="https://wa.me/919876543210" className="text-sand/60 hover:text-[#25D366] transition-colors duration-300">
                <MessageCircle size={24} />
              </a>
            </div>
            <p className="text-sm">© 2026 Nainital Retreat. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
