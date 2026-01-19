'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const LoadingSpinner = () => {
  const [isLoading, setIsLoading] = useState(true)
  const pathname = usePathname()

  useEffect(() => {
    // Show loading on page load/refresh or route change
    setIsLoading(true)
    
    // Hide loading after page is fully loaded
    const handleLoad = () => {
      setTimeout(() => {
        setIsLoading(false)
      }, 300) // Small delay for smooth transition
    }

    // Check if page is already loaded
    if (document.readyState === 'complete') {
      handleLoad()
    } else {
      window.addEventListener('load', handleLoad)
    }

    // Also hide after a timeout as fallback
    const timeout = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => {
      window.removeEventListener('load', handleLoad)
      clearTimeout(timeout)
    }
  }, [pathname]) // Re-run when pathname changes

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 flex items-center justify-center z-[9999]">
      <div className="text-center">
        {/* Spinning Circle */}
        <div className="relative w-16 h-16 md:w-20 md:h-20 mx-auto mb-4">
          <div className="absolute inset-0 border-4 border-teal-200 dark:border-teal-800 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-teal-600 dark:border-t-teal-400 rounded-full animate-spin"></div>
          <div className="absolute inset-0 border-4 border-transparent border-r-emerald-600 dark:border-r-emerald-400 rounded-full animate-spin" style={{ animationDuration: '0.8s' }}></div>
          <div className="absolute inset-0 border-4 border-transparent border-b-cyan-600 dark:border-b-cyan-400 rounded-full animate-spin" style={{ animationDuration: '1.2s' }}></div>
        </div>
        
        {/* Loading Text */}
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-medium">
          Loading...
        </p>
      </div>
    </div>
  )
}

export default LoadingSpinner

