'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'

const Projects = () => {
  const [expandedProject, setExpandedProject] = useState<number | null>(null)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution built with Next.js, TypeScript, and MongoDB. Features include user authentication, payment processing, and admin dashboard.',
      longDescription: 'This comprehensive e-commerce platform provides a seamless shopping experience with advanced features including secure payment processing via Stripe, real-time inventory management, order tracking, and a powerful admin dashboard for managing products, orders, and customers.',
      image: '🛒',
      technologies: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Stripe'],
      github: '#',
      live: '#',
      featured: true,
      stats: { users: '10K+', rating: '4.8', uptime: '99.9%' }
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      longDescription: 'Built for modern teams, this application enables seamless collaboration with real-time synchronization, intuitive drag-and-drop task organization, team workspaces, file attachments, and comprehensive notification system.',
      image: '📋',
      technologies: ['React', 'Node.js', 'TypeScript', 'Socket.io', 'PostgreSQL'],
      github: '#',
      live: '#',
      featured: true,
      stats: { teams: '500+', tasks: '50K+', rating: '4.9' }
    },
    {
      title: 'Weather Dashboard',
      description: 'A beautiful weather dashboard that displays current conditions and forecasts. Built with React and integrated with multiple weather APIs.',
      longDescription: 'An elegant weather application providing detailed forecasts, interactive maps, weather alerts, and historical data visualization with support for multiple locations and customizable widgets.',
      image: '🌤️',
      technologies: ['React', 'API Integration', 'Chart.js'],
      github: '#',
      live: '#',
      featured: false,
      stats: { locations: '100+', accuracy: '95%', rating: '4.7' }
    },
    {
      title: 'Social Media Analytics',
      description: 'Analytics dashboard for social media metrics. Visualizes engagement, growth, and performance data with interactive charts.',
      longDescription: 'Comprehensive analytics platform offering real-time insights into social media performance, engagement metrics, audience demographics, content analysis, and automated reporting with export capabilities.',
      image: '📊',
      technologies: ['Next.js', 'D3.js', 'Python', 'FastAPI'],
      github: '#',
      live: '#',
      featured: false,
      stats: { accounts: '1K+', reports: '5K+', rating: '4.6' }
    },
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website showcasing projects and skills. Built with Next.js and Tailwind CSS.',
      longDescription: 'A fully responsive portfolio website featuring smooth animations, dark mode support, SEO optimization, contact form integration, and blog functionality with markdown support.',
      image: '💼',
      technologies: ['Next.js', 'Tailwind CSS', 'TypeScript'],
      github: '#',
      live: '#',
      featured: false,
      stats: { views: '25K+', pages: '10+', rating: '5.0' }
    },
    {
      title: 'Chat Application',
      description: 'Real-time chat application with multiple rooms, file sharing, and emoji support. Built with React and WebSockets.',
      longDescription: 'A feature-rich real-time messaging platform supporting multiple chat rooms, file and image sharing, emoji reactions, typing indicators, message search, and user presence status.',
      image: '💬',
      technologies: ['React', 'WebSocket', 'Express', 'MongoDB'],
      github: '#',
      live: '#',
      featured: false,
      stats: { messages: '100K+', rooms: '200+', rating: '4.8' }
    }
  ]

  const toggleExpand = (index: number) => {
    setExpandedProject(expandedProject === index ? null : index)
  }

  const openContactModal = () => {
    setIsContactModalOpen(true)
    setSubmitStatus({ type: null, message: '' })
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const closeContactModal = useCallback(() => {
    setIsContactModalOpen(false)
    setSubmitStatus({ type: null, message: '' })
  }, [])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isContactModalOpen) {
        closeContactModal()
      }
    }

    if (isContactModalOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isContactModalOpen, closeContactModal])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    if (submitStatus.type) {
      setSubmitStatus({ type: null, message: '' })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      // Submit form data to API route which uses SMTP (via nodemailer) to send email
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || data.message || 'Failed to send message')
      }

      setSubmitStatus({
        type: 'success',
        message: 'Thank you for your message! I\'ll get back to you as soon as possible.'
      })
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      setTimeout(() => {
        setSubmitStatus({ type: null, message: '' })
        closeContactModal()
      }, 2000)
    } catch (error: any) {
      console.error('Form submission error:', error)
      setSubmitStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again later.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 py-12 overflow-x-hidden w-full relative">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50/20 via-emerald-50/15 to-cyan-50/20 dark:from-teal-950/10 dark:via-emerald-950/8 dark:to-cyan-950/10 animate-gradient"></div>
        
        {/* Floating Shapes */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-400/15 dark:bg-teal-500/8 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-emerald-400/15 dark:bg-emerald-500/8 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-cyan-400/15 dark:bg-cyan-500/8 rounded-full blur-3xl animate-float-slowest"></div>
        <div className="absolute bottom-40 right-1/3 w-64 h-64 bg-teal-500/15 dark:bg-teal-600/8 rounded-full blur-3xl animate-float-slow"></div>
        
        {/* Additional floating shapes for projects page */}
        <div className="absolute top-1/2 left-1/3 w-56 h-56 bg-emerald-400/10 dark:bg-emerald-500/5 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-cyan-400/12 dark:bg-cyan-500/6 rounded-full blur-3xl animate-float-slowest"></div>
        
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            My Projects
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Here are some of my recent projects. Each one represents a unique challenge and learning experience.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 mx-auto mt-6"></div>
        </div>

        {/* Featured Projects - Alternating Layout */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8 text-center">
            Featured Projects
          </h2>
          <div className="space-y-12">
            {projects
              .filter(project => project.featured)
              .map((project, index) => {
                const isEven = index % 2 === 0
                const isExpanded = expandedProject === index
                
                return (
                  <div
                    key={index}
                    className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center group`}
                  >
                    {/* Image Section */}
                    <div className={`w-full lg:w-1/2 ${isEven ? 'lg:pr-4' : 'lg:pl-4'}`}>
                      <div className="relative overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-500 group-hover:scale-105">
                        <div className="aspect-video bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 flex items-center justify-center text-8xl relative">
                          <div className="absolute inset-0 bg-black/10"></div>
                          <span className="relative z-10 transform group-hover:scale-110 transition-transform duration-500">
                            {project.image}
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                        {/* Stats Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                          <div className="flex justify-around text-white">
                            {Object.entries(project.stats || {}).map(([key, value], statIndex) => (
                              <div key={statIndex} className="text-center">
                                <div className="text-2xl font-bold">{value}</div>
                                <div className="text-xs uppercase tracking-wider opacity-80">{key}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className={`w-full lg:w-1/2 ${isEven ? 'lg:pl-4' : 'lg:pr-4'}`}>
                      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-200/50 dark:border-slate-700/50 h-full">
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                            {project.title}
                          </h3>
                          <span className="px-3 py-1 bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-xs font-semibold rounded-full">
                            Featured
                          </span>
                        </div>
                        
                        <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Expandable Details */}
                        <div className={`overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                          <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed text-sm">
                            {project.longDescription}
                          </p>
                        </div>

                        <button
                          onClick={() => toggleExpand(index)}
                          className="text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 text-sm font-medium mb-6 flex items-center transition-colors"
                        >
                          {isExpanded ? 'Show Less' : 'Learn More'}
                          <svg 
                            className={`w-4 h-4 ml-2 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>

                        {/* Technologies - Circular Display */}
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4 uppercase tracking-wider text-center">
                            Built With
                          </h4>
                          <div className="relative flex items-center justify-center min-h-[200px]">
                            {/* Central Circle */}
                            <div className="absolute w-24 h-24 bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 rounded-full flex items-center justify-center shadow-2xl z-10 border-4 border-white dark:border-slate-800">
                              <span className="text-3xl">{project.image}</span>
                            </div>
                            
                            {/* Circular Technology Badges */}
                            <div className="relative w-64 h-64">
                              {project.technologies.map((tech, techIndex) => {
                                const totalTechs = project.technologies.length
                                const angle = (techIndex * 360) / totalTechs - 90 // Start from top
                                const radius = 100 // Distance from center
                                const x = Math.cos((angle * Math.PI) / 180) * radius
                                const y = Math.sin((angle * Math.PI) / 180) * radius
                                
                                // Technology icons mapping
                                const techIcons: { [key: string]: string } = {
                                  'React': '⚛️',
                                  'Next.js': '▲',
                                  'Node.js': '🟢',
                                  'TypeScript': '📘',
                                  'JavaScript': '🟡',
                                  'MongoDB': '🍃',
                                  'PostgreSQL': '🐘',
                                  'Socket.io': '🔌',
                                  'Stripe': '💳',
                                  'Tailwind CSS': '🎨',
                                  'Python': '🐍',
                                  'FastAPI': '⚡',
                                  'D3.js': '📊',
                                  'Chart.js': '📈',
                                  'API Integration': '🔗'
                                }
                                
                                const techIcon = techIcons[tech] || '💻'
                                
                                return (
                                  <div
                                    key={techIndex}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-110 hover:z-20"
                                    style={{
                                      left: `calc(50% + ${x}px)`,
                                      top: `calc(50% + ${y}px)`
                                    }}
                                  >
                                    <div className="bg-slate-800 dark:bg-slate-700 rounded-xl p-3 shadow-xl border-2 border-slate-600 dark:border-slate-500 hover:border-teal-400 transition-all group/tech">
                                      <div className="text-2xl mb-1 text-center">{techIcon}</div>
                                      <div className="text-xs font-semibold text-white text-center whitespace-nowrap min-w-[60px]">
                                        {tech}
                                      </div>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4">
                          <a
                            href={project.github}
                            className="flex-1 bg-slate-900 dark:bg-slate-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 dark:hover:bg-slate-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                            View Code
                          </a>
                          <a
                            href={project.live}
                            className="flex-1 bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:from-teal-700 hover:via-emerald-700 hover:to-cyan-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            Live Demo
                          </a>
                          <button
                            onClick={openContactModal}
                            className="flex-1 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:via-pink-700 hover:to-rose-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Contact
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>

        {/* Other Projects - Masonry Style */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8 text-center">
            Other Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects
              .filter(project => !project.featured)
              .map((project, index) => {
                const globalIndex = projects.findIndex(p => p === project)
                const isExpanded = expandedProject === globalIndex
                
                return (
                  <div
                    key={index}
                    className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200/50 dark:border-slate-700/50 group flex flex-col"
                  >
                    {/* Image Header */}
                    <div className="relative h-40 bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 flex items-center justify-center text-5xl overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                      <span className="relative z-10 transform group-hover:scale-125 transition-transform duration-500">
                        {project.image}
                      </span>
                      {/* Stats Badge */}
                      {project.stats && (
                        <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-lg">
                          <div className="text-xs font-bold text-teal-600 dark:text-teal-400">
                            {Object.values(project.stats)[0]}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                        {project.title}
                      </h3>
                      
                      <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Expandable Details */}
                      <div className={`overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-48 opacity-100 mb-4' : 'max-h-0 opacity-0'}`}>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                          {project.longDescription}
                        </p>
                      </div>

                      <button
                        onClick={() => toggleExpand(globalIndex)}
                        className="text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 text-xs font-medium mb-4 flex items-center self-start transition-colors"
                      >
                        {isExpanded ? 'Show Less' : 'Read More'}
                        <svg 
                          className={`w-3 h-3 ml-1 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {/* Technologies */}
                      <div className="mb-4 flex-grow">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 3).map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-md font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-md font-medium">
                              +{project.technologies.length - 3}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                        <a
                          href={project.github}
                          className="flex-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-all duration-200 flex items-center justify-center gap-1.5"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                          Code
                        </a>
                        <a
                          href={project.live}
                          className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-teal-700 hover:to-cyan-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 flex items-center justify-center gap-1.5"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Demo
                        </a>
                        <button
                          onClick={openContactModal}
                          className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 flex items-center justify-center gap-1.5"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          Contact
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 rounded-lg shadow-2xl p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">
                Have a project in mind?
              </h2>
              <p className="text-lg mb-6 opacity-90">
                Let's work together to bring your ideas to life.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-white text-teal-600 px-8 py-3 rounded-lg font-medium hover:bg-slate-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Contact Modal */}
      {isContactModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={closeContactModal}
        >
          <div 
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeContactModal}
              className="absolute top-4 right-4 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors z-10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Content */}
            <div className="p-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                Get In Touch
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Have a question about this project? Send me a message!
              </p>

              {/* Status Message */}
              {submitStatus.type && (
                <div
                  className={`mb-6 p-4 rounded-lg ${
                    submitStatus.type === 'success'
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {submitStatus.type === 'success' ? (
                      <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    <p className="text-sm font-medium">{submitStatus.message}</p>
                  </div>
                </div>
              )}

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="modal-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="modal-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="modal-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="modal-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="modal-subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="modal-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label htmlFor="modal-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="modal-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-slate-700 dark:text-white resize-none transition-all"
                    placeholder="Your message here..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:from-teal-700 hover:via-emerald-700 hover:to-cyan-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-lg flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Projects
