# Fractal Arquitectura - Sitio Web

Sitio web profesional para Fractal Arquitectura, una empresa especializada en diseño, planeación y desarrollo urbano con enfoque humano y sostenible.

## 🚀 Características

- **Diseño Moderno y Responsive**: Interfaz limpia y elegante adaptada para desktop y móvil
- **Navegación Intuitiva**: Menú fijo con 4 secciones principales
- **Portafolio de Proyectos**: Grid responsivo mostrando proyectos arquitectónicos
- **Formulario de Contacto**: Sistema de envío de correos electrónicos integrado
- **Paleta de Colores Personalizada**: Colores corporativos (rojos, azules y crema)

## 📁 Estructura del Sitio

- **Inicio** (`/`): Hero section con presentación de la empresa
- **Portafolio** (`/portafolio`): Galería de proyectos realizados
- **Sobre Nosotros** (`/sobre-nosotros`): Información sobre la empresa y fundadora
- **Contáctanos** (`/contactanos`): Formulario de contacto funcional

## 🛠️ Tecnologías

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Nodemailer** (para envío de correos)

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## ⚙️ Configuración del Formulario de Contacto

Para que el formulario de contacto funcione, necesitas configurar las variables de entorno.

### Para Gmail:

1. Crea un archivo `.env.local` en la raíz del proyecto
2. Obtén una "App Password" de Google:
   - Ve a tu cuenta de Google: https://myaccount.google.com/
   - Seguridad → Verificación en 2 pasos (debe estar activada)
   - Contraseñas de aplicaciones → Generar nueva contraseña
3. Agrega las siguientes variables:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=claris.racc@gmail.com
SMTP_PASS=tu_app_password_generada
```

### Para otros proveedores SMTP:

Ajusta las variables según tu proveedor:
- **Host**: Dirección del servidor SMTP
- **Port**: Puerto del servidor (generalmente 587 para TLS o 465 para SSL)
- **User**: Tu dirección de correo
- **Pass**: Tu contraseña o contraseña de aplicación

## 🎨 Paleta de Colores

- **Primary (Rojo medio)**: `#BC1A12`
- **Secondary (Azul oscuro)**: `#05334A`
- **Accent (Azul claro)**: `#6B9EBD`
- **Light (Crema)**: `#FCF0D6`
- **Dark (Rojo oscuro)**: `#700004`

## 📝 Tipografías

- **Títulos**: Montserrat (Google Fonts)
- **Texto**: Poppins (Google Fonts)

## 🚢 Despliegue

El sitio está listo para desplegarse en plataformas como Vercel, Netlify o cualquier servicio compatible con Next.js.

### Desplegar en Vercel:

```bash
npm run build
```

Asegúrate de configurar las variables de entorno en tu plataforma de despliegue para que el formulario de contacto funcione correctamente.

## 📄 Licencia

© 2025 Fractal Arquitectura. Todos los derechos reservados.