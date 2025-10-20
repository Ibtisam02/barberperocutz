import React, { useState, useEffect } from 'react';
import { Scissors, Clock, MapPin, Phone, Star, Award, Users, TrendingUp, Sparkles, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [animatedStats, setAnimatedStats] = useState({ clients: 0, experience: 0, rating: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);

  const testimonials = [
    {
      name: "Michael Johnson",
      text: "Best haircut I've ever had! The attention to detail is incredible. Elite Cuts never disappoints.",
      rating: 5,
      image: "👨‍💼"
    },
    {
      name: "David Martinez",
      text: "The atmosphere is amazing and the barbers are true professionals. Worth every penny!",
      rating: 5,
      image: "👨‍🦱"
    },
    {
      name: "James Williams",
      text: "Been coming here for 3 years. Consistent quality, friendly service, and always on time.",
      rating: 5,
      image: "🧔‍♂️"
    }
  ];

  const services = [
    { 
      icon: "✂️", 
      title: "Precision Cuts", 
      description: "Expert styling tailored to your face shape and personal style",
      color: "from-amber-500 to-orange-600"
    },
    { 
      icon: "🪒", 
      title: "Classic Shaves", 
      description: "Hot towel treatments and straight razor shaves for the ultimate experience",
      color: "from-orange-500 to-red-600"
    },
    { 
      icon: "🧔", 
      title: "Beard Grooming", 
      description: "Sculpting and maintaining your beard to perfection",
      color: "from-amber-600 to-yellow-600"
    },
    { 
      icon: "💈", 
      title: "Full Service", 
      description: "Complete grooming packages combining multiple services",
      color: "from-red-500 to-pink-600"
    }
  ];

  const whyChooseUs = [
    { icon: <Award className="w-8 h-8" />, title: "Award Winning", desc: "Best Barbershop 2023" },
    { icon: <Users className="w-8 h-8" />, title: "Expert Team", desc: "Master Barbers with 15+ years" },
    { icon: <Sparkles className="w-8 h-8" />, title: "Premium Products", desc: "Top-tier grooming brands" },
    { icon: <TrendingUp className="w-8 h-8" />, title: "5000+ Clients", desc: "Trusted by thousands" }
  ];

  // Animated statistics
  useEffect(() => {
    const timer = setTimeout(() => {
      if (animatedStats.clients < 5000) {
        setAnimatedStats(prev => ({
          clients: Math.min(prev.clients + 150, 5000),
          experience: Math.min(prev.experience + 0.5, 15),
          rating: Math.min(prev.rating + 0.15, 4.9)
        }));
      }
    }, 30);
    return () => clearTimeout(timer);
  }, [animatedStats]);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 bg-zinc-900/80 backdrop-blur-lg border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative">
                <Scissors className="text-amber-500 w-10 h-10 transform group-hover:rotate-45 transition-transform duration-500" />
                <div className="absolute inset-0 bg-amber-500/20 blur-xl group-hover:bg-amber-500/40 transition-all duration-500"></div>
              </div>
              <div>
                <span className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">PeroCutz</span>
                <p className="text-xs text-gray-400 tracking-widest">BARBERSHOP</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <a href="tel:+15551234567" className="hidden md:flex items-center space-x-2 text-amber-500 hover:text-amber-400 transition">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">0000000000</span>
              </a>
              <Link target='_blank' to={"https://ibtisamlszh.setmore.com"} className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-black font-bold px-6 py-3 rounded-full transition transform hover:scale-105 shadow-lg shadow-amber-500/50">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block">
                <div className="bg-amber-500/20 backdrop-blur-sm border border-amber-500/50 rounded-full px-6 py-2 text-amber-400 text-sm font-semibold tracking-wide">
                  ✨ PREMIUM GROOMING EXPERIENCE
                </div>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none">
                <span className="block text-white">Where</span>
                <span className="block text-transparent bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text animate-gradient">Style</span>
                <span className="block text-white">Meets Art</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-xl">
                Experience the perfect blend of traditional barbering craftsmanship and contemporary style. Where every cut is a masterpiece and every client leaves feeling exceptional.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link target='_blank' to={"https://ibtisamlszh.setmore.com"} className="group bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-black font-bold px-8 py-4 rounded-full transition transform hover:scale-105 shadow-2xl shadow-amber-500/30 flex items-center space-x-2">
                  <span>Book Appointment</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500/10 font-semibold px-8 py-4 rounded-full transition backdrop-blur-sm">
                  View Services
                </button>
              </div>

              {/* Animated Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                    {Math.floor(animatedStats.clients)}+
                  </div>
                  <div className="text-gray-400 text-sm mt-2 font-semibold">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                    {Math.floor(animatedStats.experience)}+
                  </div>
                  <div className="text-gray-400 text-sm mt-2 font-semibold">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                    {animatedStats.rating.toFixed(1)}
                  </div>
                  <div className="text-gray-400 text-sm mt-2 font-semibold flex items-center justify-center">
                    <Star className="w-4 h-4 fill-amber-500 text-amber-500 mr-1" />
                    Rating
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Service Cards */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                {services.map((service, index) => (
                  <div
                    key={index}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className={`relative bg-zinc-800/50 backdrop-blur-sm border border-amber-500/30 rounded-3xl p-6 cursor-pointer transition-all duration-500 ${
                      hoveredCard === index ? 'scale-110 z-10 shadow-2xl shadow-amber-500/30' : 'scale-100'
                    }`}
                    style={{
                      transform: hoveredCard === index ? 'translateY(-10px)' : 'translateY(0)'
                    }}
                  >
                    <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.color} opacity-0 ${
                      hoveredCard === index ? 'opacity-10' : ''
                    } transition-opacity duration-500`}></div>
                    
                    <div className="relative">
                      <div className="text-5xl mb-4 transform transition-transform duration-500" style={{
                        transform: hoveredCard === index ? 'scale(1.2) rotate(10deg)' : 'scale(1)'
                      }}>
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-white">{service.title}</h3>
                      <p className="text-sm text-gray-400">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-24 bg-zinc-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              Why <span className="text-transparent bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text">PeroCutz?</span>
            </h2>
            <p className="text-xl text-gray-400">Excellence in every detail, perfection in every cut</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-zinc-800 to-zinc-900 border border-amber-500/30 rounded-2xl p-8 hover:border-amber-500 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/20 hover:-translate-y-2"
              >
                <div className="text-amber-500 mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/5 to-amber-500/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              Client <span className="text-transparent bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text">Love</span>
            </h2>
            <p className="text-xl text-gray-400">Hear from our satisfied clients</p>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 border border-amber-500/30 rounded-3xl p-12 shadow-2xl">
              <div className="text-center space-y-6">
                <div className="text-7xl mx-auto">{testimonials[currentTestimonial].image}</div>
                <div className="flex justify-center space-x-1">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-2xl text-gray-300 italic leading-relaxed">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <p className="text-xl font-bold text-amber-500">
                  - {testimonials[currentTestimonial].name}
                </p>
              </div>
            </div>

            {/* Testimonial Indicators */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'w-8 bg-amber-500' : 'w-2 bg-gray-600'
                  }`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="relative py-24 bg-zinc-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h2 className="text-5xl font-black">
                Visit <span className="text-transparent bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text">Us Today</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group cursor-pointer">
                  <div className="bg-amber-500/20 p-4 rounded-2xl group-hover:bg-amber-500/30 transition">
                    <MapPin className="w-8 h-8 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Location</h3>
                    <p className="text-gray-400 text-lg">
                      123 Main Street<br />
                      Downtown District<br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group cursor-pointer">
                  <div className="bg-amber-500/20 p-4 rounded-2xl group-hover:bg-amber-500/30 transition">
                    <Clock className="w-8 h-8 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Hours</h3>
                    <p className="text-gray-400">Mon-Fri: 9AM - 7PM</p>
                    <p className="text-gray-400">Sat: 9AM - 6PM</p>
                    <p className="text-gray-400">Sun: 10AM - 4PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group cursor-pointer">
                  <div className="bg-amber-500/20 p-4 rounded-2xl group-hover:bg-amber-500/30 transition">
                    <Phone className="w-8 h-8 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Contact</h3>
                    <p className="text-gray-400 text-lg">+1 (555) 123-4567</p>
                    <p className="text-gray-400">info@elitecuts.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 backdrop-blur-sm border border-amber-500/30 rounded-3xl p-12 flex items-center justify-center">
              <div className="text-center space-y-6">
                <Scissors className="w-24 h-24 text-amber-500 mx-auto animate-pulse" />
                <h3 className="text-3xl font-bold">Ready for a Fresh Look?</h3>
                <p className="text-gray-300 text-lg">Book your appointment today and experience the Elite Cuts difference</p>
                <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-black font-bold px-10 py-5 rounded-full transition transform hover:scale-110 shadow-2xl shadow-amber-500/50 text-lg">
                  Schedule Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 bg-zinc-950 border-t border-amber-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex items-center justify-center space-x-3">
            <Scissors className="text-amber-500 w-8 h-8" />
            <span className="text-2xl font-bold text-amber-500">Elite Cuts</span>
          </div>
          <p className="text-gray-400">© 2025 Elite Cuts Barbershop. All rights reserved.</p>
          <p className="text-gray-500">Where tradition meets modern excellence</p>
        </div>
      </footer>
    </div>
  );
}