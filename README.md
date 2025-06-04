# 🎯 Hugo Herrera Coach - Linktree Profesional

## 📋 Descripción del Proyecto

Página web tipo Linktree profesional desarrollada con **Next.js 14** para Hugo Herrera Coach, especialista en ventas y estrategias comerciales. Incluye funcionalidad de captura de leads integrada con **Resend** para envío automático de emails.

## ✨ Características Principales

- 🌙 **Diseño oscuro profesional** con tema elegante
- 📱 **100% móvil-first** y completamente responsive
- 🎯 **Modal de lead magnet** para captura de contactos
- 📧 **Integración con Resend** para envío automático de emails
- 🚀 **Optimizado para Vercel** y servidores estáticos
- ⚡ **Performance optimizada** con Next.js 14

## 🛠️ Stack Tecnológico

- **Framework:** Next.js 14 con App Router
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Iconos:** Lucide React
- **Email Service:** Resend
- **Deploy:** Vercel / Netlify / Archivos estáticos

## 🚀 Despliegue Rápido

### Opción 1: Vercel (Recomendado)

1. **Subir a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tu-usuario/hugo-herrera-linktree.git
   git push -u origin main
   ```

2. **Conectar con Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Conecta tu repositorio de GitHub
   - Deploy automático ✅

### Opción 2: Archivos Estáticos

1. **Usar la carpeta `out/`:**
   - Sube todo el contenido de la carpeta `/out/` a tu servidor
   - Configura tu dominio para apuntar a estos archivos
   - ¡Listo! ✅

### Opción 3: Netlify

1. **Drag & Drop:**
   - Ve a [netlify.com](https://netlify.com)
   - Arrastra la carpeta `/out/` al área de deploy
   - Deploy instantáneo ✅

## 📧 Configuración de Resend

### API Key Configurada

La API key de Resend ya está integrada en el código:
```typescript
const resend = new Resend('re_cgpRcPpB_2pGZeSDQjxoNxZypqsES12Q1')
```

### Funcionalidad del Lead Magnet

Cuando un usuario completa el formulario:

1. ✅ **Validación** de campos (nombre, email, teléfono)
2. ✅ **Envío automático** a `hugoherreracoach@gmail.com`
3. ✅ **Email profesional** con información del lead
4. ✅ **Redirección automática** al Google Drive
5. ✅ **Botones de acción rápida** (WhatsApp + Email)

### Email Template

El email incluye:
- 👤 **Información completa del contacto**
- 📧 **Enlaces de contacto directo**
- 📱 **Botón de WhatsApp con mensaje predefinido**
- 📅 **Fecha y hora del registro**
- 🆔 **ID único del lead**

## 🔗 Enlaces Configurados

1. **📌 Descarga el Mapa de Objeciones** → Modal de captura
2. **📘 Libro Cerrador Experto** → Nueva pestaña
3. **📗 Libro Líder Experto** → Nueva pestaña  
4. **🟢 WhatsApp Directo** → Misma pestaña (mejor UX móvil)
5. **📱 TikTok** → Nueva pestaña
6. **📸 Instagram** → Nueva pestaña
7. **📘 Facebook** → Nueva pestaña

## 📱 Comportamiento Móvil

- ✅ **Diseño optimizado** para pantallas pequeñas
- ✅ **Botones táctiles** de tamaño adecuado
- ✅ **Animaciones suaves** y transiciones fluidas
- ✅ **Carga rápida** y performance optimizada

## 🔧 Comandos de Desarrollo

```bash
# Instalar dependencias
pnpm install

# Desarrollo local
pnpm dev

# Build para producción
pnpm build

# Verificar build
pnpm start
```

## 📂 Estructura del Proyecto

```
hugo-herrera-linktree/
├── app/
│   ├── layout.tsx          # Layout principal + SEO
│   ├── page.tsx            # Página principal
│   ├── globals.css         # Estilos globales
│   └── api/send-lead/
│       └── route.ts        # API endpoint con Resend
├── components/
│   ├── LinkButton.tsx      # Botón reutilizable
│   └── Modal.tsx           # Modal del lead magnet
├── public/
│   ├── hugo-400x400.jpg    # Imagen de perfil
│   └── manifest.json       # PWA manifest
├── out/                    # Build estático (ready to deploy)
└── package.json           # Dependencias del proyecto
```

## 🎨 Personalización

### Cambiar Enlaces

Edita el array `links` en `/app/page.tsx`:

```typescript
const links = [
  {
    id: 1,
    icon: MapPin,
    title: "Tu título",
    subtitle: "Tu subtítulo",
    url: "https://tu-enlace.com" // o onClick para modal
  },
  // ... más enlaces
]
```

### Modificar Estilos

Los estilos principales están en:
- `/app/globals.css` - Estilos globales y animaciones
- Componentes individuales - Clases de Tailwind CSS

### Actualizar Información

- **Título:** Edita `metadata.title` en `/app/layout.tsx`
- **Descripción:** Edita `metadata.description` en `/app/layout.tsx`  
- **Imagen de perfil:** Reemplaza `/public/hugo-400x400.jpg`

## 🚨 Troubleshooting

### Error de Resend

Si hay problemas con el envío de emails:

1. **Verificar API Key** en `/app/api/send-lead/route.ts`
2. **Revisar logs** en la consola del navegador
3. **Verificar formato** de datos del formulario

### Error de Build

```bash
# Limpiar cache y reinstalar
rm -rf .next node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### Error de Deploy

- Verificar que la carpeta `/out/` tenga todos los archivos
- Asegurar que el servidor soporte archivos estáticos
- Revivar configuración de dominio y DNS

## 📞 Soporte

Para modificaciones o soporte técnico:
- 📧 Email: [tu-email-de-soporte]
- 💬 WhatsApp: [tu-numero]

## 📄 Licencia

Proyecto privado desarrollado exclusivamente para Hugo Herrera Coach.

---

**🎯 ¡Tu página web está lista para generar leads y hacer crecer tu negocio!**
