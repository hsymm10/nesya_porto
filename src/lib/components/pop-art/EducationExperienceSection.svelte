<script lang="ts">
	import HazardStripe from '#lib/components/pop-art/common/HazardStripe.svelte';
	import WindowCard from '#lib/components/pop-art/common/WindowCard.svelte';
	import ConveyorBelt from '#lib/components/pop-art/skills/ConveyorBelt.svelte';
	import GooglyEyes from '#lib/components/pop-art/skills/GooglyEyes.svelte';
	import { locale } from '#lib/i18n/locale.js';
	import { translations } from '#lib/i18n/translations.js';

	let t = $derived(translations[$locale]);
</script>

<section
	id="experience"
	class="relative bg-[#3DE8A8] text-[#111111] border-b-[3.5px] border-[#111111] overflow-x-clip select-none"
>
	<!-- Top Single Caution Hazard Stripe -->
	<HazardStripe />

	<!-- Background Halftone Dots Pattern (Top Left & Top Right with smooth radial fade) -->
	<div
		class="absolute top-4 left-0 w-80 h-80 pointer-events-none opacity-20 z-0"
		aria-hidden="true"
		style="background-image: radial-gradient(#111111 2px, transparent 2px); background-size: 14px 14px; mask-image: radial-gradient(circle at 0% 0%, black 42%, transparent 78%); -webkit-mask-image: radial-gradient(circle at 0% 0%, black 42%, transparent 78%);"
	></div>
	<div
		class="absolute top-4 right-0 w-80 h-80 pointer-events-none opacity-20 z-0"
		aria-hidden="true"
		style="background-image: radial-gradient(#111111 2px, transparent 2px); background-size: 14px 14px; mask-image: radial-gradient(circle at 100% 0%, black 42%, transparent 78%); -webkit-mask-image: radial-gradient(circle at 100% 0%, black 42%, transparent 78%);"
	></div>

	<!-- Top Left Cartoon White Cloud (Clean SVG silhouette matching mockup) -->
	<div class="absolute top-8 left-4 sm:left-6 hidden lg:block pointer-events-none z-0" aria-hidden="true">
		<svg class="w-40 h-16 overflow-visible" viewBox="0 0 180 70" fill="none">
			<path
				d="M25 54 H155 C167 54 174 46 174 37 C174 28 166 22 155 22 C151 22 147 23 144 25 C138 12 120 5 98 5 C73 5 55 15 50 28 C46 26 41 25 36 25 C22 25 12 32 12 41 C12 48 18 54 25 54 Z"
				fill="#FFFFFF"
				stroke="#111111"
				stroke-width="3"
				stroke-linejoin="round"
			/>
		</svg>
	</div>

	<!-- Top Right Corner Cloud + Badge: WORK & STUDY -->
	<div class="absolute top-7 right-4 sm:right-7 z-30 hidden sm:flex items-center justify-end">
		<!-- Subtle White Cloud behind badge (Matching mockup) -->
		<svg class="w-40 h-14 absolute -left-8 -top-1 pointer-events-none -z-10" viewBox="0 0 160 60" fill="none" aria-hidden="true">
			<path
				d="M22 48 H138 C148 48 154 41 154 33 C154 25 147 20 137 20 C133 20 130 21 127 23 C121 11 105 5 85 5 C63 5 47 14 42 25 C38 23 34 22 29 22 C17 22 9 28 9 36 C9 43 15 48 22 48 Z"
				fill="#FFFFFF"
				stroke="#111111"
				stroke-width="3"
				stroke-linejoin="round"
			/>
		</svg>
		<div
			class="bg-[#FFD91A] border-[2.5px] border-[#111111] rounded-full px-5 py-1.5 shadow-[3.5px_3.5px_0px_#111111] flex items-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider hover:scale-105 transition-transform"
		>
			<svg class="w-4 h-4 text-[#111111]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<path d="M12 2L2 7l10 5 10-5-10-5z" />
				<path d="M2 17l10 5 10-5" />
				<path d="M2 12l10 5 10-5" />
			</svg>
			<span>{t.eduExp.workStudy}</span>
		</div>
	</div>

	<!-- Outer Margin Pop-Art Stickers from bagian4.webp (Smiley Left & Pencil Right) -->
	<div class="absolute top-28 left-4 xl:left-7 hidden xl:block pointer-events-none z-10 w-15 xl:w-18" aria-hidden="true">
		<img src="/images/edu/v2/smiley.png" alt="" class="w-full h-auto object-contain drop-shadow-[2px_2px_0px_rgba(17,17,17,0.15)]" draggable="false" />
	</div>
	<div class="absolute top-28 right-5 xl:right-8 hidden xl:block pointer-events-none z-10 w-14 xl:w-16" aria-hidden="true">
		<img src="/images/edu/v2/pencil.png" alt="" class="w-full h-auto object-contain drop-shadow-[2px_2px_0px_rgba(17,17,17,0.15)]" draggable="false" />
	</div>

	<!-- Small Yellow 4-Point Sparkles (Mid-Left & Mid-Right) -->
	<div class="absolute top-72 left-6 xl:left-9 hidden xl:block pointer-events-none z-10" aria-hidden="true">
		<svg class="w-9 h-9" viewBox="0 0 32 32">
			<path d="M16 2 L19.5 12.5 L30 16 L19.5 19.5 L16 30 L12.5 19.5 L2 16 L12.5 12.5 Z" fill="#FFD91A" stroke="#111111" stroke-width="2.5" stroke-linejoin="round" />
		</svg>
	</div>
	<div class="absolute top-72 right-6 xl:right-9 hidden xl:block pointer-events-none z-10" aria-hidden="true">
		<svg class="w-9 h-9" viewBox="0 0 32 32">
			<path d="M16 2 L19.5 12.5 L30 16 L19.5 19.5 L16 30 L12.5 19.5 L2 16 L12.5 12.5 Z" fill="#FFD91A" stroke="#111111" stroke-width="2.5" stroke-linejoin="round" />
		</svg>
	</div>

	<!-- LEFT FACTORY DECORATION: Lamp + Book Stack + Cloud from bagian4.webp (Flush on conveyor) -->
	<div
		class="absolute left-0 bottom-[48px] hidden xl:block pointer-events-none z-30 w-[165px] min-[1360px]:w-[190px] 2xl:w-[215px]"
		aria-hidden="true"
	>
		<img src="/images/edu/v2/left_lamp_books.png" alt="" class="w-full h-auto object-contain object-left-bottom" draggable="false" />
	</div>

	<!-- RIGHT FACTORY DECORATION: </> Monitor + Yellow Gear + Cloud from bagian4.webp (Flush on conveyor) -->
	<div
		class="absolute right-0 bottom-[48px] hidden xl:block pointer-events-none z-30 w-[195px] min-[1360px]:w-[225px] 2xl:w-[255px]"
		aria-hidden="true"
	>
		<img src="/images/edu/v2/right_console_gear.png" alt="" class="w-full h-auto object-contain object-right-bottom" draggable="false" />
	</div>

	<!-- Section Container -->
	<div class="max-w-[1100px] xl:max-w-[1160px] mx-auto px-4 sm:px-6 pt-6 pb-14 relative z-20">
		<!-- Section Header (Pink Pill matching mockup) -->
		<div class="flex flex-col items-center relative">
			<div class="z-30 scale-115">
				<GooglyEyes />
			</div>

			<div class="relative flex items-center justify-center mt-0 sm:-mt-1.5 max-w-full">
				<!-- Left Yellow Comic Action Burst Rays -->
				<div class="hidden min-[420px]:block absolute -left-9 sm:-left-14 lg:-left-16 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-8 h-8 sm:w-12 sm:h-12 overflow-visible" viewBox="0 0 48 48">
						<line x1="40" y1="18" x2="8" y2="7" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="40" y1="18" x2="8" y2="7" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="42" y1="24" x2="6" y2="24" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="42" y1="24" x2="6" y2="24" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="40" y1="30" x2="8" y2="41" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="40" y1="30" x2="8" y2="41" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
					</svg>
				</div>

				<!-- Pink Pill Header -->
				<div class="relative bg-[#F472B6] px-5 sm:px-10 lg:px-16 py-2 sm:py-3.5 rounded-full border-[3.5px] border-[#111111] shadow-[5px_5px_0px_#111111] z-20">
					<h2
						class="font-display font-black italic text-base sm:text-2xl lg:text-[40px] tracking-wider uppercase m-0 leading-none flex flex-wrap items-center justify-center gap-x-2"
						style="-webkit-text-stroke: 4px #111111; paint-order: stroke fill; text-shadow: 3px 3px 0px #111111;"
					>
						<span class="text-white">{t.eduExp.titleLeft}</span>
						<span class="text-[#FFD91A]">{t.eduExp.titleRight}</span>
					</h2>
				</div>

				<!-- Right Yellow Comic Action Burst Rays -->
				<div class="hidden min-[420px]:block absolute -right-9 sm:-right-14 lg:-right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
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
			<div class="relative -mt-2 z-30">
				<div class="bg-[#FFF6E0] text-[#111111] px-6 py-1 rounded-full border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] text-xs sm:text-sm font-black tracking-tight flex items-center gap-1.5">
					<span>{t.eduExp.subtitle}</span>
					<span class="text-sm">🚀</span>
				</div>
			</div>
		</div>

		<!-- Content Grid -->
		<div class="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative">
			<!-- LEFT CARD: EDUCATION -->
			<div class="lg:col-span-5 flex flex-col">
				<WindowCard
					title="EDUCATION"
					titleBarBg="#F472B6"
					icon="🎓"
					class="h-full"
					bodyClass="justify-between"
				>
					<div class="flex flex-col gap-3.5">
						<!-- School Header -->
						<div class="flex items-start gap-3.5">
							<div
								class="size-15 rounded-xl bg-[#FFD91A] border-[2.5px] border-[#111111] flex items-center justify-center text-3xl shadow-[2.5px_2.5px_0px_#111111] shrink-0"
							>
								🏫
							</div>
							<div>
								<h3 class="font-display font-black text-lg sm:text-[22px] text-[#111111] leading-tight">
									SMK Negeri 71 Jakarta
								</h3>
								<p class="text-xs sm:text-sm font-bold text-gray-800 mt-0.5">
									{t.eduExp.major}
								</p>
							</div>
						</div>

						<!-- Year Badge -->
						<div
							class="inline-flex items-center gap-1.5 bg-[#FFD91A] border-2 border-[#111111] rounded-full px-3.5 py-0.5 text-xs font-black w-fit shadow-[2px_2px_0px_#111111]"
						>
							<span>📅</span>
							<span>2024 – 2027</span>
						</div>

						<!-- Description -->
						<p class="text-xs sm:text-[13.5px] text-[#111111]/90 font-medium leading-relaxed">
							{t.eduExp.eduDesc}
						</p>
					</div>

					<!-- School Cartoon Building Illustration from bagian4.webp -->
					<div class="mt-4 flex justify-center">
						<img
							src="/images/edu/v2/school_building.png"
							alt="Ilustrasi SMK Negeri 71 Jakarta"
							class="w-full max-w-[330px] sm:max-w-[360px] h-auto object-contain"
							draggable="false"
						/>
					</div>
				</WindowCard>
			</div>

			<!-- RIGHT CARD: EXPERIENCE -->
			<div class="lg:col-span-7 flex flex-col">
				<WindowCard
					title="EXPERIENCE"
					titleBarBg="#F472B6"
					icon="💼"
					class="h-full"
					bodyClass="justify-center"
				>
					<div class="flex flex-col divide-y-2 divide-[#111111]/15 gap-6">
						<!-- Item 1: PKL QA -->
						<div class="flex items-start justify-between gap-3 pt-1 first:pt-0">
							<div class="flex items-start gap-4">
								<img
									src="/images/edu/v2/icon_laptop.png"
									alt=""
									class="size-15 sm:size-16 object-contain shrink-0"
									draggable="false"
								/>
								<div>
									<h4 class="font-display font-black text-sm sm:text-base text-[#111111] leading-snug">
										{t.eduExp.exp1Title}
									</h4>
									<div class="text-xs sm:text-sm font-black text-[#1D5FE8] mt-0.5">
										PT Suiten Inovasi Sukses
									</div>
									<p class="text-xs sm:text-[13.5px] text-[#111111]/85 font-medium mt-2 leading-relaxed">
										{t.eduExp.exp1Desc}
									</p>
								</div>
							</div>
							<span
								class="bg-[#F472B6] border-2 border-[#111111] text-[10px] sm:text-xs font-black px-3 py-0.5 rounded-full shrink-0 shadow-[1.5px_1.5px_0px_#111111] inline-flex items-center gap-1 whitespace-nowrap"
							>
								<span>📅</span>
								<span>{t.eduExp.exp1Date}</span>
							</span>
						</div>

						<!-- Item 2: Kelas Industri — Konseptor -->
						<div class="flex items-start justify-between gap-3 pt-6">
							<div class="flex items-start gap-4">
								<img
									src="/images/edu/v2/icon_team_blue.png"
									alt=""
									class="size-15 sm:size-16 object-contain shrink-0"
									draggable="false"
								/>
								<div>
									<h4 class="font-display font-black text-sm sm:text-base text-[#111111] leading-snug">
										{t.eduExp.exp2Title}
									</h4>
									<div class="text-xs sm:text-sm font-black text-[#1D5FE8] mt-0.5">
										PT Transpac Makmur Sejahtera (SMK Negeri 71 Jakarta)
									</div>
									<p class="text-xs sm:text-[13.5px] text-[#111111]/85 font-medium mt-2 leading-relaxed">
										{t.eduExp.exp2Desc}
									</p>
								</div>
							</div>
							<span
								class="bg-[#F472B6] border-2 border-[#111111] text-[10px] sm:text-xs font-black px-3 py-0.5 rounded-full shrink-0 shadow-[1.5px_1.5px_0px_#111111] inline-flex items-center gap-1 whitespace-nowrap"
							>
								<span>📅</span>
								<span>{t.eduExp.exp2Date}</span>
							</span>
						</div>
					</div>
				</WindowCard>
			</div>
		</div>
	</div>

	<!-- Bottom Conveyor Belt -->
	<ConveyorBelt />
</section>
