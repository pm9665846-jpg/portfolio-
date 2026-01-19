'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

const Homepage = () => {
  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '5+', label: 'Years Experience' },
    { number: '30+', label: 'Happy Clients' },
    { number: '100%', label: 'Satisfaction Rate' }
  ]

  const topSkills = [
    { name: 'React', level: 90 },
    { name: 'Next.js', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'Node.js', level: 75 }
  ]

  const featuredProjects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution built with Next.js, TypeScript, and MongoDB.',
      image: '🛒',
      technologies: ['Next.js', 'TypeScript', 'MongoDB'],
      link: '/services'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates.',
      image: '📋',
      technologies: ['React', 'Node.js', 'Socket.io'],
      link: '/services'
    }
  ]

  const [isVisible, setIsVisible] = useState(false)
  const [animatedStats, setAnimatedStats] = useState(stats.map(() => false))
  const [skillAnimations, setSkillAnimations] = useState(topSkills.map(() => false))
  const statsRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains('stats-section')) {
              stats.forEach((_, index) => {
                setTimeout(() => {
                  setAnimatedStats((prev) => {
                    const newState = [...prev]
                    newState[index] = true
                    return newState
                  })
                }, index * 200)
              })
            }
            if (entry.target.classList.contains('skills-section')) {
              topSkills.forEach((_, index) => {
                setTimeout(() => {
                  setSkillAnimations((prev) => {
                    const newState = [...prev]
                    newState[index] = true
                    return newState
                  })
                }, index * 150)
              })
            }
          }
        })
      },
      { threshold: 0.3 }
    )

    if (statsRef.current) {
      statsRef.current.classList.add('stats-section')
      observer.observe(statsRef.current)
    }
    if (skillsRef.current) {
      skillsRef.current.classList.add('skills-section')
      observer.observe(skillsRef.current)
    }
    if (projectsRef.current) {
      observer.observe(projectsRef.current)
    }
    if (aboutRef.current) {
      observer.observe(aboutRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 overflow-x-hidden w-full relative">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50/20 via-emerald-50/15 to-cyan-50/20 dark:from-teal-950/10 dark:via-emerald-950/8 dark:to-cyan-950/10 animate-gradient"></div>
        
        {/* Floating Shapes */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-400/15 dark:bg-teal-500/8 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-emerald-400/15 dark:bg-emerald-500/8 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-cyan-400/15 dark:bg-cyan-500/8 rounded-full blur-3xl animate-float-slowest"></div>
        <div className="absolute bottom-40 right-1/3 w-64 h-64 bg-teal-500/15 dark:bg-teal-600/8 rounded-full blur-3xl animate-float-slow"></div>
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(20, 184, 166, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(20, 184, 166, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            animation: 'gridMove 20s linear infinite'
          }}></div>
        </div>
      </div>

      {/* Content Container with relative positioning */}
      <div className="relative z-10">
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes float-slow {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -30px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        @keyframes float-slower {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-40px, 40px) scale(1.15);
          }
        }
        @keyframes float-slowest {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(50px, -20px) scale(1.05);
          }
          50% {
            transform: translate(20px, 50px) scale(0.95);
          }
          75% {
            transform: translate(-30px, 30px) scale(1.1);
          }
        }
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes gridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes progressBar {
          from {
            width: 0%;
          }
        }
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes spin-slow-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 15s ease infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 25s linear infinite;
        }
        .animate-float-slow {
          animation: float-slow 20s ease-in-out infinite;
        }
        .animate-float-slower {
          animation: float-slower 25s ease-in-out infinite;
        }
        .animate-float-slowest {
          animation: float-slowest 30s ease-in-out infinite;
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
        }
        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-scaleIn {
          animation: scaleIn 0.6s ease-out forwards;
        }
        .animate-progress {
          animation: progressBar 1.5s ease-out forwards;
        }
        .delay-100 {
          animation-delay: 0.1s;
          opacity: 0;
        }
        .delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
        }
        .delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
        }
        .delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
        }
        .delay-500 {
          animation-delay: 0.5s;
          opacity: 0;
        }
        .delay-600 {
          animation-delay: 0.6s;
          opacity: 0;
        }
      `}</style>

      {/* Hero Section - Redesigned */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 min-h-[85vh] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
          {/* Left Column - Content */}
          <div className={`space-y-6 ${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 dark:bg-teal-900/30 rounded-full border border-teal-200 dark:border-teal-800">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              <span className="text-sm font-medium text-teal-700 dark:text-teal-300">Available for new projects</span>
            </div>

            {/* Greeting */}
            <p className={`text-base md:text-lg text-teal-600 dark:text-teal-400 font-medium ${isVisible ? 'animate-fadeInUp delay-100' : 'opacity-0'}`}>
              Hi, I'm
            </p>
            
            {/* Name with gradient */}
            <h1 className={`text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight ${isVisible ? 'animate-fadeInUp delay-200' : 'opacity-0'}`}>
              <span className="text-slate-900 dark:text-slate-100">Prachi</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600">
                Mishra
              </span>
            </h1>
            
            {/* Title with animated typing effect */}
            <div className={`flex items-center gap-3 flex-wrap ${isVisible ? 'animate-fadeInUp delay-300' : 'opacity-0'}`}>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-700 dark:text-slate-300">
                Full Stack Developer
              </h2>
              <div className="w-1 h-8 bg-gradient-to-b from-teal-600 to-cyan-600 animate-pulse"></div>
            </div>
            
            {/* Description */}
            <p className={`text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl ${isVisible ? 'animate-fadeInUp delay-400' : 'opacity-0'}`}>
              I create beautiful, functional, and user-centered digital experiences. 
              Passionate about clean code, modern design, and bringing ideas to life through technology.
            </p>
            
            {/* Quick Stats */}
            <div className={`flex flex-wrap gap-6 py-4 ${isVisible ? 'animate-fadeInUp delay-500' : 'opacity-0'}`}>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">2+</span>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Years</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Experience</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">14+</span>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Projects</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Completed</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">23+</span>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Happy</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Clients</p>
                </div>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 pt-4 ${isVisible ? 'animate-fadeInUp delay-600' : 'opacity-0'}`}>
              <Link
                href="/contact"
                className="group relative bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-semibold overflow-hidden transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get In Touch
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-teal-700 via-emerald-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Link>
              <Link
                href="/services"
                className="group bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-8 py-4 rounded-xl font-semibold border-2 border-slate-300 dark:border-slate-700 hover:border-teal-600 dark:hover:border-teal-500 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 flex items-center justify-center gap-2"
              >
                View My Work
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </Link>
            </div>
            
            {/* Social Links */}
            <div className={`flex items-center gap-4 pt-4 ${isVisible ? 'animate-fadeIn delay-700' : 'opacity-0'}`}>
              <span className="text-sm text-slate-500 dark:text-slate-400">Follow me:</span>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all duration-300 transform hover:scale-110 hover:rotate-6">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all duration-300 transform hover:scale-110 hover:rotate-6">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all duration-300 transform hover:scale-110 hover:rotate-6">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all duration-300 transform hover:scale-110 hover:rotate-6">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div className={`relative flex items-center justify-center ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
            {/* Main Profile Circle */}
            <div className="relative w-48 h-48 md:w-56 md:h-56">
              {/* Outer Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400/20 via-emerald-400/20 to-cyan-400/20 dark:from-teal-500/10 dark:via-emerald-500/10 dark:to-cyan-500/10 rounded-full blur-2xl animate-pulse"></div>
              
              {/* Profile Circle */}
              <div className="relative w-full h-full bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 rounded-full flex items-center justify-center shadow-2xl ring-4 ring-teal-200/30 dark:ring-teal-900/20 transform hover:scale-105 transition-transform duration-500 animate-float">
                <span className="text-white font-bold text-4xl md:text-5xl">PM</span>
              </div>

              {/* Floating Tech Badges */}
              <div className="absolute -top-2 -right-2 bg-white dark:bg-slate-800 rounded-lg shadow-xl p-2 border border-slate-200 dark:border-slate-700 transform hover:scale-110 transition-transform animate-float-slow">
                <div className="text-lg">⚛️</div>
                <p className="text-[10px] font-semibold text-slate-900 dark:text-slate-100 mt-0.5">React</p>
              </div>
              
              <div className="absolute top-1/2 -left-4 bg-white dark:bg-slate-800 rounded-lg shadow-xl p-2 border border-slate-200 dark:border-slate-700 transform hover:scale-110 transition-transform animate-float-slower">
                <div className="text-lg">▲</div>
                <p className="text-[10px] font-semibold text-slate-900 dark:text-slate-100 mt-0.5">Next.js</p>
              </div>
              
              <div className="absolute -bottom-4 left-1/4 bg-white dark:bg-slate-800 rounded-lg shadow-xl p-2 border border-slate-200 dark:border-slate-700 transform hover:scale-110 transition-transform animate-float-slowest">
                <div className="text-lg">💻</div>
                <p className="text-[10px] font-semibold text-slate-900 dark:text-slate-100 mt-0.5">TypeScript</p>
              </div>

              {/* Decorative Circles */}
              <div className="absolute top-0 left-0 w-12 h-12 border-2 border-teal-300/30 dark:border-teal-600/20 rounded-full animate-spin-slow"></div>
              <div className="absolute bottom-0 right-0 w-10 h-10 border-2 border-cyan-300/30 dark:border-cyan-600/20 rounded-full animate-spin-slow-reverse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm py-16 border-y border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`text-center transform transition-all duration-500 ${animatedStats[index] ? 'animate-scaleIn' : 'opacity-0 scale-75'}`}
              >
                <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-600 dark:text-slate-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section ref={aboutRef} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 mx-auto mb-6"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="opacity-0 animate-slideInLeft">
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                I'm a passionate Full Stack Developer with over 2 years of experience building web applications 
                that make a difference. I love turning complex problems into simple, beautiful, and intuitive solutions.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
                or sharing my knowledge through blog posts and tutorials.
              </p>
              <Link
                href="/about"
                className="inline-block bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:from-teal-700 hover:via-emerald-700 hover:to-cyan-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Learn More About Me
              </Link>
            </div>
            <div className="flex justify-center lg:justify-end opacity-0 animate-slideInRight">
              <div className="w-64 h-64 bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 rounded-lg flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform duration-300 ring-4 ring-teal-200/50 dark:ring-teal-900/30">
                <span className="text-white font-bold text-6xl">PM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Preview Section */}
      <section ref={skillsRef} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm py-20 border-y border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Skills & Technologies
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 mx-auto mb-6"></div>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Here are some of my core technologies and skills I work with
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-8">
            {topSkills.map((skill, index) => (
              <div 
                key={index} 
                className={`bg-slate-50 dark:bg-slate-800/50 rounded-lg p-6 transform transition-all duration-500 border border-slate-200/50 dark:border-slate-700/50 ${skillAnimations[index] ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'}`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-900 dark:text-slate-100 font-medium">{skill.name}</span>
                  <span className="text-slate-600 dark:text-slate-400 text-sm">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 h-2.5 rounded-full transition-all duration-1000 ${skillAnimations[index] ? 'animate-progress' : ''}`}
                    style={{ width: skillAnimations[index] ? `${skill.level}%` : '0%' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/about"
              className="inline-block text-teal-600 dark:text-teal-400 font-medium hover:underline transform hover:scale-105 transition-transform"
            >
              View All Skills →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section ref={projectsRef} className="py-20 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent dark:via-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-teal-100 dark:bg-teal-900/30 rounded-full mb-4">
              <span className="text-sm font-semibold text-teal-700 dark:text-teal-300">Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-100 mb-4">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600">Projects</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Showcasing innovative solutions and creative implementations
            </p>
          </div>
          
          <div className="space-y-12 mb-12">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className={`group relative flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-12 opacity-0 animate-fadeInUp`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Project Image/Icon Section */}
                <div className="relative flex-shrink-0 w-full lg:w-1/2">
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 shadow-2xl transform group-hover:scale-[1.02] transition-all duration-500">
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    
                    {/* Icon/Emoji */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-8xl md:text-9xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                        {project.image}
                      </div>
                    </div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                    <div className="absolute bottom-4 left-4 w-16 h-16 bg-cyan-300/20 rounded-full blur-lg"></div>
                    
                    {/* Corner Accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-bl-full"></div>
                  </div>
                  
                  {/* Floating Badge */}
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 lg:left-4 lg:translate-x-0 bg-white dark:bg-slate-800 rounded-xl shadow-xl px-4 py-2 border border-slate-200 dark:border-slate-700">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Featured</span>
                  </div>
                </div>

                {/* Project Content Section */}
                <div className="flex-1 w-full lg:w-1/2 space-y-4">
                  {/* Project Number */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center text-white font-bold">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-teal-600 to-transparent"></div>
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-4 py-2 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/20 text-teal-700 dark:text-teal-300 text-sm font-medium rounded-lg border border-teal-200 dark:border-teal-800 transform hover:scale-105 hover:shadow-md transition-all duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <div className="pt-4">
                    <Link
                      href={project.link}
                      className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-teal-700 hover:via-emerald-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      View Project
                      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl font-semibold border-2 border-slate-300 dark:border-slate-700 hover:border-teal-600 dark:hover:border-teal-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Explore All Projects
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 animate-fadeInUp">
            Let's Work Together
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto animate-fadeInUp delay-200">
            Have a project in mind? I'm always open to discussing new opportunities and creative ideas.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-teal-600 px-8 py-3 rounded-lg font-medium hover:bg-slate-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:scale-105 animate-fadeInUp delay-300"
          >
            Get In Touch
          </Link>
        </div>
      </section>
      </div>
    </div>
  )
}

export default Homepage
