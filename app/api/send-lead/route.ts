import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

// Inicializar Resend con la API key desde variables de entorno o hardcoded
const RESEND_API_KEY = process.env.RESEND_API_KEY || 're_cgpRcPpB_2pGZeSDQjxoNxZypqsES12Q1'
const resend = new Resend(RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const { nombre, correo, telefono } = await request.json()

    // Validar datos requeridos
    if (!nombre || !correo || !telefono) {
      return NextResponse.json(
        { error: 'Todos los campos son requeridos' },
        { status: 400 }
      )
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(correo)) {
      return NextResponse.json(
        { error: 'Formato de email inválido' },
        { status: 400 }
      )
    }

    // Validar teléfono (básico)
    const telefonoLimpio = telefono.replace(/\D/g, '')
    if (telefonoLimpio.length < 8) {
      return NextResponse.json(
        { error: 'Formato de teléfono inválido' },
        { status: 400 }
      )
    }

    // Plantilla HTML del email
    const emailHTML = `
      <div style="font-family: 'Inter', 'Arial', sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); padding: 20px; border-radius: 12px;">
        <div style="background: white; padding: 30px; border-radius: 12px; box-shadow: 0 15px 35px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #1a1a1a; font-size: 28px; margin: 0; font-weight: 700;">
              🎯 ¡Nuevo Lead Capturado!
            </h1>
            <p style="color: #666; margin: 10px 0 0 0; font-size: 16px;">
              Mapa de Objeciones solicitado
            </p>
          </div>
          
          <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; margin-bottom: 25px; border-left: 4px solid #007bff;">
            <h2 style="color: #495057; margin: 0 0 20px 0; font-size: 18px; font-weight: 600;">
              📋 Información del Contacto
            </h2>
            
            <div style="margin-bottom: 15px;">
              <div style="display: inline-block; background: #007bff; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600; margin-bottom: 5px;">
                👤 NOMBRE
              </div>
              <div style="color: #333; font-size: 18px; font-weight: 600;">
                ${nombre}
              </div>
            </div>
            
            <div style="margin-bottom: 15px;">
              <div style="display: inline-block; background: #28a745; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600; margin-bottom: 5px;">
                📧 EMAIL
              </div>
              <div style="color: #333; font-size: 16px;">
                <a href="mailto:${correo}" style="color: #007bff; text-decoration: none;">${correo}</a>
              </div>
            </div>
            
            <div style="margin-bottom: 15px;">
              <div style="display: inline-block; background: #17a2b8; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600; margin-bottom: 5px;">
                📱 TELÉFONO
              </div>
              <div style="color: #333; font-size: 16px;">
                <a href="tel:+51${telefonoLimpio}" style="color: #007bff; text-decoration: none;">+51 ${telefono}</a>
              </div>
            </div>
          </div>

          <div style="background: #e8f5e8; padding: 20px; border-radius: 10px; margin-bottom: 25px; border-left: 4px solid #28a745;">
            <h3 style="color: #155724; margin: 0 0 10px 0; font-size: 16px; font-weight: 600;">
              📥 Recurso Solicitado
            </h3>
            <p style="color: #155724; margin: 0; font-size: 15px;">
              <strong>Mapa de Objeciones</strong> - Guía gratuita para cerrar más ventas
            </p>
          </div>

          <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin-bottom: 25px; border-left: 4px solid #ffc107;">
            <p style="color: #856404; margin: 0; font-size: 14px; text-align: center; font-weight: 600;">
              ⚡ <strong>Acción recomendada:</strong> Contactar en las próximas 24 horas para maximizar el engagement
            </p>
          </div>

          <div style="text-align: center; margin: 30px 0;">
            <h3 style="color: #333; margin-bottom: 20px; font-size: 18px;">🚀 Acciones Rápidas</h3>
            
            <a href="https://api.whatsapp.com/send?phone=51${telefonoLimpio}&text=¡Hola ${encodeURIComponent(nombre)}! 👋 Gracias por descargar el Mapa de Objeciones. ¿Te gustaría conversar sobre cómo aplicar estas estrategias en tu negocio?" 
               style="background: #25d366; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block; margin: 8px; transition: all 0.3s ease;">
              💬 Contactar por WhatsApp
            </a>
            
            <a href="mailto:${correo}?subject=${encodeURIComponent('¡Gracias por descargar el Mapa de Objeciones!')}&body=${encodeURIComponent(`Hola ${nombre},\n\nGracias por tu interés en el Mapa de Objeciones. Espero que esta guía te sea de gran utilidad para mejorar tus ventas.\n\n¿Te gustaría que conversemos sobre cómo implementar estas estrategias en tu negocio específico?\n\nSaludos,\nHugo Herrera\nCoach en Ventas`)}" 
               style="background: #dc3545; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block; margin: 8px; transition: all 0.3s ease;">
              📧 Enviar Email de Seguimiento
            </a>
          </div>

          <hr style="border: none; height: 1px; background: #dee2e6; margin: 30px 0;">
          
          <div style="text-align: center; color: #6c757d; font-size: 13px;">
            <div style="margin-bottom: 10px;">
              <strong>📅 Fecha:</strong> ${new Date().toLocaleString('es-ES', { 
                timeZone: 'America/Lima',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })} (Hora Perú)
            </div>
            <div style="margin-bottom: 10px;">
              <strong>🌐 Origen:</strong> Hugo Herrera Coach - Página Linktree
            </div>
            <div style="font-size: 11px; color: #999;">
              Lead ID: ${Date.now()}-${Math.random().toString(36).substr(2, 9)}
            </div>
          </div>
        </div>
      </div>
    `

    // Enviar email usando Resend
    const { data, error } = await resend.emails.send({
      from: 'Hugo Herrera Coach <noreply@resend.dev>', // Dirección desde donde se envía
      to: ['hugoherreracoach@gmail.com'], // Destinatario
      subject: `🎯 Nuevo Lead: ${nombre} solicita el Mapa de Objeciones`,
      html: emailHTML,
      // Email de texto plano como respaldo
      text: `
        ¡Nuevo Lead Capturado!
        
        Información del Contacto:
        - Nombre: ${nombre}
        - Email: ${correo}
        - Teléfono: +51 ${telefono}
        
        Recurso Solicitado: Mapa de Objeciones
        
        Fecha: ${new Date().toLocaleString('es-ES', { timeZone: 'America/Lima' })}
        Origen: Hugo Herrera Coach - Página Linktree
        
        Contactar por WhatsApp: https://api.whatsapp.com/send?phone=51${telefonoLimpio}&text=¡Hola ${nombre}! 👋 Gracias por descargar el Mapa de Objeciones.
      `
    })

    if (error) {
      console.error('Error de Resend:', error)
      console.error('API Key presente:', !!RESEND_API_KEY)
      console.error('Datos enviados:', { nombre, correo, telefono })
      return NextResponse.json(
        { 
          error: 'Error al enviar el email', 
          details: process.env.NODE_ENV === 'development' ? error : 'Error de servicio de email',
          service: 'Resend',
          timestamp: new Date().toISOString()
        },
        { status: 500 }
      )
    }

    console.log('✅ Email enviado exitosamente:', data)

    return NextResponse.json({ 
      success: true, 
      message: 'Lead enviado exitosamente',
      emailId: data?.id,
      data: { nombre, correo, telefono }
    })

  } catch (error) {
    console.error('Error al procesar lead:', error)
    
    return NextResponse.json(
      { 
        error: 'Error interno del servidor',
        details: process.env.NODE_ENV === 'development' ? error : 'Error inesperado'
      },
      { status: 500 }
    )
  }
}

// Método GET para verificar que la API está funcionando
export async function GET() {
  return NextResponse.json({ 
    message: 'API de leads con Resend funcionando correctamente',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    service: 'Resend Email API'
  })
}
