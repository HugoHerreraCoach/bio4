'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { 
  MapPin, 
  BookOpen, 
  Book, 
  MessageCircle, 
  Music, 
  Instagram, 
  Facebook,
  ArrowUp
} from 'lucide-react'
import LinkButton from '@/components/LinkButton'
import Modal from '@/components/Modal'

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const links = [
    {
      id: 1,
      icon: MapPin,
      title: "Descarga el Mapa de Objeciones",
      subtitle: "Guía gratuita para cerrar más ventas",
      onClick: () => setIsModalOpen(true)
    },
    {
      id: 2,
      icon: BookOpen,
      title: "Libro Cerrador Experto",
      subtitle: "Domina las técnicas de cierre",
      href: "https://cerradorexperto.hugoherreracoach.com/",
      openInNewTab: true
    },
    {
      id: 3,
      icon: Book,
      title: "Libro Líder Experto",
      subtitle: "Desarrolla tu liderazgo comercial",
      href: "https://liderexperto.hugoherreracoach.com/",
      openInNewTab: true
    },
    {
      id: 4,
      icon: MessageCircle,
      title: "WhatsApp Directo",
      subtitle: "Conversemos sobre tus objetivos",
      href: "https://api.whatsapp.com/send?phone=51900239201&text=¡Hola Hugo! 😃 Mi nombre es...",
      openInNewTab: false
    },
    {
      id: 5,
      icon: Music,
      title: "TikTok",
      subtitle: "@hugoherreracoach",
      href: "https://www.tiktok.com/@hugoherreracoach",
      openInNewTab: true
    },
    {
      id: 6,
      icon: Instagram,
      title: "Instagram",
      subtitle: "@hugoherreracoach",
      href: "https://www.instagram.com/hugoherreracoach",
      openInNewTab: true
    },
    {
      id: 7,
      icon: Facebook,
      title: "Facebook",
      subtitle: "Hugo Herrera Coach",
      href: "https://www.facebook.com/hugoherreracoach",
      openInNewTab: true
    }
  ]

  return (
    <div className="min-h-screen py-8 px-4 relative">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-md mx-auto">
        {/* Header Section */}
        <div className={`text-center mb-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Profile Image */}
          <div className="relative w-32 h-32 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 animate-pulse-slow" />
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 glass-effect">
              <Image
                src="/hugo-400x400.jpg"
                alt="Hugo Herrera Coach"
                width={128}
                height={128}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 font-poppins">
            Hugo Herrera
          </h1>
          <p className="text-lg text-gray-300 font-medium mb-4">
            Coach en Ventas y Creador de Estrategias Comerciales
          </p>
          
          {/* Tagline */}
          <div className="glass-effect rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-300 italic">
              &ldquo;Transformando vendedores en cerradores expertos y líderes en resultados&rdquo;
            </p>
          </div>
        </div>

        {/* Links Section */}
        <div className="space-y-4">
          {links.map((link, index) => (
            <div
              key={link.id}
              className={`transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ 
                transitionDelay: `${index * 100 + 300}ms` 
              }}
            >
              <LinkButton
                icon={link.icon}
                title={link.title}
                subtitle={link.subtitle}
                href={link.href}
                onClick={link.onClick}
                openInNewTab={link.openInNewTab}
              />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-sm text-gray-400 mb-4">
            © 2024 Hugo Herrera Coach. Todos los derechos reservados.
          </p>
          <div className="glass-effect rounded-lg p-3">
            <p className="text-xs text-gray-500">
              Desarrollado con 💙 para impulsar tu éxito en ventas
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-20"
        >
          <ArrowUp size={20} />
        </button>
      )}

      {/* Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      {/* Floating Particles Effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>
    </div>
  )
}
