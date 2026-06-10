import Image from "next/image";
import Link from "next/link";
import { Mountain, Wifi, Coffee, Flame, Car, Star, MapPin, MessageCircle } from "lucide-react";

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function Home() {
  const reviews = [
    { name: "Rahul S.", location: "Delhi", text: "The valley sunrise from the balcony is unmatched. Exceptional hospitality!" },
    { name: "Priya M.", location: "Mumbai", text: "Fastest Wi-Fi I've found in the hills. Perfect for remote work and relaxing." },
    { name: "Amit K.", location: "Chandigarh", text: "The evening bonfire terrace made our trip. Highly recommend the local cafe food." },
    { name: "Sneha D.", location: "Pune", text: "A hidden gem in Nainital! The luxurious rooms and serene views are worth every penny." },
    { name: "Vikram R.", location: "Bangalore", text: "Incredible attention to detail. Waking up to the Himalayan peaks was surreal." },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-sand">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/hero-3.jpg"
            alt="Himalayan Lake View at Sunset"
            fill
            className="object-cover object-center brightness-75"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4 flex flex-col items-center">
          <h1 className="text-5xl md:text-7xl font-light text-sand mb-6 tracking-wide drop-shadow-lg">
            Find Your <span className="text-gold font-bold">Stay</span>
          </h1>
          <p className="text-lg md:text-xl text-sand/90 mb-12 max-w-2xl font-light drop-shadow-md">
            A premium boutique homestay overlooking the serene valleys of Nainital.
          </p>
        </div>
      </section>

      {/* Amenities Grid */}
      <section id="amenities" className="py-16 px-4 max-w-7xl mx-auto w-full scroll-mt-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-forest tracking-wider mb-2">Curated <span className="text-gold font-bold">Experiences</span></h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
          <div className="flex flex-col items-center group">
            <div className="w-16 h-16 rounded-full bg-forest text-gold flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-gold group-hover:text-forest transition-all duration-300 shadow-md">
              <Mountain size={28} />
            </div>
            <h3 className="text-forest font-semibold">Panoramic Valley Views</h3>
          </div>
          <div className="flex flex-col items-center group">
            <div className="w-16 h-16 rounded-full bg-forest text-gold flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-gold group-hover:text-forest transition-all duration-300 shadow-md">
              <Wifi size={28} />
            </div>
            <h3 className="text-forest font-semibold">High-Speed Wi-Fi</h3>
          </div>
          <div className="flex flex-col items-center group">
            <div className="w-16 h-16 rounded-full bg-forest text-gold flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-gold group-hover:text-forest transition-all duration-300 shadow-md">
              <Coffee size={28} />
            </div>
            <h3 className="text-forest font-semibold">In-House Cafe</h3>
          </div>
          <div className="flex flex-col items-center group">
            <div className="w-16 h-16 rounded-full bg-forest text-gold flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-gold group-hover:text-forest transition-all duration-300 shadow-md">
              <Flame size={28} />
            </div>
            <h3 className="text-forest font-semibold">Evening Bonfire</h3>
          </div>
          <div className="flex flex-col items-center group col-span-2 md:col-span-1">
            <div className="w-16 h-16 rounded-full bg-forest text-gold flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-gold group-hover:text-forest transition-all duration-300 shadow-md">
              <Car size={28} />
            </div>
            <h3 className="text-forest font-semibold">Free On-site Parking</h3>
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light text-forest tracking-wider mb-2">Featured <span className="text-gold font-bold">Rooms</span></h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-forest/10 group flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <Image src="/luxury-suite.png" alt="Luxury Balcony Suite" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-2xl text-forest font-bold mb-3">Luxury Balcony Suite</h3>
              <p className="text-forest/70 mb-6 flex-1">Our signature suite offering uninterrupted 180-degree views of the Himalayan range. Features a private glass-front balcony and premium en-suite amenities.</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-forest">₹8,500 <span className="text-sm font-normal text-forest/60">/ night</span></span>
                <Link href="/rooms" className="text-gold font-bold hover:text-forest transition-colors duration-300">View Details &rarr;</Link>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-forest/10 group flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <Image src="/deluxe.png" alt="Deluxe Forest Room" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-2xl text-forest font-bold mb-3">Deluxe Forest Room</h3>
              <p className="text-forest/70 mb-6 flex-1">Cozy and elegant, nestled against the pine forest. Perfect for remote workers or couples looking for a peaceful retreat with modern luxury.</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-forest">₹5,500 <span className="text-sm font-normal text-forest/60">/ night</span></span>
                <Link href="/rooms" className="text-gold font-bold hover:text-forest transition-colors duration-300">View Details &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Review Carousel */}
      <section className="py-20 bg-forest text-sand overflow-hidden">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light tracking-wider mb-2">Guest <span className="text-gold font-bold">Stories</span></h2>
          <div className="h-1 w-20 bg-gold mx-auto opacity-50"></div>
        </div>
        
        <div className="relative flex overflow-x-hidden group">
          <div className="flex animate-marquee group-hover:pause-scroll whitespace-nowrap">
            {[...reviews, ...reviews].map((review, index) => (
              <div key={index} className="w-80 md:w-96 mx-4 bg-sand text-forest p-6 rounded-xl shadow-lg border-l-4 border-gold shrink-0">
                <div className="flex text-gold mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm mb-4 italic leading-relaxed whitespace-normal">&quot;{review.text}&quot;</p>
                <div className="flex items-center mt-auto">
                  <div className="w-10 h-10 bg-forest rounded-full flex items-center justify-center text-gold font-bold mr-3">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{review.name}</h4>
                    <p className="text-xs text-forest/70 flex items-center"><MapPin size={10} className="mr-1"/> {review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 max-w-7xl mx-auto w-full scroll-mt-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light text-forest tracking-wider mb-2">A Glimpse of <span className="text-gold font-bold">Paradise</span></h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[250px]">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div key={num} className={`relative group rounded-xl overflow-hidden shadow-lg ${num === 1 ? 'md:col-span-2 md:row-span-2' : ''} bg-forest/10 flex items-center justify-center`}>
              {/* Added a subtle background for the placeholder until you drop the image-*.png files */}
              <span className="absolute z-0 text-forest/40 font-bold tracking-widest uppercase">image-{num}.png</span>
              <Image 
                src={`/image-${num}.png`} 
                alt={`Gallery Image ${num}`} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700 z-10" 
              />
            </div>
          ))}
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="py-20 bg-forest/5 px-4 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-forest tracking-wider mb-2">Get in <span className="text-gold font-bold">Touch</span></h2>
            <div className="h-1 w-20 bg-gold mx-auto"></div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-forest/10 flex flex-col md:flex-row gap-12">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-forest mb-6">Contact Information</h3>
              <p className="text-forest/80 mb-8 leading-relaxed">
                Reach out to us for direct bookings, customized group retreats, or any special requests. We are here to make your stay unforgettable.
              </p>
              <div className="space-y-6">
                <div className="flex items-center text-forest">
                  <MapPin className="text-gold mr-4" size={24} />
                  <span>123 Mall Road, Nainital, Uttarakhand, India</span>
                </div>
                <div className="flex items-center text-forest">
                  <span className="text-gold mr-4 text-xl">📞</span>
                  <a href="tel:+919876543210" className="hover:text-gold transition-colors">+91 98765 43210</a>
                </div>
                <div className="flex items-center text-forest">
                  <span className="text-gold mr-4 text-xl">✉️</span>
                  <a href="mailto:hello@nainitalretreat.com" className="hover:text-gold transition-colors">hello@nainitalretreat.com</a>
                </div>
              </div>

              {/* Google Map Embed */}
              <div className="w-full h-64 mt-10 rounded-xl overflow-hidden shadow-lg border border-forest/10">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d111244.75704901594!2d79.38721650392906!3d29.382442436153676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a0a1bc28fd9d61%3A0x7cae7ba916987db3!2sNainital%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Map of Nainital"
                ></iframe>
              </div>
            </div>
            <div className="flex-1 flex flex-col justify-center gap-6">
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="w-full bg-[#25D366] hover:bg-[#1ebd5b] text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-colors duration-300 shadow-lg shadow-green-500/30">
                <MessageCircle size={24} />
                Chat on WhatsApp
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040] hover:opacity-90 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-opacity duration-300 shadow-lg shadow-orange-500/30">
                <InstagramIcon size={24} />
                Follow on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
