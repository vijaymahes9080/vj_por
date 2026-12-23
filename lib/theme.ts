export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'portfolio-theme-mode';

/**
 * Synchronous inline script executed before paint to prevent light/dark flash (FOUC).
 * Defaults to light theme unless the user explicitly persisted dark or prefers dark with no saved choice.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=window.localStorage.getItem(k);var d=s==='dark';var r=document.documentElement;if(d){r.classList.add('dark');r.style.colorScheme='dark';}else{r.classList.remove('dark');r.style.colorScheme='light';}}catch(e){document.documentElement.classList.remove('dark');}})();`;
