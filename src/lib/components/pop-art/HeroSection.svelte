<script lang="ts">
	import ConveyorBelt from '#lib/components/pop-art/skills/ConveyorBelt.svelte';
	import LanyardCard from '#lib/components/pop-art/hero/LanyardCard.svelte';
	import { developerConfig } from '#lib/config/developer.js';
	import { locale } from '#lib/i18n/locale.js';
	import { translations } from '#lib/i18n/translations.js';

	let t = $derived(translations[$locale]);
</script>

<section
	id="home"
	class="relative bg-[#1D5FE8] text-white pt-8 pb-0 border-b-[3.5px] border-[#111111] overflow-x-clip select-none"
>
	<!-- ==================== 1. BACKGROUND HALFTONE DOTS & WATERMARK ==================== -->
	<!-- Halftone Dots: Top-Left Dense Pattern -->
	<div
		class="absolute top-0 left-0 w-80 h-80 pointer-events-none opacity-25"
		style="background-image: radial-gradient(white 2.5px, transparent 2.5px); background-size: 14px 14px;"
	></div>

	<!-- Halftone Dots: Bottom-Right Dense Pattern -->
	<div
		class="absolute bottom-12 right-0 w-96 h-96 pointer-events-none opacity-20"
		style="background-image: radial-gradient(white 2.5px, transparent 2.5px); background-size: 16px 16px;"
	></div>

	<!-- Giant "FACTORY" Watermark in Background -->
	<div
		class="absolute bottom-14 left-6 text-white/10 font-display font-black text-7xl sm:text-8xl md:text-9xl select-none pointer-events-none tracking-wider z-0"
	>
		PORTFOLIO
	</div>

	<!-- ==================== 2. CORNER CLOUDS & BACKGROUND SVG DECORATIONS ==================== -->
	<!-- Top-Left Pink Corner Blob -->
	<div class="absolute top-0 left-0 pointer-events-none z-0 hidden sm:block" aria-hidden="true">
		<svg class="w-28 h-20 sm:w-36 sm:h-24" viewBox="0 0 140 90" fill="none">
			<path d="M 0 0 L 125 0 C 110 28, 75 40, 48 62 C 26 80, 10 82, 0 84 Z" fill="#F472B6" stroke="#111111" stroke-width="3" />
		</svg>
	</div>

	<!-- Top Left Pink Burst Star -->
	<div class="absolute top-10 left-12 hidden md:block pointer-events-none z-10">
		<svg class="w-16 h-16 text-[#F472B6] drop-shadow-[3px_3px_0px_#111111]" viewBox="0 0 100 100" fill="currentColor">
			<path
				d="M 50 2 L 62 34 L 98 25 L 75 50 L 98 75 L 62 66 L 50 98 L 38 66 L 2 75 L 25 50 L 2 25 L 38 34 Z"
				stroke="#111111"
				stroke-width="4"
				stroke-linejoin="round"
			/>
		</svg>
	</div>

	<!-- Top Right Fluffy Cartoon Cloud -->
	<div class="absolute top-6 right-6 hidden lg:flex items-center pointer-events-none opacity-95 z-10">
		<div class="w-16 h-8 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -mr-4"></div>
		<div class="w-24 h-12 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -mb-2"></div>
		<div class="w-16 h-8 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -ml-4"></div>
	</div>

	<!-- Top Right Yellow Sparkle Star -->
	<div class="absolute top-28 right-16 hidden md:block pointer-events-none z-10">
		<svg class="w-10 h-10 text-[#FFD91A] drop-shadow-[2px_2px_0px_#111111]" viewBox="0 0 100 100" fill="currentColor">
			<path
				d="M 50 5 Q 50 50 5 50 Q 50 50 50 95 Q 50 50 95 50 Q 50 50 50 5 Z"
				stroke="#111111"
				stroke-width="5"
				stroke-linejoin="round"
			/>
		</svg>
	</div>

	<!-- Right Side Floating 3 Icon Badges (</>, UI/UX Palette, QA Bug) connected by dashed line -->
	<div class="absolute top-52 right-5 xl:right-8 hidden xl:flex flex-col items-center gap-3.5 pointer-events-none z-20" aria-hidden="true">
		<!-- Dashed connecting curve behind badges -->
		<svg class="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 60 180" fill="none">
			<path
				d="M 30 16 C 52 55, 8 115, 32 162"
				stroke="rgba(255,255,255,0.65)"
				stroke-width="2.5"
				stroke-dasharray="5 5"
				stroke-linecap="round"
			/>
		</svg>

		<!-- Badge 1: </> Web Dev (Cream) -->
		<div class="relative size-11 rounded-xl bg-[#FFF6E0] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center -rotate-6">
			<span class="font-mono font-black text-xs text-[#111111]">&lt;/&gt;</span>
		</div>

		<!-- Badge 2: UI/UX Palette (Pink) -->
		<div class="relative size-11 rounded-xl bg-[#F472B6] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center rotate-6 -ml-3">
			<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#111111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M12 2a10 10 0 0 0 0 20 2 2 0 0 0 2-2v-1a2 2 0 0 1 2-2h1a4 4 0 0 0 4-4 10 10 0 0 0-9-11z" fill="#FFF6E0" />
				<circle cx="8.5" cy="10.5" r="1" fill="#111111" />
				<circle cx="12.5" cy="7.5" r="1" fill="#111111" />
				<circle cx="16.5" cy="10.5" r="1" fill="#111111" />
			</svg>
		</div>

		<!-- Badge 3: QA Bug (Yellow) -->
		<div class="relative size-11 rounded-xl bg-[#FFD91A] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center -rotate-3">
			<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#111111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M8 6a4 4 0 0 1 8 0v2H8V6z" fill="#F472B6" />
				<rect x="7" y="8" width="10" height="10" rx="5" fill="#FFF6E0" />
				<line x1="12" y1="8" x2="12" y2="18" />
				<line x1="4" y1="11" x2="7" y2="12" />
				<line x1="17" y1="12" x2="20" y2="11" />
				<line x1="4" y1="15" x2="7" y2="15" />
				<line x1="17" y1="15" x2="20" y2="15" />
			</svg>
		</div>
	</div>

	<!-- ==================== 3. BOTTOM-LEFT CARTOON </> LAPTOP (FROM MOCKUP) ==================== -->
	<div class="absolute bottom-12 left-3 sm:left-6 pointer-events-none z-20 hidden md:block -rotate-6" aria-hidden="true">
		<svg class="w-28 lg:w-36 h-auto overflow-visible drop-shadow-[4px_4px_0px_#111111]" viewBox="0 0 140 120" fill="none">
			<!-- Yellow 3-line Comic Burst above Laptop -->
			<line x1="42" y1="16" x2="36" y2="4" stroke="#FFD91A" stroke-width="4" stroke-linecap="round" />
			<line x1="56" y1="12" x2="56" y2="0" stroke="#FFD91A" stroke-width="4" stroke-linecap="round" />
			<line x1="70" y1="16" x2="78" y2="6" stroke="#FFD91A" stroke-width="4" stroke-linecap="round" />

			<!-- Laptop Screen Outer Frame -->
			<rect x="22" y="20" width="84" height="58" rx="6" fill="#FFF6E0" stroke="#111111" stroke-width="3.5" />
			<!-- Dark Blue Screen -->
			<rect x="28" y="26" width="72" height="46" rx="3" fill="#0B1F7A" stroke="#111111" stroke-width="2.5" />
			<!-- </> Symbol -->
			<path
				d="M 52 44 L 44 50 L 52 56 M 76 44 L 84 50 L 76 56 M 67 41 L 61 59"
				stroke="#FFF6E0"
				stroke-width="3.5"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>

			<!-- Laptop Keyboard Base (Tilted Perspective) -->
			<polygon points="22,78 106,78 128,104 12,104" fill="#FFF6E0" stroke="#111111" stroke-width="3.5" stroke-linejoin="round" />
			<!-- Pink Keyboard Keys Area -->
			<polygon points="30,83 98,83 110,94 26,94" fill="#F472B6" stroke="#111111" stroke-width="2" stroke-linejoin="round" />
			<!-- Trackpad -->
			<rect x="54" y="96" width="22" height="6" rx="1.5" fill="#CBD5E1" stroke="#111111" stroke-width="2" />
		</svg>
	</div>

	<!-- Bottom-Right Fluffy Cartoon Cloud with Pink & Yellow Wave Accent (from Mockup) -->
	<div class="absolute bottom-11 right-0 pointer-events-none z-10 hidden sm:block" aria-hidden="true">
		<svg class="w-44 h-24 sm:w-56 sm:h-28" viewBox="0 0 220 110" fill="none">
			<!-- Yellow Wave Layer -->
			<path d="M 30 110 C 55 82, 95 72, 130 82 L 220 82 L 220 110 Z" fill="#FFD91A" stroke="#111111" stroke-width="3" />
			<!-- Pink Wave Layer -->
			<path d="M 65 110 C 90 66, 135 55, 175 68 L 220 68 L 220 110 Z" fill="#F472B6" stroke="#111111" stroke-width="3" />
			<!-- Cream Cloud Foreground -->
			<path
				d="M 220 110 L 95 110 C 95 85, 118 72, 135 80 C 142 54, 174 44, 194 60 C 206 54, 218 64, 220 80 Z"
				fill="#FFF6E0"
				stroke="#111111"
				stroke-width="3.5"
			/>
		</svg>
	</div>

	<!-- ==================== 4. MAIN HERO CONTENT CONTAINER (2 COLUMNS) ==================== -->
	<div class="max-w-[1080px] xl:max-w-[1140px] mx-auto px-4 sm:px-6 pt-6 pb-12 relative z-20">
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
			<!-- ==================== LEFT COLUMN: HERO SIGNBOARD CARD (CREAM) ==================== -->
			<div class="lg:col-span-7 flex flex-col gap-5">
				<!-- Cream Selection Frame Card with Yellow Offset Layer & 4 Corner Handles -->
				<div class="relative">
					<div class="absolute -bottom-2 -right-2 inset-0 bg-[#FFD91A] border-[3.5px] border-[#111111] rounded-2xl shadow-[5px_5px_0px_#111111]"></div>
					<div class="relative bg-[#FFF6E0] text-[#111111] border-[3.5px] border-[#111111] rounded-2xl p-6 sm:p-7 z-10">
					<!-- 4 Corner Yellow Selection Squares -->
					<div class="absolute -top-2.5 -left-2.5 size-5 bg-[#FFD91A] border-2 border-[#111111] rounded-xs shadow-[1px_1px_0px_#111111]"></div>
					<div class="absolute -top-2.5 -right-2.5 size-5 bg-[#FFD91A] border-2 border-[#111111] rounded-xs shadow-[1px_1px_0px_#111111]"></div>
					<div class="absolute -bottom-2.5 -left-2.5 size-5 bg-[#FFD91A] border-2 border-[#111111] rounded-xs shadow-[1px_1px_0px_#111111]"></div>
					<div class="absolute -bottom-2.5 -right-2.5 size-5 bg-[#FFD91A] border-2 border-[#111111] rounded-xs shadow-[1px_1px_0px_#111111]"></div>

					<!-- CV Top Badge -->
					<div class="inline-flex items-center gap-1.5 bg-[#FFD91A] text-[#111111] font-display font-black text-xs px-3.5 py-1 rounded-md border-2 border-[#111111] shadow-[2px_2px_0px_#111111] mb-3 select-none">
						<span>▲</span>
						<span>{t.hero.cvBadge}</span>
					</div>

					<!-- Big Name Display with Sticker Pop Style & Comic Burst -->
					<div class="relative">
						<!-- Yellow Comic Burst Lines near Name Title -->
						<div class="absolute -top-3 right-12 sm:right-20 flex gap-1 pointer-events-none">
							<div class="w-1 h-4 bg-[#FFD91A] border border-[#111111] rounded-full rotate-[20deg]"></div>
							<div class="w-1 h-5 bg-[#FFD91A] border border-[#111111] rounded-full rotate-[35deg]"></div>
							<div class="w-1 h-4 bg-[#FFD91A] border border-[#111111] rounded-full rotate-[50deg]"></div>
						</div>

						<!-- Sparkle Star near Name Title -->
						<div class="absolute top-8 -right-3 text-xl text-[#FFD91A] pointer-events-none drop-shadow-[1.5px_1.5px_0px_#111111]">
							✦
						</div>

						<!-- Big Slanted Sticker-Style Name -->
						<h1
							class="font-display font-black italic text-[32px] sm:text-5xl md:text-6xl tracking-tight leading-none text-white uppercase"
							style="
								-webkit-text-stroke: 2px #111111;
								text-shadow: 4px 4px 0px #FFD91A, 7px 7px 0px #111111, -2px -2px 0px #111111, 2px -2px 0px #111111, -2px 2px 0px #111111, 2px 2px 0px #111111;
							"
						>
							NESYA<br />AINURROSI
						</h1>
					</div>

					<!-- Role Pill (Bright Yellow #FFD91A) -->
					<div class="mt-4 inline-block">
						<span class="inline-flex items-center bg-[#FFD91A] text-[#111111] font-display font-black text-xs sm:text-sm px-4 py-1.5 rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] tracking-wider uppercase">
							{developerConfig.role}
						</span>
					</div>

					<!-- Description Paragraph (High contrast on cream background) -->
					<p class="mt-3.5 text-xs sm:text-sm text-gray-900 font-medium leading-relaxed max-w-lg">
						{t.hero.description}
					</p>

					<!-- Bottom Status & Location Bar in Navy Pills -->
					<div class="mt-5 pt-3.5 border-t-2 border-[#111111]/20 flex flex-wrap items-center gap-2.5 text-xs font-bold">
						<div class="bg-[#0B1F7A] text-white border-2 border-[#111111] px-3.5 py-1 rounded-full shadow-[2px_2px_0px_#111111] flex items-center gap-1.5">
							<span class="text-[#FFD91A] font-mono">&lt;/&gt;</span>
							<span>{t.hero.statusLabel}</span>
							<span class="text-[#FFD91A] font-black">{t.hero.statusValue}</span>
						</div>
						<div class="bg-[#0B1F7A] text-white border-2 border-[#111111] px-3.5 py-1 rounded-full shadow-[2px_2px_0px_#111111] flex items-center gap-1.5">
							<span>📍</span>
							<span>{t.hero.locationLabel}</span>
							<span class="text-[#3DE8A8] font-black">{developerConfig.location}</span>
						</div>
					</div>
				</div>
				</div>

				<!-- Quick CTAs below card -->
				<div class="flex flex-wrap items-center gap-3.5">
					<a
						href="#projects"
						class="inline-flex items-center justify-center gap-2 bg-[#FFD91A] text-[#111111] border-[3px] border-[#111111] rounded-full px-6 py-2.5 font-display font-black text-xs sm:text-sm tracking-wider uppercase shadow-[4px_4px_0px_#111111] hover:translate-x-1 hover:translate-y-1 hover:shadow-[1px_1px_0px_#111111] active:translate-x-1.5 active:translate-y-1.5 transition-all cursor-pointer"
					>
						<span>📁</span>
						<span>{t.hero.ctaProjects}</span>
						<span>→</span>
					</a>
					<a
						href="#contact"
						class="inline-flex items-center justify-center gap-2 bg-[#F472B6] text-[#111111] border-[3px] border-[#111111] rounded-full px-6 py-2.5 font-display font-black text-xs sm:text-sm tracking-wider uppercase shadow-[4px_4px_0px_#111111] hover:translate-x-1 hover:translate-y-1 hover:shadow-[1px_1px_0px_#111111] active:translate-x-1.5 active:translate-y-1.5 transition-all cursor-pointer"
					>
						<span>✉</span>
						<span>{t.hero.ctaContact}</span>
						<span>→</span>
					</a>
				</div>
			</div>

			<!-- ==================== RIGHT COLUMN: TWO-SIDED LANYARD ID CARD ==================== -->
			<div class="lg:col-span-5 flex justify-center items-center w-full relative z-20">
				<!-- Burst lines near ID card -->
				<div class="absolute -top-4 -left-6 hidden sm:block pointer-events-none text-[#FFD91A]">
					<svg class="w-12 h-12" viewBox="0 0 50 50" fill="none">
						<line x1="10" y1="40" x2="25" y2="25" stroke="#FFD91A" stroke-width="4" stroke-linecap="round" />
						<line x1="20" y1="45" x2="35" y2="30" stroke="#FFD91A" stroke-width="4" stroke-linecap="round" />
					</svg>
				</div>

				<!-- Sparkle Star near card right -->
				<div class="absolute top-1/3 -right-4 hidden sm:block pointer-events-none text-2xl text-[#FFD91A] drop-shadow-[2px_2px_0px_#111111]">
					✦
				</div>

				<LanyardCard />
			</div>
		</div>
	</div>

	<!-- ==================== 5. BOTTOM CONVEYOR BELT ==================== -->
	<ConveyorBelt />
</section>

