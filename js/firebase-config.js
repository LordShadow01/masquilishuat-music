// ===== MASQUILISHUAT MUSIC - FIREBASE CONFIG =====
// ⚠️ REEMPLAZA ESTOS VALORES CON TU CONFIGURACIÓN DE FIREBASE
// Ve a: https://console.firebase.google.com -> Tu Proyecto -> Configuración del Proyecto

const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
  measurementId: "G-XXXXXXXXXX"
};

// Inicializar Firebase
if (typeof firebase !== 'undefined') {
  try {
    firebase.initializeApp(firebaseConfig);
    console.log("✅ Firebase inicializado correctamente");
  } catch (e) {
    if (e.code !== 'app/duplicate-app') {
      console.error("Error inicializando Firebase:", e);
    }
  }
}

// Exportar referencias principales
const db = typeof firebase !== 'undefined' ? firebase.firestore() : null;
const auth = typeof firebase !== 'undefined' ? firebase.auth() : null;
const storage = typeof firebase !== 'undefined' ? firebase.storage() : null;

// ===== COLECCIONES DE FIRESTORE =====
const COLLECTIONS = {
  USERS: 'users',
  ARTISTS: 'artists',
  EVENTS: 'events',
  SPACES: 'spaces',
  FOLLOWS: 'follows',
  REVIEWS: 'reviews',
  CONNECTIONS: 'connections'
};

// ===== DATOS DE DEMO (para cuando Firebase no está configurado) =====
const DEMO_ARTISTS = [
  {
    id: '1',
    name: 'El Tigre SV',
    genre: 'Reggaetón',
    subGenres: ['dembow', 'electrónica'],
    city: 'Soyapango',
    department: 'San Salvador',
    followers: 15600,
    plays: 67000,
    rating: 4.5,
    verified: true,
    tags: ['reggaetón', 'dembow', 'electrónica', 'urbano'],
    bio: 'Artista emergente que fusiona dembow, reggaetón y electrónica con letras que reflejan la vida cotidiana de las comunidades salvadoreñas.',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    audio: { energia: 92, danzabilidad: 95, acustico: 5, positividad: 70, bpm: 140 }
  },
  {
    id: '2',
    name: 'Diego Rivas',
    genre: 'Hip-Hop',
    subGenres: ['rap', 'urbano'],
    city: 'San Salvador',
    department: 'San Salvador',
    followers: 11200,
    plays: 45000,
    rating: 4.8,
    verified: false,
    tags: ['hip-hop', 'rap', 'urbano'],
    bio: 'MC y productor de San Salvador con flows únicos y letras conscientes sobre la realidad salvadoreña.',
    cover: 'https://images.unsplash.com/photo-1571266028243-d220c6a2d895?w=400&h=300&fit=crop',
    audio: { energia: 80, danzabilidad: 75, acustico: 15, positividad: 60, bpm: 95 }
  },
  {
    id: '3',
    name: 'María García',
    genre: 'Pop',
    subGenres: ['fusión', 'vocalista'],
    city: 'Santa Ana',
    department: 'Santa Ana',
    followers: 8900,
    plays: 34000,
    rating: 4.9,
    verified: true,
    tags: ['vocalista', 'pop', 'fusión'],
    bio: 'Cantante y compositora con una voz única que mezcla pop latinoamericano con sonidos contemporáneos.',
    cover: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
    audio: { energia: 70, danzabilidad: 65, acustico: 45, positividad: 85, bpm: 110 }
  },
  {
    id: '4',
    name: 'Valentina Cruz',
    genre: 'R&B / Soul',
    subGenres: ['soul', 'compositora'],
    city: 'La Libertad',
    department: 'La Libertad',
    followers: 7300,
    plays: 29000,
    rating: 4.9,
    verified: false,
    tags: ['R&B', 'soul', 'compositora'],
    bio: 'Voz poderosa del R&B salvadoreño con influencias soul y jazz moderno.',
    cover: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=300&fit=crop',
    audio: { energia: 65, danzabilidad: 70, acustico: 55, positividad: 75, bpm: 85 }
  },
  {
    id: '5',
    name: 'Los Cuscatlecos',
    genre: 'Folk / Cumbia',
    subGenres: ['cumbia', 'folk', 'marimba'],
    city: 'San Miguel',
    department: 'San Miguel',
    followers: 6200,
    plays: 20000,
    rating: 4.6,
    verified: true,
    tags: ['cumbia', 'folk', 'marimba'],
    bio: 'Grupo que rescata las tradiciones musicales de El Salvador mezclándolas con ritmos contemporáneos.',
    cover: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=300&fit=crop',
    audio: { energia: 75, danzabilidad: 88, acustico: 70, positividad: 90, bpm: 120 }
  },
  {
    id: '6',
    name: 'Carlos Mendoza',
    genre: 'Rock Alternativo',
    subGenres: ['guitarrista', 'compositor', 'rock'],
    city: 'San Salvador',
    department: 'San Salvador',
    followers: 4800,
    plays: 12000,
    rating: 4.7,
    verified: false,
    tags: ['guitarrista', 'compositor', 'rock'],
    bio: 'Guitarrista y compositor de rock alternativo con influencias del grunge y el post-rock latinoamericano.',
    cover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=300&fit=crop',
    audio: { energia: 85, danzabilidad: 50, acustico: 35, positividad: 55, bpm: 130 }
  },
  {
    id: '7',
    name: 'Luna Azul',
    genre: 'Indie',
    subGenres: ['dream pop', 'dúo'],
    city: 'Antiguo Cuscatlán',
    department: 'La Libertad',
    followers: 3900,
    plays: 11000,
    rating: 4.7,
    verified: false,
    tags: ['indie', 'dream pop', 'dúo'],
    bio: 'Dúo indie-pop con sonidos etéreos y letras poéticas sobre la identidad salvadoreña.',
    cover: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=300&fit=crop',
    audio: { energia: 50, danzabilidad: 55, acustico: 60, positividad: 70, bpm: 100 }
  },
  {
    id: '8',
    name: 'Marcos Flores',
    genre: 'Jazz',
    subGenres: ['piano', 'latin jazz'],
    city: 'San Salvador',
    department: 'San Salvador',
    followers: 2800,
    plays: 9000,
    rating: 4.8,
    verified: false,
    tags: ['jazz', 'piano', 'latin jazz'],
    bio: 'Pianista de jazz con formación clásica y alma latina, creando fusiones únicas del jazz con ritmos centroamericanos.',
    cover: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=300&fit=crop',
    audio: { energia: 45, danzabilidad: 50, acustico: 80, positividad: 80, bpm: 75 }
  }
];

const DEMO_EVENTS = [
  {
    id: '1',
    title: 'Festival Nacional de Música Emergente',
    genre: 'Multigenero',
    date: { day: '11', month: 'ABR', full: 'sábado, 11 de abril de 2026' },
    time: '16:00 hrs',
    venue: 'Parque Cuscatlán, San Salvador',
    attendees: 4500,
    capacity: 8000,
    price: 0,
    isFree: true,
    artists: ['Carlos Mendoza', 'El Tigre SV'],
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=350&fit=crop',
    description: 'El evento más esperado del año reúne a los mejores artistas emergentes de El Salvador. Cinco escenarios simultáneos, talleres de producción musical y networking con productores.'
  },
  {
    id: '2',
    title: 'Noche Latina: Soul & Cumbia',
    genre: 'Soul / Cumbia',
    date: { day: '27', month: 'MAR', full: 'jueves, 27 de marzo de 2026' },
    time: '20:00 hrs',
    venue: 'La Luna Casa y Arte, San Salvador',
    attendees: 280,
    capacity: 350,
    price: 8,
    isFree: false,
    artists: ['Valentina Cruz', 'Los Cuscatlecos'],
    cover: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=350&fit=crop',
    description: 'Una noche especial donde el soul y la cumbia se fusionan en el icónico venue capitalino.'
  },
  {
    id: '3',
    title: 'Showcase Indie & Jazz',
    genre: 'Indie / Jazz',
    date: { day: '4', month: 'ABR', full: 'sábado, 4 de abril de 2026' },
    time: '19:30 hrs',
    venue: 'Teatro Nacional de El Salvador, San Salvador',
    attendees: 890,
    capacity: 1200,
    price: 15,
    isFree: false,
    artists: ['Luna Azul', 'Marcos Flores'],
    cover: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&h=350&fit=crop',
    description: 'Una noche de música indie y jazz en el teatro más emblemático del país.'
  },
  {
    id: '4',
    title: 'Urban Night: Hip-Hop & Reggaetón',
    genre: 'Hip-Hop / Reggaetón',
    date: { day: '21', month: 'MAR', full: 'viernes, 21 de marzo de 2026' },
    time: '21:00 hrs',
    venue: 'Centro Cultural de España, San Salvador',
    attendees: 410,
    capacity: 500,
    price: 10,
    isFree: false,
    artists: ['Diego Rivas', 'El Tigre SV'],
    cover: 'https://images.unsplash.com/photo-1571266028243-d220c6a2d895?w=600&h=350&fit=crop',
    description: 'La noche urbana más esperada con los mejores representantes del hip-hop y reggaetón salvadoreño.'
  },
  {
    id: '5',
    title: 'Raíces: Música Tradicional SV',
    genre: 'Folk / Tradicional',
    date: { day: '18', month: 'ABR', full: 'sábado, 18 de abril de 2026' },
    time: '17:00 hrs',
    venue: 'Parque Bicentenario, San Salvador',
    attendees: 1800,
    capacity: 3000,
    price: 0,
    isFree: true,
    artists: ['Los Cuscatlecos'],
    cover: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=350&fit=crop',
    description: 'Una celebración de la música tradicional y folclórica de El Salvador con artistas emergentes que reviven las raíces.'
  },
  {
    id: '6',
    title: 'Café Session: Voces Femeninas',
    genre: 'Pop / Soul',
    date: { day: '25', month: 'ABR', full: 'viernes, 25 de abril de 2026' },
    time: '18:00 hrs',
    venue: 'Café Tecleño, Santa Tecla',
    attendees: 130,
    capacity: 150,
    price: 5,
    isFree: false,
    artists: ['María García', 'Valentina Cruz'],
    cover: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=350&fit=crop',
    description: 'Una sesión íntima con las mejores voces femeninas emergentes de El Salvador.'
  }
];

const DEMO_SPACES = [
  {
    id: '1',
    name: 'Parque Cuscatlán',
    type: 'Espacio Abierto',
    city: 'San Salvador',
    rating: 4.8,
    capacity: 10000,
    description: 'El espacio cultural más grande de San Salvador. Ideal para festivales y eventos masivos al aire libre con diversidad de géneros.',
    genres: ['Rock', 'Pop', 'Folk', 'Hip-Hop'],
    services: ['Escenario Principal', 'Estacionamiento', 'Seguridad', 'Área de Comida'],
    email: 'eventos@sansalvador.gob.sv',
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=250&fit=crop'
  },
  {
    id: '2',
    name: 'La Luna Casa y Arte',
    type: 'Bar / Venue',
    city: 'San Salvador',
    rating: 4.9,
    capacity: 350,
    description: 'Icónico venue cultural de San Salvador con décadas de historia musical. Espacio íntimo ideal para shows de rock, cumbia, soul y jazz con excelente acústica.',
    genres: ['Rock', 'Jazz', 'Soul', 'Cumbia'],
    services: ['Bar', 'Iluminación Profesional', 'Sistema de Sonido', 'Camerinos', 'Terraza'],
    email: 'info@lalunahouse.sv',
    cover: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=250&fit=crop'
  },
  {
    id: '3',
    name: 'Teatro Nacional de El Salvador',
    type: 'Teatro',
    city: 'San Salvador',
    rating: 4.9,
    capacity: 1200,
    description: 'Joya arquitectónica del siglo XIX, el Teatro Nacional es el espacio más prestigioso para la música clásica, jazz y performances de alta calidad.',
    genres: ['Clásica', 'Jazz', 'Ópera', 'Indie'],
    services: ['Acústica Premium', 'Camerinos VIP', 'Equipo Técnico', 'Estacionamiento VIP'],
    email: 'reservas@teatronacional.sv',
    cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop'
  },
  {
    id: '4',
    name: 'Centro Cultural de España',
    type: 'Centro Cultural',
    city: 'San Salvador',
    rating: 4.7,
    capacity: 500,
    description: 'Espacio cultural multidisciplinar que apoya a artistas emergentes mediante residencias, showcases y festivales de música urbana y experimental.',
    genres: ['Hip-Hop', 'Reggaetón', 'Rock', 'Electronic'],
    services: ['Sala de Ensayo', 'Estudio de Grabación', 'Sala de Exposiciones', 'Cafetería'],
    email: 'cultura@ccespana.sv',
    cover: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=250&fit=crop'
  },
  {
    id: '5',
    name: 'Café Tecleño',
    type: 'Café / Venue',
    city: 'Santa Tecla',
    rating: 4.6,
    capacity: 150,
    description: 'Acogedor café-venue en el corazón de Santa Tecla, perfecto para sesiones íntimas, jazz, folk y lanzamientos de álbumes.',
    genres: ['Jazz', 'Folk', 'Indie', 'Pop'],
    services: ['Bar', 'Sonido Básico', 'Iluminación', 'Wi-Fi'],
    email: 'hola@cafetecleno.sv',
    cover: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=250&fit=crop'
  }
];

// ===== FIREBASE HELPERS =====
async function saveToFirebase(collection, data, id = null) {
  if (!db) return { success: false, demo: true };
  try {
    if (id) {
      await db.collection(collection).doc(id).set(data);
    } else {
      await db.collection(collection).add(data);
    }
    return { success: true };
  } catch (e) {
    console.error('Firebase write error:', e);
    return { success: false, error: e.message };
  }
}

async function getFromFirebase(collection, filters = []) {
  if (!db) return null;
  try {
    let query = db.collection(collection);
    filters.forEach(f => { query = query.where(f.field, f.op, f.value); });
    const snap = await query.get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    console.error('Firebase read error:', e);
    return null;
  }
}
