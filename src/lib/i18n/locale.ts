import { writable } from 'svelte/store';

export type Locale = 'id' | 'en';

const STORAGE_KEY = 'nesya_portfolio_locale';

export const locale = writable<Locale>('id');

export function initLocale() {
	if (typeof window === 'undefined') return;
	try {
		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved === 'id' || saved === 'en') {
			locale.set(saved);
			document.documentElement.lang = saved;
		} else {
			document.documentElement.lang = 'id';
		}
	} catch (_) {}
}

export function setLocale(lang: Locale) {
	locale.set(lang);
	if (typeof window !== 'undefined') {
		try {
			window.localStorage.setItem(STORAGE_KEY, lang);
			document.documentElement.lang = lang;
		} catch (_) {}
	}
}

