'use client'

import React, { useState, useEffect } from 'react'
import { X, Download, Loader2, CheckCircle } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
}

interface FormData {
  nombre: string
  correo: string
  telefono: string
}

export default function Modal({ isOpen, onClose }: ModalProps) {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    correo: '',
    telefono: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
      // Reset form when modal closes
      setTimeout(() => {
        setFormData({ nombre: '', correo: '', telefono: '' })
        setErrors({})
        setIsSuccess(false)
        setIsSubmitting(false)
      }, 300)
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {}

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido'
    }

    if (!formData.correo.trim()) {
      newErrors.correo = 'El correo es requerido'
    } else if (!/\S+@\S+\.\S+/.test(formData.correo)) {
      newErrors.correo = 'Ingresa un correo válido'
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido'
    } else if (!/^\+?[\d\s\-\(\)]{8,}$/.test(formData.telefono)) {
      newErrors.telefono = 'Ingresa un teléfono válido'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/send-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsSuccess(true)
        setTimeout(() => {
          window.open('https://drive.google.com/drive/folders/1RxOOaWt7x_h7VoBdRY7_hUF0eRYb3a-D?usp=drive_link', '_blank')
          onClose()
        }, 2000)
      } else {
        throw new Error('Error al enviar el formulario')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Hubo un error al enviar tu información. Por favor, intenta nuevamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md bg-dark-card rounded-2xl shadow-2xl animate-slide-up glass-effect">
        {/* Header */}
        <div className="relative p-6 text-center border-b border-dark-border">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={20} className="text-gray-400" />
          </button>
          
          <div className="mb-4">
            <Download size={48} className="text-blue-400 mx-auto mb-3" />
            <h2 className="text-2xl font-bold text-white font-poppins">
              ¡Descarga Gratis!
            </h2>
            <p className="text-gray-300 mt-2">
              El Mapa de Objeciones que necesitas para cerrar más ventas
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSuccess ? (
            <div className="text-center">
              <CheckCircle size={64} className="text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                ¡Perfecto!
              </h3>
              <p className="text-gray-300 mb-4">
                Tu información ha sido enviada. Te redirigiremos al contenido en un momento...
              </p>
              <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-300 mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => handleInputChange('nombre', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg bg-dark-bg border ${
                    errors.nombre ? 'border-red-500' : 'border-dark-border'
                  } text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 transition-colors`}
                  placeholder="Tu nombre completo"
                  disabled={isSubmitting}
                />
                {errors.nombre && (
                  <p className="text-red-400 text-sm mt-1">{errors.nombre}</p>
                )}
              </div>

              <div>
                <label htmlFor="correo" className="block text-sm font-medium text-gray-300 mb-2">
                  Correo electrónico *
                </label>
                <input
                  type="email"
                  id="correo"
                  value={formData.correo}
                  onChange={(e) => handleInputChange('correo', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg bg-dark-bg border ${
                    errors.correo ? 'border-red-500' : 'border-dark-border'
                  } text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 transition-colors`}
                  placeholder="tu@email.com"
                  disabled={isSubmitting}
                />
                {errors.correo && (
                  <p className="text-red-400 text-sm mt-1">{errors.correo}</p>
                )}
              </div>

              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-gray-300 mb-2">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  id="telefono"
                  value={formData.telefono}
                  onChange={(e) => handleInputChange('telefono', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg bg-dark-bg border ${
                    errors.telefono ? 'border-red-500' : 'border-dark-border'
                  } text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 transition-colors`}
                  placeholder="+51 900 123 456"
                  disabled={isSubmitting}
                />
                {errors.telefono && (
                  <p className="text-red-400 text-sm mt-1">{errors.telefono}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <Download size={20} />
                    <span>Descargar Mapa de Objeciones</span>
                  </>
                )}
              </button>

              <p className="text-xs text-gray-400 text-center">
                Al enviar tu información, aceptas recibir contenido de valor sobre ventas y coaching.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
