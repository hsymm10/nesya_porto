<script lang="ts">
	import { onMount } from 'svelte';
	import { locale, setLocale } from '#lib/i18n/locale.js';
	import { translations } from '#lib/i18n/translations.js';
	import { getLenisInstance } from '#lib/lenis.js';

	let isAudioOn = $state(false);
	let mobileMenuOpen = $state(false);
	let activeSection = $state('home');

	let t = $derived(translations[$locale]);

	let navItems = $derived([
		{ label: t.nav.home, id: 'home', href: '#home' },
		{ label: t.nav.about, id: 'about', href: '#about' },
		{ label: t.nav.skills, id: 'skills', href: '#skills' },
		{ label: t.nav.experience, id: 'experience', href: '#experience' },
		{ label: t.nav.projects, id: 'projects', href: '#projects' },
		{ label: t.nav.achievements, id: 'achievements', href: '#achievements' },
		{ label: t.nav.contact, id: 'contact', href: '#contact' }
	]);

	function toggleAudio() {
		isAudioOn = !isAudioOn;
		// Play subtle UI chime if turned on (synthesized Web Audio api)
		if (isAudioOn && typeof window !== 'undefined' && 'AudioContext' in window) {
			try {
				const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
				const osc = ctx.createOscillator();
				const gain = ctx.createGain();
				osc.connect(gain);
				gain.connect(ctx.destination);
				osc.type = 'triangle';
				osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
				osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5
				gain.gain.setValueAtTime(0.12, ctx.currentTime);
				gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
				osc.start();
				osc.stop(ctx.currentTime + 0.3);
			} catch (_) {}
		}
	}

	function closeMobileMenu() {
		mobileMenuOpen = false;
	}

	function scrollToSection(e: MouseEvent, href: string) {
		e.preventDefault();
		const targetId = href.replace('#', '');
		const targetEl = document.getElementById(targetId);
		if (targetEl) {
			const lenis = getLenisInstance();
			if (lenis) {
				lenis.scrollTo(targetEl, { offset: -64 });
			} else {
				targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}
			activeSection = targetId;
			closeMobileMenu();
		}
	}

	onMount(() => {
		const sectionIds = navItems.map((item) => item.id);
		const observerOptions = {
			root: null,
			rootMargin: '-30% 0px -50% 0px',
			threshold: 0
		};

		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					activeSection = entry.target.id;
				}
			}
		}, observerOptions);

		for (const id of sectionIds) {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		}

		return () => {
			observer.disconnect();
		};
	});
</script>

<header class="sticky top-0 z-50 bg-[#FFD91A] border-b-[3.5px] border-[#111111] px-4 md:px-8 py-2.5 select-none shadow-[0_4px_0px_rgba(0,0,0,0.1)]">
	<div class="max-w-6xl mx-auto flex items-center justify-between">
		<!-- Left: Cream Pill Brand Logo containing 3 Dots + NESYA.DEV -->
		<a
			href="#home"
			onclick={(e) => scrollToSection(e, '#home')}
			class="flex items-center gap-2.5 bg-[#FFF6E0] px-3.5 py-1.5 rounded-full border-[2.5px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:scale-105 active:translate-x-0.5 active:translate-y-0.5 transition-transform group"
			aria-label="NESYA.DEV Home"
		>
			<!-- 3 Traffic Light Dots -->
			<div class="flex items-center gap-1.5 shrink-0">
				<span class="size-2.5 rounded-full border border-[#111111] bg-[#FF5F56] inline-block"></span>
				<span class="size-2.5 rounded-full border border-[#111111] bg-[#FFBD2E] inline-block"></span>
				<span class="size-2.5 rounded-full border border-[#111111] bg-[#27C93F] inline-block"></span>
			</div>

			<!-- Brand Name -->
			<span class="font-display font-black text-base sm:text-lg tracking-wider text-[#111111] leading-none">
				NESYA.DEV
			</span>
		</a>

		<!-- Center: Desktop Navigation Links with Pink Active Pill -->
		<nav class="hidden lg:flex items-center gap-0.5 xl:gap-1.5 text-[11px] xl:text-xs font-black tracking-wide xl:tracking-wider text-[#111111]">
			{#each navItems as item}
				{@const isActive = activeSection === item.id}
				<a
					href={item.href}
					onclick={(e) => scrollToSection(e, item.href)}
					class="px-2 xl:px-3 py-1.5 rounded-full transition-all duration-150 whitespace-nowrap {isActive
						? 'bg-[#F472B6] text-white border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111]'
						: 'text-[#111111] hover:bg-[#FFF6E0] border border-transparent hover:border-[#111111] hover:shadow-[1.5px_1.5px_0px_#111111] active:translate-y-0.5'}"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<!-- Right Action Controls -->
		<div class="flex items-center gap-2 sm:gap-2.5">
			<!-- Language Switcher Pill: ID | EN -->
			<div
				class="bg-[#FFF6E0] border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] rounded-full p-0.5 flex items-center gap-0.5"
				role="group"
				aria-label="Language switcher"
			>
				<button
					type="button"
					onclick={() => setLocale('id')}
					aria-pressed={$locale === 'id'}
					class="px-2 py-1 rounded-full text-[11px] font-black leading-none transition-all cursor-pointer {$locale === 'id'
						? 'bg-[#1D5FE8] text-white'
						: 'text-[#111111]/70 hover:text-[#111111]'}"
				>
					ID
				</button>
				<button
					type="button"
					onclick={() => setLocale('en')}
					aria-pressed={$locale === 'en'}
					class="px-2 py-1 rounded-full text-[11px] font-black leading-none transition-all cursor-pointer {$locale === 'en'
						? 'bg-[#1D5FE8] text-white'
						: 'text-[#111111]/70 hover:text-[#111111]'}"
				>
					EN
				</button>
			</div>

			<!-- Vertical Divider Line (Desktop) -->
			<div class="hidden sm:block w-[2.5px] h-6 bg-[#111111] rounded-full opacity-60"></div>

			<!-- Bell / Audio Toggle Round Cream Button -->
			<button
				onclick={toggleAudio}
				class="size-9.5 rounded-full bg-[#FFF6E0] border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center text-sm font-bold hover:scale-105 active:scale-95 active:shadow-[1px_1px_0px_#111111] transition-all cursor-pointer"
				title="Factory Audio / Notifications {isAudioOn ? 'On' : 'Off'}"
				aria-label="Toggle Factory Audio"
			>
				<span>{isAudioOn ? '🔔' : '🔕'}</span>
			</button>

			<!-- Quick Contact Pill: LET'S TALK -->
			<a
				href="#contact"
				onclick={(e) => scrollToSection(e, '#contact')}
				class="hidden sm:inline-flex items-center gap-1.5 bg-[#F472B6] text-[#111111] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] px-3 xl:px-4 py-1.5 rounded-full text-[11px] xl:text-xs font-black whitespace-nowrap hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111] transition-all cursor-pointer"
				title={t.nav.contactTitle}
			>
				<span>✉</span>
				<span class="tracking-wide">{t.nav.letsTalk}</span>
			</a>

			<!-- Mobile Hamburger Toggle -->
			<button
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				class="lg:hidden size-9.5 rounded-xl bg-[#FFF6E0] border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] flex flex-col items-center justify-center gap-1 cursor-pointer active:translate-x-0.5 active:translate-y-0.5 transition-transform"
				aria-label="Toggle Navigation Menu"
			>
				<span class="w-4 h-0.5 bg-[#111111] rounded-full transition-all {mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}"></span>
				<span class="w-4 h-0.5 bg-[#111111] rounded-full transition-all {mobileMenuOpen ? 'opacity-0' : ''}"></span>
				<span class="w-4 h-0.5 bg-[#111111] rounded-full transition-all {mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}"></span>
			</button>
		</div>
	</div>

	<!-- Mobile Menu Dropdown Drawer -->
	{#if mobileMenuOpen}
		<div class="lg:hidden mt-3 pt-3 border-t-2 border-[#111111] bg-[#FFF6E0] rounded-2xl border-[3px] border-[#111111] p-4 shadow-[4px_4px_0px_#111111] animate-in slide-in-from-top-2 duration-150">
			<div class="flex flex-col gap-2">
				{#each navItems as item}
					{@const isActive = activeSection === item.id}
					<a
						href={item.href}
						onclick={(e) => scrollToSection(e, item.href)}
						class="text-xs font-black tracking-wider px-3.5 py-2.5 rounded-xl border-2 border-[#111111] transition-all flex items-center justify-between {isActive
							? 'bg-[#F472B6] text-white shadow-[2px_2px_0px_#111111]'
							: 'bg-[#FFD91A] text-[#111111] shadow-[2px_2px_0px_#111111] active:translate-y-0.5'}"
					>
						<span>{item.label}</span>
						{#if isActive}
							<span>●</span>
						{/if}
					</a>
				{/each}
				<a
					href="#contact"
					onclick={(e) => scrollToSection(e, '#contact')}
					class="mt-2 text-xs font-black tracking-wider px-3.5 py-2.5 rounded-xl bg-[#F472B6] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] text-center"
				>
					✉ {t.nav.letsTalk}
				</a>
			</div>
		</div>
	{/if}
</header>
