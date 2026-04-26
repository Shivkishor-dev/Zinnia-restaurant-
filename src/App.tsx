/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Menu as MenuIcon, 
  X, 
  MessageCircle, 
  ArrowUp, 
  Star, 
  Truck, 
  Users, 
  Utensils, 
  Award,
  Instagram,
  Facebook,
  Twitter,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants & Types ---

const NAVIGATION = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

const MENU_CATEGORIES = [
  { id: 'north-indian', name: 'North Indian' },
  { id: 'chinese', name: 'Chinese' },
  { id: 'tandoori', name: 'Tandoori' },
  { id: 'veg-meals', name: 'Veg Meals' },
  { id: 'non-veg', name: 'Non-Veg' },
  { id: 'desserts', name: 'Desserts' },
];

const MENU_ITEMS = {
  'north-indian': [
    { name: 'Paneer Butter Masala', price: '₹280', description: 'Creamy cottage cheese in tomato gravy.' },
    { name: 'Dal Makhani', price: '₹220', description: 'Overnight cooked black lentils with cream.' },
    { name: 'Mutton Rogan Josh', price: '₹450', description: 'Traditional Kashmiri style mutton.' },
  ],
  'chinese': [
    { name: 'Schezwan Fried Rice', price: '₹180', description: 'Spicy rice with exotic vegetables.' },
    { name: 'Chilli Chicken Dry', price: '₹320', description: 'Classic Indo-Chinese chicken appetizer.' },
    { name: 'Vegetable Manchurian', price: '₹240', description: 'Deep fried veg balls in soy gravy.' },
  ],
  'tandoori': [
    { name: 'Chicken Tikka', price: '₹350', description: 'Juicy marinated chunks cooked in clay oven.' },
    { name: 'Butter Naan', price: '₹60', description: 'Soft fluffy bread with lots of butter.' },
    { name: 'Paneer Tikka Shashlik', price: '₹310', description: 'Paneer cubes with bell peppers.' },
  ],
  'veg-meals': [
    { name: 'Grand Veg Thali', price: '₹250', description: 'Paneer, dal, dry veg, rice, pickle, dessert.' },
    { name: 'Simple Home Thali', price: '₹140', description: 'Dal, subji, rice, 3 rotis, salad.' },
  ],
  'non-veg': [
    { name: 'Chicken Dum Biryani', price: '₹290', description: 'Aromatic basmati rice with spice chicken.' },
    { name: 'Mutton Curry Thali', price: '₹380', description: 'Desi style mutton with rice/roti.' },
  ],
  'desserts': [
    { name: 'Gulab Jamun', price: '₹80', description: 'Two pieces of warm syrup soaked balls.' },
    { name: 'Sizzling Brownie', price: '₹180', description: 'Hot brownie with vanilla ice cream.' },
  ],
};

const FEATURES = [
  { icon: Utensils, title: 'Great Taste', desc: 'Authentic flavors by master chefs.' },
  { icon: Truck, title: 'Fast Delivery', desc: 'Hot & fresh food delivered in minutes.' },
  { icon: Users, title: 'Family Friendly', desc: 'Spacious dining for your loved ones.' },
  { icon: Award, title: 'Top Quality', desc: 'Premium ingredients, zero compromise.' },
];

const SERVICES = [
  { title: 'Dine In', desc: 'Enjoy luxury dining in the heart of Kantatoli.' },
  { title: 'Home Delivery', desc: 'Your favorite flavors brought to your doorstep.' },
  { title: 'Takeaway', desc: 'Quick pickup for busy foodies.' },
  { title: 'Birthday Bash', desc: 'Special arrangements for your big day.' },
];

const REVIEWS = [
  { name: 'Aditya Raj', rating: 5, comment: 'Best food in Ranchi! The paneer tikka is exceptional.' },
  { name: 'Priya Singh', rating: 5, comment: 'Quick delivery and very hygienic packaging. Highly recommended.' },
  { name: 'Rahul Kumar', rating: 4, comment: 'Love the family vibe here. The thali is super affordable.' },
];

// --- Sub-components ---

const SectionHeading = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16 px-4">
    <motion.p 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      className={`section-accent mb-4 ${light ? 'text-white/80 after:bg-white/10' : ''}`}
    >
      {subtitle}
    </motion.p>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className={`text-4xl md:text-5xl font-serif font-bold tracking-tight ${light ? 'text-white' : 'text-brand-ink'}`}
    >
      {children}
    </motion.h2>
  </div>
);

// --- Main App ---

export default function App() {
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0].id);
  const [isOrderPopupOpen, setIsOrderPopupOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => setIsNavScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-brand-red flex flex-col items-center justify-center z-[100]">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-8"
        >
           <Utensils className="w-16 h-16 text-brand-gold" />
        </motion.div>
        <h1 className="text-white font-serif text-3xl tracking-wider">ZINNIA</h1>
        <div className="w-48 h-1 bg-white/20 mt-4 rounded-full overflow-hidden">
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="w-full h-full bg-brand-gold"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative font-sans overflow-x-hidden selection:bg-brand-gold selection:text-white">
      {/* --- Sticky Navbar --- */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isNavScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 md:px-10 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className={`text-2xl md:text-3xl font-serif font-bold tracking-tighter ${isNavScrolled ? 'text-brand-red' : 'text-white'}`}>
              ZINNIA<span className="text-brand-gold">.</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {NAVIGATION.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                className={`text-[12px] tracking-widest uppercase font-semibold transition-colors hover:text-brand-gold ${isNavScrolled ? 'text-brand-ink' : 'text-white'}`}
              >
                {item.name}
              </a>
            ))}
            <button 
              onClick={() => setIsOrderPopupOpen(true)}
              className={`btn-outline ${!isNavScrolled && 'text-white border-white/40 hover:bg-white hover:text-brand-red'}`}
            >
              Order Online
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-white" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className={isNavScrolled ? 'text-gray-900' : 'text-white'} /> : <MenuIcon className={isNavScrolled ? 'text-gray-900' : 'text-white'} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-8 lg:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-serif text-brand-red">ZINNIA</span>
              <button onClick={() => setIsMobileMenuOpen(false)}><X className="w-8 h-8 text-gray-900" /></button>
            </div>
            <div className="flex flex-col gap-8">
              {NAVIGATION.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif text-gray-800 border-b border-gray-100 pb-4"
                >
                  {item.name}
                </a>
              ))}
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsOrderPopupOpen(true);
                }}
                className="bg-brand-red text-white py-4 rounded-xl text-lg font-display uppercase tracking-widest"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Hero Section --- */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2069" 
            alt="Ranchi's Finest Dining" 
            className="w-full h-full object-cover brightness-[0.5] scale-105"
          />
          <div className="absolute inset-0 hero-gradient-overlay" />
        </div>
        
        <div className="container mx-auto px-4 z-10 text-center relative max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-brand-gold font-bold tracking-[6px] uppercase text-xs md:text-sm mb-6">
              Premium Dining & Delivery
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif mb-8 leading-[1.1] font-bold">
              Ranchi's Finest <br /> Multi-Cuisine Experience
            </h1>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
              <button 
                onClick={() => setIsOrderPopupOpen(true)}
                className="btn-red w-full sm:w-auto text-sm px-10 py-5"
              >
                Order Now
              </button>
              <a 
                href="#menu"
                className="btn-outline border-white text-white hover:bg-white hover:text-brand-ink w-full sm:w-auto text-sm px-10 py-5"
              >
                View Menu
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/50"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* --- About Section --- */}
      <section id="about" className="py-24 bg-brand-bg relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl relative z-10 border border-brand-gold/20">
                <img 
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2070" 
                  alt="Restaurant Ambiance" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-10 -left-10 p-8 bg-white rounded-lg shadow-xl z-20 hidden md:block border border-gray-100">
                <p className="text-3xl font-serif text-brand-red font-bold mb-1">15+</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Years of Expertise</p>
              </div>
            </motion.div>

            <div className="space-y-8">
              <SectionHeading subtitle="Our Story">The Heart of Ranchi's Dining</SectionHeading>
              <p className="text-gray-600 text-lg leading-relaxed">
                Located in the bustling hub of Kantatoli, Zinnia has grown from a passion project to Ranchi's favorite multi-cuisine destination. We believe that food is more than just sustenance; it's an experience that brings families together.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Whether you're looking for the smoky aroma of real Tandoor, the comfort of North Indian spices, or the thrill of Indo-Chinese flavors, our master chefs use only the freshest locally sourced ingredients.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div>
                  <h4 className="text-brand-red font-serif text-2xl mb-2">Heritage</h4>
                  <p className="text-sm text-gray-500">Bringing age-old recipes to modern plates.</p>
                </div>
                <div>
                  <h4 className="text-brand-red font-serif text-2xl mb-2">Hospitality</h4>
                  <p className="text-sm text-gray-500">Service that makes you feel at home.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Features Grid --- */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="premium-card p-10 text-center flex flex-col items-center hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-red/5 flex items-center justify-center mb-6 text-brand-red">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif mb-3">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Menu Section --- */}
      <section id="menu" className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Discover">Our Curated Menu</SectionHeading>
          
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {MENU_CATEGORIES.map((cat) => (
              <button 
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-8 py-3 rounded-sm font-semibold text-[11px] uppercase tracking-widest transition-all border ${
                  activeCategory === cat.id 
                    ? 'bg-brand-red text-white border-transparent shadow-md' 
                    : 'bg-white text-gray-500 border-gray-200 hover:border-brand-gold'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
            <AnimatePresence mode="wait">
              {MENU_ITEMS[activeCategory as keyof typeof MENU_ITEMS].map((item, i) => (
                <motion.div 
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex justify-between items-start gap-4 border-b border-gray-100 pb-6 group cursor-default"
                >
                  <div className="flex-1">
                    <h4 className="text-lg font-serif font-bold text-brand-ink mb-1 flex items-center gap-3">
                      {item.name}
                      {i === 0 && <span className="bg-[#FFF9E6] text-brand-gold text-[9px] px-2 py-0.5 rounded border border-brand-gold/30 uppercase tracking-wider font-bold">Popular</span>}
                    </h4>
                    <p className="text-gray-400 text-xs italic">{item.description}</p>
                  </div>
                  <span className="text-brand-red font-bold text-sm">{item.price}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="text-center mt-20">
             <button 
              onClick={() => setIsOrderPopupOpen(true)}
              className="btn-outline px-12 py-4"
             >
              Download Full Menu (PDF)
             </button>
          </div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="services" className="py-24 bg-brand-ink relative text-white">
        <div className="container mx-auto px-4 relative lg:px-8">
          <SectionHeading subtitle="Services" light>We Cater To Your Needs</SectionHeading>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-white/5 border border-white/10 p-10 rounded-xl hover:bg-white/10 transition-all cursor-default"
              >
                <div className="w-10 h-10 rounded-sm bg-brand-gold flex items-center justify-center mb-8">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-4">{service.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Gallery Section --- */}
      <section id="gallery" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Moments">Visual Experience</SectionHeading>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {[
              "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=2070",
              "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070",
              "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=2010",
              "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2070",
              "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=2070",
              "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=2070"
            ].map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl overflow-hidden shadow-lg group relative cursor-pointer"
              >
                <img src={img} alt="Gallery" className="w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-brand-red/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <div className="bg-white p-4 rounded-full"><MenuIcon className="text-brand-red" /></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Reviews Section --- */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Testimonials">Guest Experiences</SectionHeading>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={i}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100"
              >
                <div className="flex text-brand-gold mb-6">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-8 italic text-lg line-clamp-3">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center text-white font-serif text-xl">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg">{review.name}</h4>
                    <p className="text-xs text-gray-400 font-display uppercase tracking-widest">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 min-h-[600px]">
            <div className="space-y-12">
              <SectionHeading subtitle="Connect">Find Us Locally</SectionHeading>
              
              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="p-4 bg-brand-red/5 rounded-2xl text-brand-red">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">Our Address</h4>
                    <p className="text-gray-500">Opposite Kali Mandir, Kantatoli Chowk, <br />Ranchi, Jharkhand - 834001</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="p-4 bg-brand-red/5 rounded-2xl text-brand-red">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">Call for Booking</h4>
                    <p className="text-gray-500 font-display">+91 73600 66133</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="p-4 bg-brand-red/5 rounded-2xl text-brand-red">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">Opening Hours</h4>
                    <p className="text-gray-500">Mon - Sun: 11:00 AM - 11:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex gap-4">
                 <a 
                   href="https://wa.me/917360066133" 
                   target="_blank" 
                   rel="noreferrer"
                   className="flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full hover:bg-green-700 transition-all font-display uppercase tracking-widest text-sm"
                 >
                   <MessageCircle className="w-5 h-5" /> WhatsApp Order
                 </a>
              </div>
            </div>

            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-gray-50">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14652.887258414436!2d85.3444857!3d23.3621415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIxJzQzLjciTiA4NfKwMjAnNDAuMiJF!5e0!3m2!1sen!2sin!4v1642154425632!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '450px' }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Google Maps"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-brand-ink text-white pt-24 pb-12 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-bold tracking-tighter">ZINNIA<span className="text-brand-gold">.</span></h2>
              <p className="text-gray-500 text-xs leading-relaxed">
                Ranchi's finest multi-cuisine dining experience. Authenticity, passion, and premium quality since 2018.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-8 text-brand-gold">Contact</h3>
              <ul className="space-y-4 text-xs text-gray-500">
                <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-brand-gold" /> Kantatoli, Ranchi, Jharkhand</li>
                <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-brand-gold" /> +91 73600 66133</li>
                <li className="flex items-center gap-3"><Clock className="w-4 h-4 text-brand-gold" /> 11:00 AM - 11:00 PM</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-8 text-brand-gold">Legal</h3>
              <ul className="space-y-4 text-xs text-gray-500">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Refund Policy</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-8 text-brand-gold">Newsletter</h3>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-white/5 border border-white/10 rounded-sm py-3 px-4 focus:outline-none focus:border-brand-gold text-xs flex-1"
                />
                <button className="bg-brand-gold text-white px-5 rounded-sm text-[10px] uppercase font-bold tracking-widest hover:bg-yellow-600 transition-colors">Join</button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-[10px] tracking-widest uppercase font-bold">
            <p>© 2026 Zinnia Multi-Cuisine Restaurant</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Facebook</a>
              <a href="#" className="hover:text-white transition-colors">WhatsApp</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Floating Helpers --- */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
        {/* Scroll To Top */}
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-14 h-14 bg-white shadow-2xl flex items-center justify-center rounded-full text-brand-red border border-gray-100"
        >
          <ArrowUp className="w-6 h-6" />
        </motion.button>
        
        {/* WhatsApp */}
        <motion.a 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="https://wa.me/917360066133"
          className="w-14 h-14 bg-green-500 shadow-2xl flex items-center justify-center rounded-full text-white"
        >
          <MessageCircle className="w-8 h-8" />
        </motion.a>
      </div>

      {/* --- Order Popup Modal --- */}
      <AnimatePresence>
        {isOrderPopupOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsOrderPopupOpen(false)}
               className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-lg rounded-xl overflow-hidden relative z-10 shadow-2xl text-gray-900 border border-gray-100"
            >
              <div className="bg-brand-ink p-8 text-white text-center relative border-b-4 border-brand-gold">
                <button 
                  onClick={() => setIsOrderPopupOpen(false)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white"
                >
                  <X />
                </button>
                <Utensils className="w-10 h-10 mx-auto mb-4 text-brand-gold" />
                <h2 className="text-3xl font-serif font-bold mb-2">Place Your Order</h2>
                <p className="text-brand-gold text-[10px] uppercase font-bold tracking-widest">Contacting Kantatoli Branch</p>
              </div>
              
              <form className="p-10 space-y-8" onSubmit={(e) => { e.preventDefault(); alert('Order received! We will contact you soon.'); setIsOrderPopupOpen(false); }}>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                  <input required type="text" className="w-full bg-brand-bg border border-gray-100 py-4 px-4 rounded-sm focus:border-brand-gold outline-none transition-colors text-sm" placeholder="e.g. Rahul Sharma" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Mobile Number</label>
                  <input required type="tel" className="w-full bg-brand-bg border border-gray-100 py-4 px-4 rounded-sm focus:border-brand-gold outline-none transition-colors text-sm" placeholder="+91" />
                </div>
                
                <button 
                  type="submit"
                  className="btn-red w-full py-5 text-sm"
                >
                  Confirm Order Request
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
