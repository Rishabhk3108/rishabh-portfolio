// Shared by the server layout and the client theme store, so it must not live in
// a 'use client' module (the server would receive a client reference, not the string).

export const THEME_STORAGE_KEY = 'theme';

// Runs inline in <head> before the page paints: picks the saved theme, falling
// back to the OS preference, and stamps it on <html data-theme>.
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`;
