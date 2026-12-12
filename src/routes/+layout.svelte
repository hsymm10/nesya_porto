<script lang="ts">
	import 'lenis/dist/lenis.css';
	import './layout.css';
	import Lenis from 'lenis';
	import { setLenisInstance } from '#lib/lenis.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const personSchema = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Nesya Ainurrosi',
		alternateName: ['nesya.dev', 'nesyaaini'],
		url: 'https://nesya.dev/',
		jobTitle: 'Aspiring Software Developer',
		sameAs: [
			'https://github.com/nesyaaini',
			'https://instagram.com/nesya.dev',
			'https://linkedin.com/in/nesyaaini'
		]
	});

	$effect(() => {
		const lenis = new Lenis({
			autoRaf: true,
			lerp: 0.1,
			smoothWheel: true,
			anchors: {
				offset: -64
			},
			respectReducedMotion: true
		});

		setLenisInstance(lenis);
		if (typeof window !== 'undefined') (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

		// Keyboard navigation support for smooth Lenis scrolling
		const onKeyDown = (e: KeyboardEvent) => {
			const target = e.target as HTMLElement | null;
			if (
				target &&
				(target.tagName === 'INPUT' ||
					target.tagName === 'TEXTAREA' ||
					target.tagName === 'SELECT' ||
					target.isContentEditable)
			) {
				return;
			}

			if (e.key === 'ArrowDown') {
				e.preventDefault();
				lenis.scrollTo(lenis.scroll + 80, { duration: 0.2 });
			} else if (e.key === 'ArrowUp') {
				e.preventDefault();
				lenis.scrollTo(lenis.scroll - 80, { duration: 0.2 });
			} else if (e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
				e.preventDefault();
				lenis.scrollTo(lenis.scroll + window.innerHeight * 0.8, { duration: 0.4 });
			} else if (e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
				e.preventDefault();
				lenis.scrollTo(lenis.scroll - window.innerHeight * 0.8, { duration: 0.4 });
			} else if (e.key === 'Home') {
				e.preventDefault();
				lenis.scrollTo(0, { duration: 0.6 });
			} else if (e.key === 'End') {
				e.preventDefault();
				lenis.scrollTo(document.documentElement.scrollHeight, { duration: 0.6 });
			}
		};

		window.addEventListener('keydown', onKeyDown);

		return () => {
			window.removeEventListener('keydown', onKeyDown);
			setLenisInstance(null);
			lenis.destroy();
		};
	});
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/images/id_card_preview.png" />
	<link rel="shortcut icon" href="/favicon.ico" />

	<!-- Primary Meta Tags -->
	<title>NESYA.DEV — Aspiring Software Developer (Pop Art Creative Factory)</title>
	<meta name="title" content="NESYA.DEV — Aspiring Software Developer (Pop Art Creative Factory)" />
	<meta
		name="description"
		content="Portofolio resmi Nesya Ainurrosi (NESYA.DEV). Siswi SMK Jurusan Rekayasa Perangkat Lunak (RPL) — Web Development, UI/UX Design, dan Creative Factory Portfolio."
	/>
	<meta
		name="keywords"
		content="Nesya Ainurrosi, NESYA.DEV, Aspiring Software Developer, Web Developer, UI/UX Designer, RPL, SvelteKit, Pop Art Creative Factory"
	/>
	<meta name="author" content="Nesya Ainurrosi" />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href="https://nesya.dev/" />

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://nesya.dev/" />
	<meta property="og:site_name" content="NESYA.DEV — Pop Art Creative Factory" />
	<meta property="og:title" content="NESYA.DEV — Aspiring Software Developer" />
	<meta
		property="og:description"
		content="Portofolio resmi Nesya Ainurrosi. Siswi SMK RPL yang berfokus pada Web Development, UI/UX Design, dan Creative Technology."
	/>
	<meta property="og:image" content="/images/og-nesya.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="NESYA.DEV — Nesya Ainurrosi Pop Art Creative Factory Portfolio" />

	<!-- Twitter / X -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:url" content="https://nesya.dev/" />
	<meta name="twitter:title" content="NESYA.DEV — Aspiring Software Developer" />
	<meta
		name="twitter:description"
		content="Portofolio resmi Nesya Ainurrosi. Web Development, Quality Assurance, & UI/UX Design Pop Art Creative Factory."
	/>
	<meta name="twitter:image" content="/images/og-nesya.png" />

	<!-- Structured Data (JSON-LD) -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${personSchema}</scr` + `ipt>`}
</svelte:head>

{@render children()}
