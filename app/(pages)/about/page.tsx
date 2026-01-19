'use client'

import React from 'react'

const About = () => {
  const skills = [
    { name: 'React', level: 90 },
    { name: 'Next.js', level: 95 },
    { name: 'TypeScript', level: 80 },
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 70 },
    { name: 'MongoDB', level: 72},
    { name: 'PostgreSQL', level: 70 },
    { name: 'AWS', level: 65 }
  ]

  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Company Inc.',
      period: '2022 - Present',
      description: 'Leading development of web applications using React, Next.js, and Node.js. Collaborating with cross-functional teams to deliver high-quality software solutions.'
    },
    {
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      period: '2020 - 2022',
      description: 'Developed and maintained multiple web applications. Worked on both frontend and backend, implementing RESTful APIs and responsive user interfaces.'
    },
    {
      title: 'Junior Developer',
      company: 'Digital Agency',
      period: '2018 - 2020',
      description: 'Built client websites and web applications. Learned modern web development practices and contributed to team projects.'
    }
  ]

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
        
        {/* Additional floating shapes for about page */}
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
            About Me
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 mx-auto mb-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* About Text */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Hello, I'm Prachi Mishra
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
              I'm a passionate Full Stack Developer with over 2 years of experience building web applications 
              that make a difference. I love turning complex problems into simple, beautiful, and intuitive solutions.
            </p>
            <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
              or sharing my knowledge through blog posts and tutorials. I believe in writing clean, maintainable code 
              and always strive to learn and grow as a developer.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              My goal is to create digital experiences that are not only functional but also delightful to use. 
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
          </div>

          {/* Profile Image Placeholder */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-64 h-64 bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 rounded-lg flex items-center justify-center shadow-2xl ring-4 ring-teal-200/50 dark:ring-teal-900/30 transform hover:scale-105 transition-transform duration-300">
              <span className="text-white font-bold text-6xl">PM</span>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8 text-center">
            Skills & Technologies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-900 dark:text-slate-100 font-medium">{skill.name}</span>
                  <span className="text-slate-600 dark:text-slate-400 text-sm">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Section */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8 text-center">
            Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-teal-600 dark:text-teal-400 font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-slate-600 dark:text-slate-400 text-sm mt-2 md:mt-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default About
