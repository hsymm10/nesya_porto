<script lang="ts">
	import HazardStripe from '#lib/components/pop-art/common/HazardStripe.svelte';
	import GooglyEyes from '#lib/components/pop-art/skills/GooglyEyes.svelte';
	import { locale } from '#lib/i18n/locale.js';
	import { translations } from '#lib/i18n/translations.js';

	let t = $derived(translations[$locale]);

	let copiedEmail = $state(false);

	function copyEmail() {
		navigator.clipboard.writeText('nesyaainiurrosi@gmail.com');
		copiedEmail = true;
		setTimeout(() => (copiedEmail = false), 2500);
	}
</script>

<section
	id="contact"
	class="relative bg-[#1D5FE8] text-white overflow-x-clip select-none"
>
	<!-- Top Single Caution Hazard Stripe -->
	<HazardStripe />

	<!-- Background Halftone Dot Pattern (Top Left & Top Right with radial fade) -->
	<div
		class="absolute top-4 left-0 w-80 h-80 pointer-events-none opacity-15 z-0"
		aria-hidden="true"
		style="background-image: radial-gradient(white 2px, transparent 2px); background-size: 14px 14px; mask-image: radial-gradient(circle at 0% 0%, black 42%, transparent 78%); -webkit-mask-image: radial-gradient(circle at 0% 0%, black 42%, transparent 78%);"
	></div>
	<div
		class="absolute top-4 right-0 w-80 h-80 pointer-events-none opacity-15 z-0"
		aria-hidden="true"
		style="background-image: radial-gradient(white 2px, transparent 2px); background-size: 14px 14px; mask-image: radial-gradient(circle at 100% 0%, black 42%, transparent 78%); -webkit-mask-image: radial-gradient(circle at 100% 0%, black 42%, transparent 78%);"
	></div>

	<!-- Top Left Cartoon White Cloud -->
	<div class="absolute top-8 left-4 sm:left-8 hidden lg:block pointer-events-none z-0" aria-hidden="true">
		<svg class="w-36 h-14 overflow-visible" viewBox="0 0 180 70" fill="none">
			<path
				d="M25 54 H155 C167 54 174 46 174 37 C174 28 166 22 155 22 C151 22 147 23 144 25 C138 12 120 5 98 5 C73 5 55 15 50 28 C46 26 41 25 36 25 C22 25 12 32 12 41 C12 48 18 54 25 54 Z"
				fill="#FFFFFF"
				stroke="#111111"
				stroke-width="3"
				stroke-linejoin="round"
			/>
		</svg>
	</div>

	<!-- Top Right Cartoon White Cloud -->
	<div class="absolute top-8 right-4 sm:right-8 hidden lg:block pointer-events-none z-0" aria-hidden="true">
		<svg class="w-36 h-14 overflow-visible" viewBox="0 0 180 70" fill="none">
			<path
				d="M25 54 H155 C167 54 174 46 174 37 C174 28 166 22 155 22 C151 22 147 23 144 25 C138 12 120 5 98 5 C73 5 55 15 50 28 C46 26 41 25 36 25 C22 25 12 32 12 41 C12 48 18 54 25 54 Z"
				fill="#FFFFFF"
				stroke="#111111"
				stroke-width="3"
				stroke-linejoin="round"
			/>
		</svg>
	</div>

	<!-- Left Margin Stickers from bagian6.webp (Heart Bubble, </> Bubble, Sparkle) -->
	<div class="absolute top-24 left-6 xl:left-12 hidden lg:block pointer-events-none z-10 w-20 xl:w-24" aria-hidden="true">
		<img src="/images/contact/v2/heart_bubble.png" alt="" class="w-full h-auto object-contain" draggable="false" />
	</div>
	<div class="absolute top-32 left-44 xl:left-56 hidden xl:block pointer-events-none z-10 w-20 xl:w-24" aria-hidden="true">
		<img src="/images/contact/v2/code_bubble.png" alt="" class="w-full h-auto object-contain" draggable="false" />
	</div>
	<div class="absolute top-52 left-4 xl:left-10 hidden xl:block pointer-events-none z-10 w-10 xl:w-12" aria-hidden="true">
		<img src="/images/contact/v2/sparkle_left.png" alt="" class="w-full h-auto object-contain" draggable="false" />
	</div>

	<!-- Right Margin Stickers from bagian6.webp (Curved Arrow, Megaphone, Sparkle, Bottom Cloud) -->
	<div class="absolute top-28 right-36 xl:right-48 hidden xl:block pointer-events-none z-10 w-20 xl:w-22" aria-hidden="true">
		<img src="/images/contact/v2/curved_arrow.png" alt="" class="w-full h-auto object-contain" draggable="false" />
	</div>
	<div class="absolute top-28 right-4 xl:right-8 hidden lg:block pointer-events-none z-10 w-22 xl:w-26" aria-hidden="true">
		<img src="/images/contact/v2/megaphone.png" alt="" class="w-full h-auto object-contain" draggable="false" />
	</div>
	<div class="absolute top-64 right-6 xl:right-12 hidden xl:block pointer-events-none z-10 w-10 xl:w-12" aria-hidden="true">
		<img src="/images/contact/v2/sparkle_right.png" alt="" class="w-full h-auto object-contain" draggable="false" />
	</div>
	<div class="absolute bottom-[14px] right-0 hidden sm:block pointer-events-none z-20 w-28 xl:w-36" aria-hidden="true">
		<img src="/images/contact/v2/cloud_right.png" alt="" class="w-full h-auto object-contain object-right-bottom" draggable="false" />
	</div>

	<!-- Section Container -->
	<div class="max-w-[1140px] mx-auto px-4 sm:px-6 pt-7 pb-10 relative z-20">
		<!-- Centered Section Header (Matching mockup) -->
		<div class="flex flex-col items-center relative mb-8">
			<div class="z-30 scale-115">
				<GooglyEyes />
			</div>

			<div class="relative flex items-center justify-center mt-0 sm:-mt-1.5">
				<!-- Left Yellow Comic Action Burst Rays -->
				<div class="absolute -left-10 sm:-left-16 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-9 h-9 sm:w-13 sm:h-13 overflow-visible" viewBox="0 0 48 48">
						<line x1="40" y1="18" x2="8" y2="7" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="40" y1="18" x2="8" y2="7" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="42" y1="24" x2="6" y2="24" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="42" y1="24" x2="6" y2="24" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="40" y1="30" x2="8" y2="41" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="40" y1="30" x2="8" y2="41" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
					</svg>
				</div>

				<!-- Pink Pill Header -->
				<div class="relative bg-[#F472B6] px-7 sm:px-14 py-2.5 sm:py-3.5 rounded-full border-[3.5px] border-[#111111] shadow-[5px_5px_0px_#111111] z-20">
					<h2
						class="font-display font-black italic text-2xl sm:text-[42px] tracking-wider uppercase m-0 leading-none flex items-center justify-center gap-x-2.5"
						style="-webkit-text-stroke: 4.5px #111111; paint-order: stroke fill; text-shadow: 3px 3px 0px #111111;"
					>
						<span class="text-white">{t.contact.titleLeft}</span>
						<span class="text-[#FFD91A]">{t.contact.titleRight}</span>
					</h2>
				</div>

				<!-- Right Yellow Comic Action Burst Rays -->
				<div class="absolute -right-10 sm:-right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-9 h-9 sm:w-13 sm:h-13 overflow-visible" viewBox="0 0 48 48">
						<line x1="8" y1="18" x2="40" y2="7" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="8" y1="18" x2="40" y2="7" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="6" y1="24" x2="42" y2="24" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="6" y1="24" x2="42" y2="24" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="8" y1="30" x2="40" y2="41" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="8" y1="30" x2="40" y2="41" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
					</svg>
				</div>
			</div>

			<!-- Cream Subtitle Pill -->
			<div class="relative -mt-2 z-30 max-w-lg w-full flex justify-center">
				<div class="bg-[#FFF6E0] text-[#111111] px-5 sm:px-7 py-1.5 rounded-3xl border-[2.5px] border-[#111111] shadow-[3.5px_3.5px_0px_#111111] text-xs sm:text-[13px] font-bold tracking-tight text-center leading-snug">
					{t.contact.subtitle}
				</div>
			</div>
		</div>

		<!-- Main 2-Column Content -->
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
			<!-- LEFT: Desk Computer Mascot from bagian6.webp -->
			<div class="lg:col-span-5 flex justify-center lg:justify-start items-end lg:-translate-x-8 xl:-translate-x-20">
				<img
					src="/images/contact/v2/desk_computer.png"
					alt="Ilustrasi meja kerja komputer kreatif Nesya"
					class="w-full max-w-[380px] lg:max-w-[460px] h-auto object-contain"
					draggable="false"
				/>
			</div>

			<!-- RIGHT: 4 Contact Cards -->
			<div class="lg:col-span-7 flex flex-col gap-3">
				{#if copiedEmail}
					<div class="bg-[#3DE8A8] text-[#111111] text-xs font-black px-4 py-1.5 rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] w-fit animate-bounce">
						{t.contact.copiedMsg}
					</div>
				{/if}

				<!-- 1. Email Card (Click to copy) -->
				<button
					type="button"
					onclick={copyEmail}
					class="w-full bg-[#FFF6E0] text-[#111111] border-[3px] border-[#111111] rounded-2xl px-4 py-3 flex items-center justify-between shadow-[4px_4px_0px_#F472B6] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#F472B6] active:translate-y-0.5 active:shadow-[2px_2px_0px_#F472B6] transition-all text-left cursor-pointer group"
				>
					<div class="flex items-center gap-3.5 min-w-0">
						<div class="size-11 rounded-xl bg-[#FFD91A] border-[2.5px] border-[#111111] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#111111] group-hover:scale-105 transition-transform">
							<svg class="w-5 h-5 text-[#111111]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
								<rect width="20" height="16" x="2" y="4" rx="2" />
								<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
							</svg>
						</div>
						<div class="flex flex-col min-w-0">
							<span class="text-[10px] text-[#111111]/65 font-black uppercase tracking-wider">{t.contact.emailLabel}</span>
							<span class="text-sm sm:text-base font-black truncate">nesyaainiurrosi@gmail.com</span>
						</div>
					</div>
					<span class="bg-[#FFD91A] text-[#111111] border-[2.5px] border-[#111111] text-xs font-black px-3.5 py-1.5 rounded-full shadow-[2px_2px_0px_#111111] shrink-0 inline-flex items-center gap-1.5">
						<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
							<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
							<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
						</svg>
						<span>{t.contact.copyBtn}</span>
					</span>
				</button>

				<!-- 2. GitHub Link -->
				<a
					href="https://github.com/nesyaaini"
					target="_blank"
					rel="noopener noreferrer"
					class="w-full bg-[#FFF6E0] text-[#111111] border-[3px] border-[#111111] rounded-2xl px-4 py-3 flex items-center justify-between shadow-[4px_4px_0px_#F472B6] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#F472B6] active:translate-y-0.5 active:shadow-[2px_2px_0px_#F472B6] transition-all group"
				>
					<div class="flex items-center gap-3.5 min-w-0">
						<div class="size-11 rounded-xl bg-[#F472B6] border-[2.5px] border-[#111111] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#111111] group-hover:scale-105 transition-transform">
							<svg class="w-6 h-6 text-[#111111]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
							</svg>
						</div>
						<div class="flex flex-col min-w-0">
							<span class="text-[10px] text-[#111111]/65 font-black uppercase tracking-wider">GITHUB PROFILE</span>
							<span class="text-sm sm:text-base font-black truncate">github.com/nesyaaini</span>
						</div>
					</div>
					<span class="bg-[#1D5FE8] text-white border-[2.5px] border-[#111111] size-9 rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#111111] shrink-0 group-hover:scale-105 transition-transform">
						<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
							<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
							<polyline points="15 3 21 3 21 9" />
							<line x1="10" x2="21" y1="14" y2="3" />
						</svg>
					</span>
				</a>

				<!-- 3. LinkedIn Link -->
				<a
					href="https://linkedin.com/in/nesyaaini"
					target="_blank"
					rel="noopener noreferrer"
					class="w-full bg-[#FFF6E0] text-[#111111] border-[3px] border-[#111111] rounded-2xl px-4 py-3 flex items-center justify-between shadow-[4px_4px_0px_#F472B6] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#F472B6] active:translate-y-0.5 active:shadow-[2px_2px_0px_#F472B6] transition-all group"
				>
					<div class="flex items-center gap-3.5 min-w-0">
						<div class="size-11 rounded-xl bg-[#1D5FE8] border-[2.5px] border-[#111111] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#111111] group-hover:scale-105 transition-transform">
							<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
							</svg>
						</div>
						<div class="flex flex-col min-w-0">
							<span class="text-[10px] text-[#111111]/65 font-black uppercase tracking-wider">LINKEDIN PROFILE</span>
							<span class="text-sm sm:text-base font-black truncate">linkedin.com/in/nesyaaini</span>
						</div>
					</div>
					<span class="bg-[#1D5FE8] text-white border-[2.5px] border-[#111111] size-9 rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#111111] shrink-0 group-hover:scale-105 transition-transform">
						<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
							<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
							<polyline points="15 3 21 3 21 9" />
							<line x1="10" x2="21" y1="14" y2="3" />
						</svg>
					</span>
				</a>

				<!-- 4. Instagram Link -->
				<a
					href="https://instagram.com/nesya.dev"
					target="_blank"
					rel="noopener noreferrer"
					class="w-full bg-[#FFF6E0] text-[#111111] border-[3px] border-[#111111] rounded-2xl px-4 py-3 flex items-center justify-between shadow-[4px_4px_0px_#F472B6] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#F472B6] active:translate-y-0.5 active:shadow-[2px_2px_0px_#F472B6] transition-all group"
				>
					<div class="flex items-center gap-3.5 min-w-0">
						<div class="size-11 rounded-xl bg-gradient-to-tr from-[#FFD91A] via-[#F472B6] to-[#8B5CF6] border-[2.5px] border-[#111111] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#111111] group-hover:scale-105 transition-transform">
							<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
								<rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
								<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
								<line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
							</svg>
						</div>
						<div class="flex flex-col min-w-0">
							<span class="text-[10px] text-[#111111]/65 font-black uppercase tracking-wider">INSTAGRAM</span>
							<span class="text-sm sm:text-base font-black truncate">instagram.com/nesya.dev</span>
						</div>
					</div>
					<span class="bg-[#1D5FE8] text-white border-[2.5px] border-[#111111] size-9 rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#111111] shrink-0 group-hover:scale-105 transition-transform">
						<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
							<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
							<polyline points="15 3 21 3 21 9" />
							<line x1="10" x2="21" y1="14" y2="3" />
						</svg>
					</span>
				</a>
			</div>
		</div>
	</div>

	<!-- Bottom Caution Hazard Stripe (Matching mockup) -->
	<HazardStripe />
</section>
