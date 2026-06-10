import Image from "next/image";
import { Check, MessageCircle, Star, Mountain } from "lucide-react";

export default function RoomsPage() {
  const rooms = [
    {
      title: "Luxury Balcony Suite",
      description: "Our signature suite offering uninterrupted 180-degree views of the Himalayan range. Features a private glass-front balcony, a plush king-sized bed, and premium en-suite amenities.",
      price: "₹8,500",
      image: "/luxury-suite.png",
      features: [
        "Private Glass Balcony with Valley View",
        "King-sized Premium Bed",
        "En-suite Bathroom with Rain Shower",
        "High-Speed Wi-Fi & Smart TV",
        "Complimentary Breakfast & High Tea",
        "Mini Bar & Coffee Station"
      ]
    },
    {
      title: "Deluxe Forest Room",
      description: "Cozy and elegant, nestled against the pine forest. Perfect for remote workers or couples looking for a peaceful retreat with modern luxury.",
      price: "₹5,500",
      image: "/deluxe.png",
      features: [
        "Large Window with Forest View",
        "Queen-sized Premium Bed",
        "Dedicated Work Desk",
        "High-Speed Wi-Fi",
        "Complimentary Breakfast",
        "Tea/Coffee Maker"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-sand py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-light text-forest mb-4 tracking-wide">
            Our <span className="text-gold font-bold">Rooms</span>
          </h1>
          <p className="text-forest/70 max-w-2xl mx-auto text-lg">
            Every room is thoughtfully designed to blend the raw beauty of the Himalayas with unparalleled modern luxury.
          </p>
          <div className="h-1 w-24 bg-gold mx-auto mt-8"></div>
        </div>

        <div className="space-y-16 md:space-y-24">
          {rooms.map((room, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}>
              {/* Image Section */}
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
                  <Image 
                    src={room.image} 
                    alt={room.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-forest/90 text-gold px-4 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                    <Star size={14} fill="currentColor" /> Premium
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h2 className="text-3xl text-forest font-bold mb-4">{room.title}</h2>
                <p className="text-forest/80 mb-6 leading-relaxed">
                  {room.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {room.features.map((feature, i) => (
                    <div key={i} className="flex items-start text-sm text-forest/90">
                      <Check className="text-gold mr-2 mt-0.5 shrink-0" size={18} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6 mt-auto border-t border-forest/10 pt-8">
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest text-forest/60 font-bold">Starting from</span>
                    <span className="text-3xl font-bold text-forest">{room.price} <span className="text-sm font-normal text-forest/60">/ night</span></span>
                  </div>
                  
                  <button className="w-full sm:w-auto ml-auto bg-[#25D366] hover:bg-[#1ebd5b] text-white font-bold py-3 px-8 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300 shadow-lg shadow-green-500/30">
                    <MessageCircle size={20} />
                    Book via WhatsApp
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Banner */}
        <div className="mt-32 bg-forest rounded-2xl p-8 md:p-16 text-center text-sand relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 text-gold/10">
            <Mountain size={200} />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-3xl font-light mb-4">Planning a group retreat?</h3>
            <p className="text-sand/80 mb-8">
              We offer exclusive full-property bookings for corporate retreats, family gatherings, and intimate weddings.
            </p>
            <button className="border-2 border-gold text-gold hover:bg-gold hover:text-forest font-bold py-3 px-8 rounded transition-colors duration-300 tracking-widest uppercase text-sm">
              Contact Us for Group Rates
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
