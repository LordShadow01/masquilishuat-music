# 🎵 Masquilishuat Music — Plataforma Musical con IA

## Descripción
Plataforma digital de música emergente salvadoreña con motor de recomendación por Inteligencia Artificial. Conecta artistas, gestores culturales, productores y audiencias.

---

## 📁 Estructura del Proyecto

```
masquilishuat-music/
├── index.html              ← Página principal (Landing)
├── login.html              ← Inicio de sesión (3 roles)
├── register.html           ← Registro (Artista / Productor / Público)
├── artistas.html           ← Directorio de artistas con filtros
├── eventos.html            ← Eventos musicales
├── espacios.html           ← Espacios culturales
├── descubrir-ia.html       ← Motor de recomendación IA
├── perfil-artista.html     ← Perfil individual del artista
├── css/
│   ├── styles.css          ← Estilos globales
│   ├── index.css           ← Estilos página principal
│   └── auth.css            ← Estilos login/registro
└── js/
    ├── firebase-config.js  ← Configuración Firebase + datos demo
    ├── auth.js             ← Autenticación y sesiones
    └── main.js             ← Utilidades y motor IA
```

---

## 🔧 Configuración de Firebase

### Paso 1: Crear Proyecto Firebase
1. Ve a [https://console.firebase.google.com](https://console.firebase.google.com)
2. Clic en **"Agregar proyecto"**
3. Ponle nombre: `masquilishuat-music`
4. Habilita Google Analytics (opcional)

### Paso 2: Configurar Authentication
1. En Firebase Console → **Authentication** → **Sign-in method**
2. Habilita: **Email/Password**
3. Opcional: Habilita **Google** y **Facebook**

### Paso 3: Configurar Firestore
1. **Firestore Database** → **Crear base de datos**
2. Elige modo **Producción** o **Prueba** (usa Prueba para desarrollo)
3. Selecciona región: `us-central1`

### Paso 4: Obtener credenciales
1. **Configuración del proyecto** (ícono ⚙️) → **Tus apps**
2. Clic en **"</>"** (Web)
3. Registra la app como `masquilishuat-web`
4. Copia el objeto `firebaseConfig`

### Paso 5: Actualizar el código
Abre `js/firebase-config.js` y reemplaza:
```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY_REAL",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

---

## 🏛️ Colecciones Firestore

```
users/          → Usuarios registrados (artistas, productores, público)
artists/        → Perfiles de artistas
events/         → Eventos musicales
spaces/         → Espacios culturales
follows/        → Relaciones de seguimiento
reviews/        → Reseñas y valoraciones
connections/    → Conexiones generadas
```

---

## 👥 Roles de Usuario

| Rol | Descripción | Acceso |
|-----|-------------|--------|
| **Público** 🎧 | Fanáticos y oyentes | Descubrir artistas, eventos, espacios |
| **Artista** 🎤 | Músicos emergentes | Perfil público, subir música, postularse a eventos |
| **Productor** 🎛️ | Gestores/Productores | Buscar artistas, organizar eventos, gestionar venues |

---

## ✨ Funcionalidades

- **Landing Page**: Hero animado, estadísticas, artistas destacados, sección IA, eventos
- **Autenticación**: Login/registro con 3 roles, Firebase Auth, modo demo sin Firebase
- **Artistas**: Grid con filtros por género y departamento, búsqueda, ordenamiento
- **Eventos**: Lista con sidebar de detalle, filtros por género y precio
- **Espacios**: Grid con panel lateral de detalle, filtros por tipo
- **Motor IA**: Quiz de preferencias → recomendaciones personalizadas de artistas y eventos
- **Perfil Artista**: Info completa, análisis de audio IA, muestras musicales, eventos

---

## 🚀 Cómo ejecutar localmente

### Opción 1: VS Code Live Server
1. Instala extensión **Live Server** en VS Code
2. Clic derecho en `index.html` → **Open with Live Server**

### Opción 2: Python (simple HTTP server)
```bash
cd masquilishuat-music
python3 -m http.server 8000
# Abre: http://localhost:8000
```

### Opción 3: Node.js
```bash
npx serve masquilishuat-music
```

---

## 📱 Sin Firebase (Modo Demo)
El proyecto funciona **sin configurar Firebase**. Los datos de demo están en `js/firebase-config.js`:
- Los usuarios se guardan en `localStorage`
- Los artistas, eventos y espacios usan datos predefinidos

---

## 🎨 Stack Tecnológico
- **Frontend**: HTML5, CSS3 (Variables CSS), JavaScript ES6+
- **Base de datos**: Firebase Firestore
- **Autenticación**: Firebase Auth
- **Fonts**: Syne (display) + DM Sans (body) — Google Fonts
- **IA**: Motor de recomendación en JavaScript (puntuación por compatibilidad)

---

## 📞 Contacto
- Email: hola@masquilishuat.sv
- Ubicación: San Salvador, El Salvador
- Proyecto apoyado por el Ministerio de Cultura de El Salvador

---
*© 2026 Masquilishuat Music — Hecho con ❤️ para la música salvadoreña*
