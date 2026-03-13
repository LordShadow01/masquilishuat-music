// ===== MASQUILISHUAT MUSIC - AUTH MODULE =====

// Estado de autenticación local (demo sin Firebase)
const AuthState = {
  currentUser: null,
  isLoading: false,

  init() {
    // Revisar si hay sesión guardada
    const saved = localStorage.getItem('masquilishuat_user');
    if (saved) {
      try {
        this.currentUser = JSON.parse(saved);
        this.updateNavbar();
      } catch (e) {
        localStorage.removeItem('masquilishuat_user');
      }
    }

    // Firebase auth listener
    if (auth) {
      auth.onAuthStateChanged(user => {
        if (user) {
          this.handleFirebaseUser(user);
        } else {
          // Check localStorage fallback
          const saved = localStorage.getItem('masquilishuat_user');
          if (saved) {
            this.currentUser = JSON.parse(saved);
          } else {
            this.currentUser = null;
          }
          this.updateNavbar();
        }
      });
    }
  },

  async handleFirebaseUser(firebaseUser) {
    if (!db) return;
    try {
      const doc = await db.collection(COLLECTIONS.USERS).doc(firebaseUser.uid).get();
      if (doc.exists) {
        this.currentUser = { uid: firebaseUser.uid, ...doc.data() };
        localStorage.setItem('masquilishuat_user', JSON.stringify(this.currentUser));
      }
    } catch (e) {
      console.error('Error getting user data:', e);
    }
    this.updateNavbar();
  },

  async loginWithEmail(email, password) {
    if (auth) {
      try {
        const cred = await auth.signInWithEmailAndPassword(email, password);
        return { success: true, uid: cred.user.uid };
      } catch (e) {
        return { success: false, error: this.parseFirebaseError(e.code) };
      }
    }

    // Demo mode fallback
    const users = JSON.parse(localStorage.getItem('masquilishuat_users') || '[]');
    const user = users.find(u => u.email === email && u.password === btoa(password));
    if (!user) return { success: false, error: 'Correo o contraseña incorrectos' };

    this.currentUser = { ...user };
    delete this.currentUser.password;
    localStorage.setItem('masquilishuat_user', JSON.stringify(this.currentUser));
    this.updateNavbar();
    return { success: true };
  },

  async registerUser({ email, password, name, role, phone = '' }) {
    const userData = {
      email, name, role, phone,
      createdAt: new Date().toISOString(),
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=7c3aed`,
      verified: false
    };

    if (auth) {
      try {
        const cred = await auth.createUserWithEmailAndPassword(email, password);
        await auth.currentUser.updateProfile({ displayName: name });
        if (db) {
          await db.collection(COLLECTIONS.USERS).doc(cred.user.uid).set({
            ...userData, uid: cred.user.uid
          });
        }
        return { success: true };
      } catch (e) {
        return { success: false, error: this.parseFirebaseError(e.code) };
      }
    }

    // Demo mode fallback
    const users = JSON.parse(localStorage.getItem('masquilishuat_users') || '[]');
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Ya existe una cuenta con este correo' };
    }
    const newUser = { ...userData, password: btoa(password), id: Date.now().toString() };
    users.push(newUser);
    localStorage.setItem('masquilishuat_users', JSON.stringify(users));

    this.currentUser = { ...userData, id: newUser.id };
    localStorage.setItem('masquilishuat_user', JSON.stringify(this.currentUser));
    return { success: true };
  },

  logout() {
    if (auth) auth.signOut().catch(console.error);
    this.currentUser = null;
    localStorage.removeItem('masquilishuat_user');
    this.updateNavbar();
    window.location.href = 'index.html';
  },

  updateNavbar() {
    const loginBtn = document.querySelector('[data-auth="login"]');
    const artistBtn = document.querySelector('[data-auth="artist"]');
    const userMenu = document.querySelector('[data-auth="user-menu"]');

    if (this.currentUser) {
      if (loginBtn) loginBtn.style.display = 'none';
      if (artistBtn) artistBtn.style.display = 'none';
      if (userMenu) {
        userMenu.style.display = 'flex';
        const nameEl = userMenu.querySelector('[data-user-name]');
        if (nameEl) nameEl.textContent = this.currentUser.name?.split(' ')[0] || 'Usuario';
        const avatarEl = userMenu.querySelector('[data-user-avatar]');
        if (avatarEl && this.currentUser.avatar) avatarEl.src = this.currentUser.avatar;
      }
    } else {
      if (loginBtn) loginBtn.style.display = '';
      if (artistBtn) artistBtn.style.display = '';
      if (userMenu) userMenu.style.display = 'none';
    }
  },

  requireAuth(redirect = 'login.html') {
    if (!this.currentUser) {
      window.location.href = redirect;
      return false;
    }
    return true;
  },

  parseFirebaseError(code) {
    const errors = {
      'auth/user-not-found': 'No existe cuenta con este correo',
      'auth/wrong-password': 'Contraseña incorrecta',
      'auth/email-already-in-use': 'Ya existe una cuenta con este correo',
      'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
      'auth/invalid-email': 'El correo no es válido',
      'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.',
      'auth/network-request-failed': 'Error de conexión. Verifica tu internet.'
    };
    return errors[code] || 'Error de autenticación. Intenta de nuevo.';
  }
};

// ===== INICIALIZAR AL CARGAR =====
document.addEventListener('DOMContentLoaded', () => {
  AuthState.init();

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // Hamburger menu
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links-mobile');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }
});

// ===== TOAST HELPER =====
function showToast(message, type = 'info', duration = 3000) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  toast.innerHTML = `<span>${icons[type] || ''}</span> ${message}`;
  toast.className = `toast ${type} show`;
  setTimeout(() => toast.classList.remove('show'), duration);
}
