'use client'

import { useState, useEffect } from 'react'

export default function Hero() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="text-2xl font-bold">JR&apos;s Grooming Lounge</div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="hover:text-primary-400 transition-colors">About</a>
              <a href="#gallery" className="hover:text-primary-400 transition-colors">Gallery</a>
              <a href="#booking" className="hover:text-primary-400 transition-colors">Book Now</a>
              <a href="#contact" className="hover:text-primary-400 transition-colors">Contact</a>
            </div>
            <a 
              href="https://www.instagram.com/cutsbyjr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-2xl hover:text-primary-400 transition-colors"
              aria-label="Instagram"
            >
              📷
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          JR&apos;s Grooming Lounge
        </h1>
        <p className="text-xl md:text-2xl mb-4 text-gray-300">
          Celebrity Barber in Oakland, California
        </p>
        <p className="text-lg md:text-xl mb-8 text-gray-400 max-w-2xl mx-auto">
          Where style meets precision. Trusted by artists, rappers, and celebrities.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#booking"
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Book Appointment
          </a>
          <a 
            href="#gallery"
            className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all"
          >
            View Gallery
          </a>
        </div>
        <div className="mt-12 text-2xl font-semibold text-primary-400">
          $50 per cut
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  )
}

