'use client';

import { useSyncExternalStore } from 'react';
import { THEME_STORAGE_KEY } from './theme-script';

// Single source of truth for light/dark mode, shared by every page.
// The current theme lives on <html data-theme="..."> (set before first paint by
// THEME_INIT_SCRIPT from ./theme-script in the root layout) and is persisted in localStorage, so it
// survives client-side navigation, browser back/forward, reloads, and new tabs.

const listeners = new Set<() => void>();

function getSnapshot(): boolean {
  return document.documentElement.dataset.theme === 'dark';
}

// The server has no access to the visitor's preference; render light there and
// let React switch to the real value right after hydration (no mismatch error).
function getServerSnapshot(): boolean {
  return false;
}

function applyTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  listeners.forEach(l => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep other open tabs in sync when the theme changes in one of them.
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY && (e.newValue === 'dark' || e.newValue === 'light')) {
      applyTheme(e.newValue === 'dark');
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function setDarkMode(dark: boolean) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light');
  } catch {
    // Storage can be unavailable (private mode, blocked cookies) — still switch for this session.
  }
  applyTheme(dark);
}

export function useTheme() {
  const isDarkMode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    isDarkMode,
    toggleDarkMode: () => setDarkMode(!getSnapshot()),
  };
}
