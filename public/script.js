// Default configuration
const defaultConfig = {
      college_name: 'QIS College',
      welcome_text: 'Welcome to QIS College',
      primary_color: '#667eea',
      secondary_color: '#f093fb',
      text_color: '#ffffff',
      accent_color: '#f5576c',
      surface_color: '#764ba2',
      font_family: 'Poppins',
      font_size: 16
    };

    // Users storage (temporary - localStorage based)
    let users = JSON.parse(localStorage.getItem('qis_users') || '[]');
    let currentUser = JSON.parse(localStorage.getItem('qis_current_user') || 'null');

    // Initialize Element SDK
    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange: async (config) => {
          const collegeName = config.college_name || defaultConfig.college_name;
          const welcomeText = config.welcome_text || defaultConfig.welcome_text;
          const fontFamily = config.font_family || defaultConfig.font_family;
          const fontSize = config.font_size || defaultConfig.font_size;
          
          document.getElementById('nav-college-name').textContent = collegeName;
          document.getElementById('welcome-heading').textContent = welcomeText;
          
          document.body.style.fontFamily = `${fontFamily}, sans-serif`;
          document.body.style.fontSize = `${fontSize}px`;
        },
        mapToCapabilities: (config) => ({
          recolorables: [
            {
              get: () => config.primary_color || defaultConfig.primary_color,
              set: (value) => { config.primary_color = value; window.elementSdk.setConfig({ primary_color: value }); }
            },
            {
              get: () => config.surface_color || defaultConfig.surface_color,
              set: (value) => { config.surface_color = value; window.elementSdk.setConfig({ surface_color: value }); }
            },
            {
              get: () => config.text_color || defaultConfig.text_color,
              set: (value) => { config.text_color = value; window.elementSdk.setConfig({ text_color: value }); }
            },
            {
              get: () => config.secondary_color || defaultConfig.secondary_color,
              set: (value) => { config.secondary_color = value; window.elementSdk.setConfig({ secondary_color: value }); }
            },
            {
              get: () => config.accent_color || defaultConfig.accent_color,
              set: (value) => { config.accent_color = value; window.elementSdk.setConfig({ accent_color: value }); }
            }
          ],
          borderables: [],
          fontEditable: {
            get: () => config.font_family || defaultConfig.font_family,
            set: (value) => { config.font_family = value; window.elementSdk.setConfig({ font_family: value }); }
          },
          fontSizeable: {
            get: () => config.font_size || defaultConfig.font_size,
            set: (value) => { config.font_size = value; window.elementSdk.setConfig({ font_size: value }); }
          }
        }),
        mapToEditPanelValues: (config) => new Map([
          ['college_name', config.college_name || defaultConfig.college_name],
          ['welcome_text', config.welcome_text || defaultConfig.welcome_text]
        ])
      });
    }

    // Navigation functions
    function showSection(sectionId) {
      document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
      const section = document.getElementById(sectionId);
      if (section) {
        section.classList.remove('hidden');
        section.classList.add('slide-in');
      }
    }

    function toggleMobileMenu() {
      document.getElementById('mobile-menu').classList.toggle('hidden');
    }

    // Modal functions
    function openModal(type) {
      document.getElementById(`${type}-modal`).classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeModal(type) {
      document.getElementById(`${type}-modal`).classList.add('hidden');
      document.body.style.overflow = '';
      document.getElementById(`${type}-error`)?.classList.add('hidden');
    }

    // Auth functions
    function updateAuthUI() {
      if (currentUser) {
        document.getElementById('guest-buttons').classList.add('hidden');
        document.getElementById('user-buttons').classList.remove('hidden');
        document.getElementById('user-name').textContent = `👋 ${currentUser.name}`;
      } else {
        document.getElementById('guest-buttons').classList.remove('hidden');
        document.getElementById('user-buttons').classList.add('hidden');
      }
    }

    function logout() {
      currentUser = null;
      localStorage.removeItem('qis_current_user');
      updateAuthUI();
    }

    // Sign Up form
    document.getElementById('signup-form').addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('signup-name').value.trim();
      const email = document.getElementById('signup-email').value.trim().toLowerCase();
      const password = document.getElementById('signup-password').value;
      const confirm = document.getElementById('signup-confirm').value;
      const errorEl = document.getElementById('signup-error');

      if (password !== confirm) {
        errorEl.textContent = 'Passwords do not match!';
        errorEl.classList.remove('hidden');
        return;
      }

      if (users.find(u => u.email === email)) {
        errorEl.textContent = 'Email already registered!';
        errorEl.classList.remove('hidden');
        return;
      }

      const newUser = { name, email, password };
      users.push(newUser);
      localStorage.setItem('qis_users', JSON.stringify(users));
      
      currentUser = { name, email };
      localStorage.setItem('qis_current_user', JSON.stringify(currentUser));
      
      closeModal('signup');
      updateAuthUI();
      this.reset();
    });

    // Sign In form
    document.getElementById('signin-form').addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('signin-email').value.trim().toLowerCase();
      const password = document.getElementById('signin-password').value;
      const errorEl = document.getElementById('signin-error');

      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        errorEl.textContent = 'Invalid email or password!';
        errorEl.classList.remove('hidden');
        return;
      }

      currentUser = { name: user.name, email: user.email };
      localStorage.setItem('qis_current_user', JSON.stringify(currentUser));
      
      closeModal('signin');
      updateAuthUI();
      this.reset();
    });

    // Contact form
    document.getElementById('contact-form').addEventListener('submit', function(e) {
      e.preventDefault();
      document.getElementById('contact-success').classList.remove('hidden');
      this.reset();
      setTimeout(() => {
        document.getElementById('contact-success').classList.add('hidden');
      }, 3000);
    });

  // Initialize
  updateAuthUI();