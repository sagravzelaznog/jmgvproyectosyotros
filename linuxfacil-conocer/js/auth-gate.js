/* ==========================================================================
   Terminal Core >_ · LinuxFácil Lab (Edición CONOCER)
   Puerta de Acceso Unificada con Firebase (Misma Credencial que jmgvproyectosyotros)
   - Proyecto Firebase compartido: calculointegral-2601b
   - Valida colección Firestore Users/{uid} (hasAccess + expiresAt) y Admin UID
   - Soporta SSO silencioso vía postMessage desde la plataforma principal
   - Sincroniza avance de progreso con /api/user/save-progress del padre
   ========================================================================== */

(function () {
  'use strict';

  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyCWi_ko-0i-esAuNiO5EIQe-gThnQ1-iaM',
    authDomain: 'calculointegral-2601b.firebaseapp.com',
    projectId: 'calculointegral-2601b',
    storageBucket: 'calculointegral-2601b.firebasestorage.app',
    messagingSenderId: '818910932073',
    appId: '1:818910932073:web:b7e2e4bbd4033d250386f8',
    measurementId: 'G-BBH4XLGFM3'
  };

  const ADMIN_UID = 'Ab8rXaEqFJcdV7ykrlTJWuReS8D2';
  const PLATFORM_URL = 'https://jmgvproyectosyotros.vercel.app';
  const ALLOWED_PARENT_ORIGINS = [
    'https://jmgvproyectosyotros.vercel.app',
    'https://jmgvproyectosyotros-sagravzelaznogs-projects.vercel.app',
    'https://jmgvproyectosyotros-git-main-sagravzelaznogs-projects.vercel.app',
    'https://plataforma-cursos-peach.vercel.app',
    'https://plataforma-cursos-sagravzelaznogs-projects.vercel.app',
    'http://localhost:3000'
  ];

  function isAllowedParentOrigin(origin) {
    if (!origin) return false;
    if (ALLOWED_PARENT_ORIGINS.indexOf(origin) !== -1) return true;
    return /^https:\/\/(jmgvproyectosyotros|plataforma-cursos)-[a-z0-9-]+\.vercel\.app$/.test(origin);
  }

  let auth = null;
  let db = null;
  let unsubUserDoc = null;
  let activeParentOrigin = null;
  let lastSyncedScore = -1;
  let ssoAttempted = false;

  function isLocalFileMode() {
    return window.location.protocol === 'file:';
  }

  function isEmbedded() {
    try {
      return window.self !== window.top;
    } catch (e) {
      return true;
    }
  }

  function getEl(id) {
    return document.getElementById(id);
  }

  function showOverlay(mode, message) {
    const overlay = getEl('auth-gate-overlay');
    const loadingBox = getEl('auth-state-loading');
    const loginBox = getEl('auth-state-login');
    const paywallBox = getEl('auth-state-paywall');
    const errEl = getEl('auth-login-error');
    const paywallMsg = getEl('auth-paywall-msg');

    if (!overlay) return;
    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden', 'false');

    if (loadingBox) loadingBox.classList.toggle('hidden', mode !== 'loading');
    if (loginBox) loginBox.classList.toggle('hidden', mode !== 'login');
    if (paywallBox) paywallBox.classList.toggle('hidden', mode !== 'paywall');

    if (errEl) {
      if (mode === 'login' && message) {
        errEl.textContent = message;
        errEl.classList.remove('hidden');
      } else {
        errEl.classList.add('hidden');
      }
    }

    if (paywallMsg && mode === 'paywall' && message) {
      paywallMsg.textContent = message;
    }

    if (window.LinuxLab && window.LinuxLab.Hints) {
      window.LinuxLab.Hints.audit();
    }
  }

  function unlockApp(user, isAdmin) {
    const overlay = getEl('auth-gate-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
      overlay.setAttribute('aria-hidden', 'true');
    }

    const logoutBtn = getEl('btn-auth-logout');
    if (logoutBtn) logoutBtn.classList.remove('hidden');

    const adminBadge = getEl('header-admin-badge');
    if (adminBadge) adminBadge.classList.toggle('hidden', !isAdmin);

    // Sincronizar email y nombre inicial con el estado del curso sin borrar avances locales
    if (window.LinuxLab && window.LinuxLab.State && user) {
      const current = window.LinuxLab.State.get().profile;
      const patch = { email: user.email || current.email || '' };
      if (!current.name || current.name === 'Participante Invitado') {
        const display = user.displayName || (user.email ? user.email.split('@')[0] : 'Participante');
        patch.name = display;
      }
      window.LinuxLab.State.updateProfile(patch);
    }

    if (window.LinuxLab && window.LinuxLab.Hints) {
      window.LinuxLab.Hints.audit();
    }
  }

  function translateFirebaseError(err) {
    const code = (err && err.code) || '';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'Correo o contraseña incorrectos. Usa las mismas credenciales de tu cuenta en Variacional.io.';
    }
    if (code === 'auth/invalid-email') {
      return 'El formato del correo electrónico no es válido.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Demasiados intentos seguidos. Espera un momento e intenta de nuevo.';
    }
    if (code === 'auth/network-request-failed') {
      return 'Sin conexión a internet para validar tu credencial. Revisa tu red.';
    }
    return (err && err.message) || 'No se pudo iniciar sesión. Intenta nuevamente.';
  }

  function notifyParentProgress(progress) {
    if (!isEmbedded() || !progress) return;
    if (progress.total === lastSyncedScore) return;
    lastSyncedScore = progress.total;

    const targetOrigin = activeParentOrigin || PLATFORM_URL;
    try {
      window.parent.postMessage({
        type: 'SAVE_PROGRESS',
        lessonId: 'linuxfacil-conocer',
        score: progress.total,
        total: 100
      }, targetOrigin);
    } catch (e) {
      // Ignorar si el origen padre no coincide
    }
  }

  function requestParentSSO() {
    if (!isEmbedded()) return;
    try {
      // Señal sin datos sensibles para solicitar al padre autorizado que envíe el Custom Token SSO
      window.parent.postMessage({ type: 'LINUXFACIL_READY_FOR_SSO' }, '*');
    } catch (e) {
      // Ignorar si no hay ventana padre accesible
    }
  }

  function checkUserAccess(user) {
    if (unsubUserDoc) {
      unsubUserDoc();
      unsubUserDoc = null;
    }

    if (!user) {
      const logoutBtn = getEl('btn-auth-logout');
      if (logoutBtn) logoutBtn.classList.add('hidden');
      const adminBadge = getEl('header-admin-badge');
      if (adminBadge) adminBadge.classList.add('hidden');

      if (isEmbedded() && !ssoAttempted) {
        ssoAttempted = true;
        showOverlay('loading');
        requestParentSSO();
        // Si el padre no responde SSO en 3.5s, mostrar formulario de login directo
        setTimeout(function () {
          if (auth && !auth.currentUser) {
            showOverlay('login');
          }
        }, 3500);
      } else {
        showOverlay('login');
      }
      return;
    }

    const isAdmin = user.uid === ADMIN_UID;
    if (isAdmin) {
      unlockApp(user, true);
      return;
    }

    // Misma regla de Firestore que AuthProvider.tsx / ProtectedRoute.tsx
    showOverlay('loading');
    unsubUserDoc = db.collection('Users').doc(user.uid).onSnapshot(
      function (docSnap) {
        if (!docSnap.exists) {
          showOverlay('paywall', 'Tu cuenta (' + (user.email || '') + ') no tiene un plan de acceso activo todavía en la plataforma.');
          return;
        }
        const data = docSnap.data() || {};
        let validAccess = Boolean(data.hasAccess);
        if (data.expiresAt) {
          const exp = new Date(data.expiresAt);
          if (!isNaN(exp.getTime()) && new Date() > exp) {
            validAccess = false;
          }
        }

        if (validAccess) {
          unlockApp(user, false);
        } else {
          showOverlay('paywall', 'Tu periodo de acceso en la plataforma ha expirado o está pendiente de activación.');
        }
      },
      function (error) {
        console.error('[AuthGate] Error leyendo documento Users:', error);
        showOverlay('paywall', 'No fue posible verificar tu suscripción en este momento. Reintenta o ingresa desde la plataforma principal.');
      }
    );
  }

  function bindAuthUI() {
    const loginForm = getEl('auth-login-form');
    const loginBtn = getEl('btn-auth-submit');

    if (loginForm) {
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!auth) return;
        const email = (getEl('auth-email-input').value || '').trim();
        const password = getEl('auth-password-input').value || '';
        if (!email || !password) return;

        if (loginBtn) {
          loginBtn.disabled = true;
          loginBtn.textContent = 'Verificando credencial...';
        }

        auth.signInWithEmailAndPassword(email, password)
          .then(function () {
            if (window.LinuxLab && window.LinuxLab.App) {
              window.LinuxLab.App.showToast('🔓 Sesión iniciada con tu cuenta de la plataforma.', 'emerald');
            }
          })
          .catch(function (err) {
            showOverlay('login', translateFirebaseError(err));
          })
          .finally(function () {
            if (loginBtn) {
              loginBtn.disabled = false;
              loginBtn.textContent = 'Entrar con mi cuenta ▶';
            }
          });
      });
    }

    const logoutBtns = [getEl('btn-auth-logout'), getEl('btn-paywall-logout')];
    logoutBtns.forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener('click', function () {
        if (!auth) return;
        auth.signOut().then(function () {
          showOverlay('login');
          if (window.LinuxLab && window.LinuxLab.App) {
            window.LinuxLab.App.showToast('👋 Sesión cerrada correctamente.', 'cyan');
          }
        });
      });
    });

    // Receptor seguro de SSO Custom Token desde la plataforma principal
    window.addEventListener('message', function (event) {
      if (!isAllowedParentOrigin(event.origin)) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'FIREBASE_SSO_TOKEN' && data.customToken && auth) {
        activeParentOrigin = event.origin;
        showOverlay('loading');
        auth.signInWithCustomToken(data.customToken).catch(function (err) {
          console.error('[AuthGate] Falló SSO con Custom Token:', err);
          showOverlay('login', 'Inicia sesión con tu correo y contraseña de la plataforma.');
        });
      }
    });

    // Sincronizar progreso automáticamente al padre embebido
    if (window.LinuxLab && window.LinuxLab.State) {
      window.LinuxLab.State.subscribe(function (_state, progress) {
        notifyParentProgress(progress);
      });
    }
  }

  function init() {
    bindAuthUI();

    // Permitir pruebas locales offline cuando se abre con doble clic (file://)
    if (isLocalFileMode()) {
      const overlay = getEl('auth-gate-overlay');
      if (overlay) overlay.classList.add('hidden');
      return;
    }

    if (typeof window.firebase === 'undefined') {
      showOverlay('login', 'No se pudo cargar el módulo de autenticación Firebase. Verifica tu conexión a internet.');
      return;
    }

    showOverlay('loading');

    try {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(FIREBASE_CONFIG);
      }
      auth = window.firebase.auth();
      db = window.firebase.firestore();
      auth.onAuthStateChanged(checkUserAccess);
    } catch (err) {
      console.error('[AuthGate] Error inicializando Firebase:', err);
      showOverlay('login', 'Error al conectar con el servicio de credenciales.');
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  window.LinuxLab = window.LinuxLab || {};
  window.LinuxLab.AuthGate = {
    PLATFORM_URL: PLATFORM_URL
  };
})();
