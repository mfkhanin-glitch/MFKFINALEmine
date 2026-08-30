/**
 * @file safeStorage.ts
 * Safe wrappers for localStorage and sessionStorage that never throw SecurityError,
 * QuotaExceededError, or access exceptions in Safari Private Browsing, iOS WebViews,
 * or strict cookie-blocking environments.
 */

const memoryStorage = new Map<string, string>();

export const safeSessionStorage = {
  getItem: (key: string): string | null => {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        return window.sessionStorage.getItem(key);
      }
    } catch {
      // Private browsing / restricted iframe
    }
    return memoryStorage.get(`session_${key}`) || null;
  },

  setItem: (key: string, value: string): void => {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.setItem(key, value);
        return;
      }
    } catch {
      // Quota exceeded or private browsing
    }
    memoryStorage.set(`session_${key}`, value);
  },

  removeItem: (key: string): void => {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.removeItem(key);
      }
    } catch {}
    memoryStorage.delete(`session_${key}`);
  }
};

export const safeLocalStorage = {
  getItem: (key: string): string | null => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(key);
      }
    } catch {
      // Private browsing / restricted iframe
    }
    return memoryStorage.get(`local_${key}`) || null;
  },

  setItem: (key: string, value: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
        return;
      }
    } catch {
      // Quota exceeded or private browsing
    }
    memoryStorage.set(`local_${key}`, value);
  },

  removeItem: (key: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {}
    memoryStorage.delete(`local_${key}`);
  }
};
