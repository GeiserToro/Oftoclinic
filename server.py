#!/usr/bin/env python3
import http.server
import socketserver
import os
import sys
from pathlib import Path

# Cambiar al directorio de la aplicación
os.chdir('/home/claude/oftoclinic-web')

PORT = 8000
HANDLER = http.server.SimpleHTTPRequestHandler

print(f"""
╔════════════════════════════════════════════════════════════════╗
║       🏥 OFTOCLINIC - Sistema de Agendamiento                  ║
║                                                                 ║
║  ✅ Servidor iniciado correctamente                           ║
║  🌐 Acceso en: http://localhost:{PORT}                        ║
║  📁 Directorio: /home/claude/oftoclinic-web                   ║
║                                                                 ║
║  Presiona CTRL+C para detener el servidor                      ║
╚════════════════════════════════════════════════════════════════╝
""")

try:
    with socketserver.TCPServer(("", PORT), HANDLER) as httpd:
        print(f"Servidor corriendo en puerto {PORT}...")
        httpd.serve_forever()
except KeyboardInterrupt:
    print("\n✓ Servidor detenido.")
    sys.exit(0)
except OSError as e:
    print(f"❌ Error: No se pudo iniciar el servidor en puerto {PORT}")
    print(f"   Puede que el puerto esté en uso. Error: {e}")
    sys.exit(1)
