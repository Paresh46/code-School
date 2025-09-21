import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Intro: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  // Slide content with professional images and matching text
  const slides = [
    {
      title: 'Innovative Digital Solutions',
      subtitle: 'Transforming ideas into powerful digital experiences',
      description: 'We create cutting-edge solutions that drive growth and innovation for businesses of all sizes.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      color: 'from-blue-600 to-cyan-500',
      cta: 'Discover Our Process'
    },
    {
      title: 'Web & Mobile Development',
      subtitle: 'Crafting responsive, user-centric applications',
      description: 'From concept to deployment, we build scalable solutions that perform flawlessly across all devices.',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      color: 'from-purple-600 to-indigo-500',
      cta: 'View Our Projects'
    },
    {
      title: 'Data-Driven Insights',
      subtitle: 'Leveraging analytics for strategic decisions',
      description: 'Turn your data into actionable intelligence with our advanced analytics and visualization tools.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      color: 'from-green-600 to-teal-500',
      cta: 'Explore Solutions'
    },
    {
      title: 'Internet of Things',
      subtitle: 'Connecting physical devices to the digital world',
      description: 'We develop IoT solutions that collect, analyze, and leverage data from connected devices to drive efficiency.',
      image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      color: 'from-red-600 to-pink-500',
      cta: 'Explore IoT Solutions'
    },
    {
      title: 'Professional IT Training',
      subtitle: 'Empowering teams with cutting-edge skills',
      description: 'Our comprehensive training programs equip your workforce with the latest technologies and methodologies.',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      color: 'from-orange-500 to-amber-500',
      cta: 'Learn About Courses'
    }
  ];

  useEffect(() => {
    // GSAP animations for initial load
    const tl = gsap.timeline();
    
    // Animate the entire content container
    if (contentRef.current) {
      tl.fromTo(contentRef.current, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      );
    }

    // Bounce animation for scroll indicator
    gsap.to(scrollIndicatorRef.current, {
      y: 15,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      delay: 1
    });

    // Floating particles animation
    const particles = heroRef.current?.querySelectorAll('.particle');
    particles?.forEach((particle, i) => {
      gsap.to(particle, {
        y: -20,
        x: i % 2 === 0 ? 10 : -10,
        duration: 3 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 2
      });
    });

    // Clean up ScrollTrigger on component unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Update text content when slide changes
  useEffect(() => {
    if (contentRef.current) {
      // Fade out and in content on slide change
      gsap.to(contentRef.current, {
        opacity: 0,
        duration: 0.5,
        y: -20,
        onComplete: () => {
          gsap.to(contentRef.current, {
            opacity: 1,
            duration: 0.8,
            y: 0
          });
        }
      });
    }
  }, [activeSlide]);

  // Progress bar animation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 0;
        }
        return prev + 0.5;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [activeSlide]);

  return (
    <div className="relative bg-gray-900">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Swiper */}
        <div className="absolute inset-0 z-0">
          <Swiper
            modules={[Autoplay, EffectFade, Pagination]}
            effect="fade"
            speed={2000}
            autoplay={{ 
              delay: 6000, 
              disableOnInteraction: false,
            }}
            className="h-full w-full"
            onSlideChange={(swiper) => {
              setActiveSlide(swiper.activeIndex);
              setProgress(0);
            }}
            loop={true}
            pagination={{
              el: '.custom-pagination',
              clickable: true,
              renderBullet: function (index, className) {
                return `<span class="${className}">
                  <svg viewBox="0 0 40 40" class="progress-circle">
                    <circle cx="20" cy="20" r="18" class="circle-background"></circle>
                    <circle cx="20" cy="20" r="18" class="circle-progress" 
                      style="stroke-dashoffset: ${index === activeSlide ? 113 - (113 * progress) / 100 : 113}"></circle>
                  </svg>
                </span>`;
              },
            }}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div 
                  className="h-full w-full bg-cover bg-center bg-no-repeat transition-all duration-10000 ease-linear"
                  style={{ 
                    backgroundImage: `url(${slide.image})`,
                    transform: index === activeSlide ? 'scale(1.1)' : 'scale(1)'
                  }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60`}></div>
                  <div className={`absolute inset-0 bg-gradient-to-b ${slide.color} opacity-25 mix-blend-soft-light`}></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Animated particles background */}
        <div className="absolute inset-0 z-1 opacity-40">
          <div className="particle absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-blue-500"></div>
          <div className="particle absolute top-1/3 right-1/4 w-2 h-2 rounded-full bg-purple-500"></div>
          <div className="particle absolute bottom-1/4 left-1/3 w-4 h-4 rounded-full bg-cyan-500"></div>
          <div className="particle absolute bottom-1/3 right-1/3 w-3 h-3 rounded-full bg-indigo-400"></div>
          <div className="particle absolute top-1/2 left-1/5 w-2 h-2 rounded-full bg-teal-400"></div>
          <div className="particle absolute bottom-1/5 right-1/5 w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="particle absolute top-1/5 right-1/5 w-2 h-2 rounded-full bg-pink-500"></div>
          <div className="particle absolute bottom-1/2 left-1/4 w-3 h-3 rounded-full bg-red-400"></div>
        </div>

        {/* Content overlay */}
        <div ref={contentRef} className="relative z-10 text-center text-white px-4 md:px-8 max-w-4xl mx-auto opacity-0">
          <div className="mb-2">
            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent tracking-widest">
              ELEVATETECH
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            {slides[activeSlide].title}
          </h1>
          
          <p className="text-xl md:text-2xl mb-6 max-w-3xl mx-auto text-gray-300 font-light">
            {slides[activeSlide].subtitle}
          </p>
          
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            {slides[activeSlide].description}
          </p>
          
          <p className="text-base md:text-lg mb-8 text-gray-300 font-medium">
            Founded by <span className="text-blue-300 font-semibold bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">Prathamesh Sakhare</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className={`group relative bg-gradient-to-r ${slides[activeSlide].color} hover:shadow-2xl text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg overflow-hidden`}
            >
              <span className="relative z-10 flex items-center justify-center">
                {slides[activeSlide].cta}
                <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </button>
            
            <button className="group relative bg-transparent hover:bg-white/10 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 border border-white/30 hover:border-white/60 flex items-center">
              <span className="relative z-10">Learn More</span>
              <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Custom pagination with progress circles */}
        <div className="custom-pagination absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex space-x-2"></div>

        {/* Scroll indicator */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="flex flex-col items-center">
            <span className="text-sm text-gray-300 mb-2 font-light">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-300 rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>

        {/* Social links */}
        <div className="absolute left-8 bottom-8 z-10 hidden md:flex flex-col space-y-4">
          {[
            { name: 'Facebook', icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
            { name: 'Twitter', icon: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10 10 0 01-3.127 1.195 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
            { name: 'LinkedIn', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
            { name: 'Instagram', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' }
          ].map((social, index) => (
            <a key={index} href="#" className="text-gray-400 hover:text-white transition-colors duration-300" aria-label={social.name}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d={social.icon} />
              </svg>
            </a>
          ))}
        </div>

        {/* Contact info */}
        <div className="absolute right-8 bottom-8 z-10 hidden md:block">
          <div className="text-right text-gray-400 text-sm">
            <p className="hover:text-white transition-colors duration-300">contact@elevatetech.com</p>
            <p className="mt-1 hover:text-white transition-colors duration-300">+1 (123) 456-7890</p>
          </div>
        </div>
      </section>

      {/* Custom CSS for progress circles */}
      <style>
        {`
          .custom-pagination .swiper-pagination-bullet {
            width: 40px;
            height: 40px;
            background: transparent;
            opacity: 1;
            position: relative;
            margin: 0 8px;
          }
          
          .progress-circle {
            width: 100%;
            height: 100%;
          }
          
          .circle-background {
            fill: none;
            stroke: rgba(255, 255, 255, 0.3);
            stroke-width: 2;
          }
          
          .circle-progress {
            fill: none;
            stroke: white;
            stroke-width: 2;
            stroke-dasharray: 113;
            stroke-dashoffset: 113;
            transition: stroke-dashoffset 0.1s linear;
            transform: rotate(-90deg);
            transform-origin: 50% 50%;
          }
          
          .custom-pagination .swiper-pagination-bullet-active .circle-progress {
            stroke-dashoffset: 0;
            transition: stroke-dashoffset 6s linear;
          }
        `}
      </style>
    </div>
  );
};

export default Intro;