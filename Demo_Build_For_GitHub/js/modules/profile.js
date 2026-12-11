/**
 * Apex Financial OS - Executive Profile & Identity Module
 * Manages user avatar, workspace identity, custom role, photo upload, and global branding.
 */

window.ProfileModule = {
  init() {
    this.ensureProfileState();
    this.render();

    // Listen for state changes to keep profile widgets synced
    if (window.AppState && typeof window.AppState.subscribe === 'function') {
      window.AppState.subscribe(() => {
        this.render();
      });
    }

    // Keyboard shortcut for Omnibox Search: Ctrl + K / Cmd + K
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('topGlobalSearchInput') || document.getElementById('globalSearchInput');
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        }
      }
    });
  },

  ensureProfileState() {
    const s = window.AppState ? window.AppState.get() : {};
    if (!s.userProfile) {
      s.userProfile = {
        name: s.userName || 'Alex Vance',
        role: 'Wealth Architect ⚡',
        email: 'alex@apexfinancial.io',
        workspace: 'Personal Financial Vault',
        avatar: '', // Base64 image
        presetAvatar: '', // E.g. 💼, ⚡
        currency: s.currency || 'USD',
        monthlyTarget: 1500
      };
      if (window.AppState && typeof window.AppState.save === 'function') {
        window.AppState.save();
      }
    }
  },

  getProfile() {
    this.ensureProfileState();
    return (window.AppState && window.AppState.get && window.AppState.get().userProfile) || {
      name: 'Alex Vance',
      role: 'Wealth Architect ⚡',
      email: 'alex@apexfinancial.io',
      workspace: 'Personal Financial Vault',
      avatar: '',
      presetAvatar: '',
      currency: 'USD',
      monthlyTarget: 1500
    };
  },

  getInitials(name) {
    if (!name || typeof name !== 'string') return 'AV';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 0) return 'AV';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  },

  render() {
    const p = this.getProfile();
    const initials = this.getInitials(p.name);

    // 1. Sidebar Profile Card (if present)
    const sbName = document.getElementById('sidebarProfileName');
    const sbRole = document.getElementById('sidebarProfileRole');
    const sbImg = document.getElementById('sidebarAvatarImg');
    const sbInitials = document.getElementById('sidebarAvatarInitials');

    if (sbName) sbName.textContent = p.name || 'Alex Vance';
    if (sbRole) sbRole.textContent = p.role || 'Wealth Architect ⚡';

    if (p.avatar) {
      if (sbImg) {
        sbImg.src = p.avatar;
        sbImg.classList.remove('hidden');
      }
      if (sbInitials) sbInitials.classList.add('hidden');
    } else if (p.presetAvatar) {
      if (sbImg) sbImg.classList.add('hidden');
      if (sbInitials) {
        sbInitials.textContent = p.presetAvatar;
        sbInitials.classList.remove('hidden');
      }
    } else {
      if (sbImg) sbImg.classList.add('hidden');
      if (sbInitials) {
        sbInitials.textContent = initials;
        sbInitials.classList.remove('hidden');
      }
    }

    // 2. Top Header Bar Profile Pill (Upper Right of Top Bar)
    const topName = document.getElementById('topbarProfileName');
    const topRole = document.getElementById('topbarProfileRole');
    const topImg = document.getElementById('topbarAvatarImg');
    const topInitials = document.getElementById('topbarAvatarInitials');

    if (topName) topName.textContent = p.name || 'Alex Vance';
    if (topRole) topRole.textContent = p.role || 'Wealth Architect ⚡';

    if (p.avatar) {
      if (topImg) {
        topImg.src = p.avatar;
        topImg.classList.remove('hidden');
      }
      if (topInitials) topInitials.classList.add('hidden');
    } else if (p.presetAvatar) {
      if (topImg) topImg.classList.add('hidden');
      if (topInitials) {
        topInitials.textContent = p.presetAvatar;
        topInitials.classList.remove('hidden');
      }
    } else {
      if (topImg) topImg.classList.add('hidden');
      if (topInitials) {
        topInitials.textContent = initials;
        topInitials.classList.remove('hidden');
      }
    }

    // 3. Modal Preview Avatar
    const modalImg = document.getElementById('modalAvatarPreview');
    const modalInitials = document.getElementById('modalAvatarInitials');
    if (modalImg && modalInitials) {
      if (p.avatar) {
        modalImg.src = p.avatar;
        modalImg.classList.remove('hidden');
        modalInitials.classList.add('hidden');
      } else if (p.presetAvatar) {
        modalImg.classList.add('hidden');
        modalInitials.textContent = p.presetAvatar;
        modalInitials.classList.remove('hidden');
      } else {
        modalImg.classList.add('hidden');
        modalInitials.textContent = initials;
        modalInitials.classList.remove('hidden');
      }
    }
  },

  openModal() {
    try {
      this.ensureProfileState();
      const p = this.getProfile();
      const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = (val !== undefined && val !== null) ? val : '';
      };

      setVal('profileFormName', p.name);
      setVal('profileFormRole', p.role);
      setVal('profileFormWorkspace', p.workspace);
      setVal('profileFormEmail', p.email);
      setVal('profileFormCurrency', p.currency || 'USD');
      setVal('profileFormSavingsGoal', p.monthlyTarget || 1500);

      this.render();

      const modal = document.getElementById('profileModal');
      if (modal) {
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
      }
    } catch (err) {
      console.error('Error opening profile modal:', err);
      const modal = document.getElementById('profileModal');
      if (modal) {
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
      }
    }
  },

  closeModal() {
    const modal = document.getElementById('profileModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.style.display = 'none';
    }
  },

  handlePhotoUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (file.size > 2.5 * 1024 * 1024) {
      alert('Please upload an image smaller than 2.5MB to ensure fast offline loading.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target.result;
      const s = window.AppState ? window.AppState.get() : {};
      if (!s.userProfile) s.userProfile = {};
      s.userProfile.avatar = base64;
      s.userProfile.presetAvatar = '';
      if (window.AppState && typeof window.AppState.save === 'function') {
        window.AppState.save();
      }
      this.render();
    };
    reader.readAsDataURL(file);
  },

  removePhoto() {
    const s = window.AppState ? window.AppState.get() : {};
    if (!s.userProfile) s.userProfile = {};
    s.userProfile.avatar = '';
    s.userProfile.presetAvatar = '';
    if (window.AppState && typeof window.AppState.save === 'function') {
      window.AppState.save();
    }
    this.render();
  },

  setPresetAvatar(icon) {
    const s = window.AppState ? window.AppState.get() : {};
    if (!s.userProfile) s.userProfile = {};
    s.userProfile.avatar = '';
    s.userProfile.presetAvatar = icon;
    if (window.AppState && typeof window.AppState.save === 'function') {
      window.AppState.save();
    }
    this.render();
  },

  save(formData) {
    const s = window.AppState ? window.AppState.get() : {};
    s.userProfile = Object.assign(s.userProfile || {}, formData);
    s.userName = formData.name || s.userName;
    
    // Sync currency if changed
    if (formData.currency && window.SetupModule && typeof window.SetupModule.changeCurrency === 'function') {
      const symbolMap = { USD: '$', EUR: '€', GBP: '£', PKR: 'Rs ', INR: '₹', AED: 'AED ', CAD: 'C$', AUD: 'A$' };
      const sym = symbolMap[formData.currency] || '$';
      window.SetupModule.changeCurrency(sym);
    }

    if (window.AppState && typeof window.AppState.save === 'function') {
      window.AppState.save();
    }
    this.render();
    this.closeModal();

    if (typeof confetti === 'function') {
      confetti({ particleCount: 35, spread: 65, origin: { y: 0.25 } });
    }
  }
};

// Global helper for opening/closing profile modal
window.openProfileModal = function() {
  if (window.ProfileModule && typeof window.ProfileModule.openModal === 'function') {
    window.ProfileModule.openModal();
  } else {
    const m = document.getElementById('profileModal');
    if (m) {
      m.classList.remove('hidden');
      m.style.display = 'flex';
    }
  }
};
window.closeProfileModal = function() {
  if (window.ProfileModule && typeof window.ProfileModule.closeModal === 'function') {
    window.ProfileModule.closeModal();
  } else {
    const m = document.getElementById('profileModal');
    if (m) {
      m.classList.add('hidden');
      m.style.display = 'none';
    }
  }
};
