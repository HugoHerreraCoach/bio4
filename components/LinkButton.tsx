'use client'

import React from 'react'
import { LucideIcon } from 'lucide-react'

interface LinkButtonProps {
  href?: string
  icon: LucideIcon
  title: string
  subtitle?: string
  onClick?: () => void
  openInNewTab?: boolean
  className?: string
}

export default function LinkButton({
  href,
  icon: Icon,
  title,
  subtitle,
  onClick,
  openInNewTab = true,
  className = ''
}: LinkButtonProps) {
  const baseClasses = `
    link-button 
    flex items-center justify-center space-x-4 
    group relative overflow-hidden
    ${className}
  `

  const content = (
    <>
      <div className="flex items-center space-x-4 z-10 relative">
        <div className="flex-shrink-0">
          <Icon 
            size={24} 
            className="text-white transition-transform duration-300 group-hover:scale-110" 
          />
        </div>
        <div className="flex-1 text-left">
          <h3 className="font-semibold text-white text-base sm:text-lg">
            {title}
          </h3>
          {subtitle && (
            <p className="text-gray-300 text-sm opacity-90">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      
      {/* Efecto de brillo en hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
    </>
  )

  if (onClick) {
    return (
      <button 
        onClick={onClick}
        className={baseClasses}
        type="button"
      >
        {content}
      </button>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        target={openInNewTab ? '_blank' : '_self'}
        rel={openInNewTab ? 'noopener noreferrer' : undefined}
        className={baseClasses}
      >
        {content}
      </a>
    )
  }

  return null
}
