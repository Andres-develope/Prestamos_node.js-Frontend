# 💰 Panel de Administración de Préstamos (Frontend)

Este proyecto es la interfaz gráfica (Frontend) para la gestión del sistema de préstamos. Está construido con Node.js, Express, EJS como motor de plantillas y CSS nativo premium.

---

## 🎨 Características del Diseño
* **Ajustes visuales modernos:** Interfaz limpia con sombras suaves, degradados, fuentes de Google Fonts (Inter) y bordes redondeados.
* **Estados con colores dinámicos (Badges):**
  * 🟢 **Verde** para estados `Aprobado` y `Pagado`.
  * 🟡 **Amarillo** para estado `Pendiente`.
  * 🔴 **Rojo** para estado `Rechazado`.
* **Seguridad de sesión:** Las vistas están protegidas con middleware que requiere un token de sesión activo. Si el token expira o el usuario cierra sesión, es redirigido automáticamente al login.

---

## 🛠️ Instalación y Configuración

1. **Clonar o descargar** este proyecto.
2. Abre una terminal en esta carpeta e instala las dependencias necesarias:
   ```bash
   npm install
   ```
3. **Conexión al Backend:**
   * El frontend está configurado por defecto para buscar la API del backend en `http://localhost:3000/api`. Asegúrate de que el backend (`Actividad_27`) esté iniciado y corriendo en ese puerto antes de usar la aplicación.

---

## 💻 Ejecución

Para iniciar el servidor frontend en el puerto `4000`, ejecuta:
```bash
npm run dev
```

Deberías ver el mensaje:
```text
✅ Servidor frontend corriendo en http://localhost:4000
🔗 Asegúrate de que el backend esté corriendo en http://localhost:3000
```

---

## 🔑 Credenciales de Acceso

Una vez que el frontend esté corriendo, ve a `http://localhost:4000` en tu navegador e ingresa con las credenciales por defecto:

* **Usuario:** `admin`
* **Contraseña:** `1234`
