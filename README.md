# 🏥 OFTOCLINIC - Sistema de Agendamiento de Citas

Sistema profesional de agendamiento de citas oftalmológicas con panel de paciente y administración.

## 📋 Requisitos

- **Python 3.7+** (para ejecutar el servidor)
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Sin dependencias externas adicionales

## 🚀 Instalación y Ejecución

### Opción 1: Windows

1. **Descomprime el archivo** `oftoclinic-app.zip`
2. Abre una terminal (Command Prompt o PowerShell)
3. Navega a la carpeta:
   ```bash
   cd oftoclinic-web
   ```
4. Inicia el servidor:
   ```bash
   python server.py
   ```
5. Abre tu navegador en: **http://localhost:8000**

### Opción 2: macOS / Linux

1. **Descomprime el archivo** `oftoclinic-app.zip`
2. Abre Terminal
3. Navega a la carpeta:
   ```bash
   cd oftoclinic-web
   ```
4. Dale permisos de ejecución al servidor (primera vez):
   ```bash
   chmod +x server.py
   ```
5. Inicia el servidor:
   ```bash
   python3 server.py
   ```
6. Abre tu navegador en: **http://localhost:8000**

### Alternativa: Servidor HTTP de Python

Sin script, puedes usar directamente:

```bash
cd oftoclinic-web
python -m http.server 8000
```

Luego abre: **http://localhost:8000**

## ✨ Características

### Panel de Paciente
- ✅ Selección de especialidad (Oftalmología General, Retina, Glaucoma)
- ✅ Selección de médico especialista
- ✅ Calendario interactivo con 14 días de disponibilidad
- ✅ Horarios en franjas de 30 minutos
- ✅ Formulario de datos del paciente
- ✅ Confirmación de cita con resumen completo

### Panel Administrativo
- ✅ Vista de todas las citas agendadas
- ✅ Información detallada del paciente
- ✅ Cancelación de citas
- ✅ Diseño profesional

## 🎨 Diseño

- **Paleta de colores**: Azul oftálmico (#0369a1) + Verde (#22c55e)
- **Tipografía**: Inter (moderna y limpia)
- **Responsive**: Compatible con móvil, tablet y desktop
- **Estética Premium**: Diseño SaaS profesional

## 📱 Cómo Usar

1. **Agendar Cita**:
   - Click en "Agendar cita ahora"
   - Selecciona especialidad
   - Elige médico
   - Selecciona fecha y hora
   - Completa datos personales
   - Confirma

2. **Ver Administración**:
   - Click en "⚙️ Administración" en la navbar
   - Visualiza todas las citas
   - Cancela citas si es necesario

## 🔧 Estructura de Archivos

```
oftoclinic-web/
├── index.html        # Archivo HTML principal
├── app.js           # Aplicación React completa
├── server.py        # Servidor HTTP Python
└── package.json     # Información del proyecto
```

## 🌐 Despliegue en Producción

Para subir tu aplicación a internet, puedes usar:

### Opción A: Vercel (Recomendado - Gratis)
1. Sube los archivos a GitHub
2. Conecta con Vercel.com
3. Deploy automático (link en vivo en minutos)

### Opción B: Netlify (Gratis)
1. Sube a GitHub
2. Conecta con Netlify.com
3. Deploy automático

### Opción C: Servidor Linux/VPS
1. Copia los archivos a tu servidor
2. Ejecuta `python3 server.py`
3. Configura un proxy reverso (nginx/Apache)

## 🐛 Solución de Problemas

### "Puerto 8000 ya está en uso"
```bash
# Usa otro puerto
python -m http.server 8001
```
Abre http://localhost:8001

### "No se encuentra Python"
- **Windows**: Descarga desde python.org
- **macOS**: `brew install python3`
- **Linux**: `sudo apt install python3`

### "Conexión rechazada"
- Verifica que el servidor esté corriendo
- Intenta con http://127.0.0.1:8000
- Revisa el firewall

## 📧 Datos de Prueba

La aplicación viene pre-cargada con:
- **Médicos**: Dr. Carlos Rojas, Dra. Ana Silva, Dr. Miguel Torres, Dra. Patricia Díaz
- **Especialidades**: Oftalmología General, Retina y Vítreo, Glaucoma
- **Citas de ejemplo**: 2 citas pre-agendadas para ver en administración

## 💻 Tecnologías

- **React 18.2** (Interfaz de usuario)
- **JavaScript Vanilla** (Lógica)
- **CSS Inline** (Estilos)
- **Python HTTP Server** (Backend local)

## 📝 Notas Importantes

- Todos los datos se almacenan en memoria (al recargar se pierden)
- Para persistencia, se necesitaría una base de datos
- Las citas no se envían por email (simulado)
- Diseñado 100% funcional sin backend complejo

## 🎯 Próximos Pasos

Para agregar más funcionalidades:
- Integración con base de datos (PostgreSQL/MongoDB)
- Sistema de autenticación de usuarios
- Envío real de emails
- Notificaciones automáticas
- Integración con calendarios (Google Calendar)

---

**Versión**: 1.0.0  
**Última actualización**: Abril 2024  
**Soporte**: Contacta a tu desarrollador

¡Disfruta tu sistema de agendamiento profesional! 🎉
