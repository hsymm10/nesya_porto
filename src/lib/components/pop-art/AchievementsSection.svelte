<script lang="ts">
	import HazardStripe from '#lib/components/pop-art/common/HazardStripe.svelte';
	import WindowCard from '#lib/components/pop-art/common/WindowCard.svelte';
	import ConveyorBelt from '#lib/components/pop-art/skills/ConveyorBelt.svelte';
	import GooglyEyes from '#lib/components/pop-art/skills/GooglyEyes.svelte';
	import type { CertificateData } from '#lib/components/pop-art/CertificateModal.svelte';
	import { locale } from '#lib/i18n/locale.js';
	import { translations } from '#lib/i18n/translations.js';

	let t = $derived(translations[$locale]);

	interface Props {
		certificates: CertificateData[];
		onSelectCert: (c: CertificateData) => void;
	}

	let { certificates, onSelectCert }: Props = $props();

	const cardTitles = ['achievement_01.exe', 'certificate_02.exe', 'achievement_03.exe'];
	const cardIcons = ['🎖️', '📄', '🏆'];
</script>

<section
	id="achievements"
	class="relative bg-[#F472B6] text-[#111111] border-b-[3.5px] border-[#111111] overflow-x-clip select-none"
>
	<!-- Top Single Caution Hazard Stripe -->
	<HazardStripe />

	<!-- Background Halftone Dot Pattern (Top Left & Top Right with radial fade) -->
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

	<!-- Top-Left Decor Group from bagian7.webp (Cloud + Yellow Star) -->
	<div class="absolute top-7 left-4 xl:left-8 hidden xl:block pointer-events-none z-10 w-36 xl:w-44" aria-hidden="true">
		<img src="/images/achievements/v2/top_left_group.png" alt="" class="w-full h-auto object-contain" draggable="false" />
	</div>

	<!-- Top-Right Decor Group from bagian7.webp (Cloud + Sparkle + Gold Trophy) -->
	<div class="absolute top-7 right-4 xl:right-8 hidden xl:block pointer-events-none z-10 w-36 xl:w-44" aria-hidden="true">
		<img src="/images/achievements/v2/top_right_group.png" alt="" class="w-full h-auto object-contain" draggable="false" />
	</div>

	<!-- LEFT FACTORY ROBOT ARM HOLDING CERTIFICATE from bagian7.webp (Flush on conveyor) -->
	<div
		class="absolute left-0 bottom-[48px] hidden xl:block pointer-events-none z-30 w-[135px] min-[1360px]:w-[160px] 2xl:w-[185px]"
		aria-hidden="true"
	>
		<img src="/images/achievements/v2/left_machine.png" alt="" class="w-full h-auto object-contain object-left-bottom" draggable="false" />
	</div>

	<!-- RIGHT FACTORY MACHINE from bagian7.webp (Flush on conveyor) -->
	<div
		class="absolute right-0 bottom-[48px] hidden xl:block pointer-events-none z-30 w-[135px] min-[1360px]:w-[160px] 2xl:w-[185px]"
		aria-hidden="true"
	>
		<img src="/images/achievements/v2/right_machine.png" alt="" class="w-full h-auto object-contain object-right-bottom" draggable="false" />
	</div>

	<!-- Section Container -->
	<div class="max-w-[1100px] xl:max-w-[1140px] mx-auto px-4 sm:px-6 pt-7 pb-14 relative z-20">
		<!-- Section Header (Yellow Pill matching mockup) -->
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

				<!-- Yellow Pill Header -->
				<div class="relative bg-[#FFD91A] px-5 sm:px-10 lg:px-14 py-2 sm:py-3.5 rounded-full border-[3.5px] border-[#111111] shadow-[5px_5px_0px_#111111] z-20">
					<h2
						class="font-display font-black italic text-base sm:text-2xl lg:text-[38px] tracking-wider uppercase m-0 leading-none flex flex-wrap items-center justify-center gap-x-2"
						style="-webkit-text-stroke: 4px #111111; paint-order: stroke fill; text-shadow: 3px 3px 0px #0B1F7A;"
					>
						<span class="text-white">{t.achievements.titleLeft}</span>
						<span class="text-[#111111]" style="-webkit-text-stroke: 0px; text-shadow: none;">&amp;</span>
						<span class="text-[#FFD91A]">{t.achievements.titleRight}</span>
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
					<span>{t.achievements.subtitle}</span>
					<span class="text-sm">🏆</span>
				</div>
			</div>
		</div>

		<!-- 3 Cards Grid -->
		<div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch relative">
			{#each certificates.slice(0, 3) as cert, idx (cert.title)}
				<div
					onclick={() => onSelectCert(cert)}
					onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelectCert(cert); } }}
					role="button"
					tabindex="0"
					class="cursor-pointer group flex flex-col text-left"
				>
					<WindowCard
						title={cardTitles[idx] ?? `achievement_0${idx + 1}.exe`}
						titleBarBg="#F472B6"
						icon={cardIcons[idx] ?? '🏆'}
						class="h-full group-hover:-translate-y-2 group-hover:shadow-[7px_7px_0px_#111111] transition-all"
						bodyClass="p-5 flex flex-col justify-between gap-4 h-full"
					>
						<!-- Top Illustration with Pink Cloud Halo & Sparkles -->
						<div class="flex flex-col items-center justify-center py-2 relative min-h-[126px]">
							<!-- Soft Pink Cloud Halo -->
							<div class="w-40 h-20 rounded-full bg-[#F472B6]/20 blur-[1px] absolute bottom-2 pointer-events-none" aria-hidden="true"></div>

							{#if idx === 0}
								<!-- Medal Illustration -->
								<svg class="w-36 h-28 overflow-visible group-hover:scale-105 transition-transform relative z-10" viewBox="0 0 140 110" fill="none">
									<!-- Yellow 4-point sparkles -->
									<path d="M22 28 L25 35 L32 38 L25 41 L22 48 L19 41 L12 38 L19 35 Z" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<path d="M118 20 L120 26 L126 28 L120 30 L118 36 L116 30 L110 28 L116 26 Z" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<path d="M108 42 L110 46 L114 48 L110 50 L108 54 L106 50 L102 48 L106 46 Z" fill="#FFD91A" stroke="#111111" stroke-width="1.8" />
									<!-- Blue Ribbons -->
									<polygon points="56,64 44,98 56,92 64,98 66,70" fill="#1D5FE8" stroke="#111111" stroke-width="3" stroke-linejoin="round" />
									<polygon points="84,64 96,98 84,92 76,98 74,70" fill="#1D5FE8" stroke="#111111" stroke-width="3" stroke-linejoin="round" />
									<!-- Outer Gold Medal -->
									<circle cx="70" cy="46" r="30" fill="#FFD91A" stroke="#111111" stroke-width="3.5" />
									<circle cx="70" cy="46" r="22" fill="#FFF6E0" stroke="#111111" stroke-width="2.5" />
									<!-- Center Pink Star -->
									<path
										d="M 70 29 L 74.5 39 L 85.5 39.5 L 77 46.5 L 80 57 L 70 51 L 60 57 L 63 46.5 L 54.5 39.5 L 65.5 39 Z"
										fill="#F472B6"
										stroke="#111111"
										stroke-width="2.5"
										stroke-linejoin="round"
									/>
								</svg>
							{:else if idx === 1}
								<!-- Certificate + Golden Laurel Wreaths -->
								<svg class="w-40 h-28 overflow-visible group-hover:scale-105 transition-transform relative z-10" viewBox="0 0 160 110" fill="none">
									<!-- Sparkles -->
									<path d="M22 22 L24 28 L30 30 L24 32 L22 38 L20 32 L14 30 L20 28 Z" fill="#FFD91A" stroke="#111111" stroke-width="1.8" />
									<path d="M138 22 L140 28 L146 30 L140 32 L138 38 L136 32 L130 30 L136 28 Z" fill="#FFD91A" stroke="#111111" stroke-width="1.8" />
									<!-- Left Laurel Leaves -->
									<path d="M28 84 Q18 65 26 42" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
									<ellipse cx="20" cy="70" rx="5" ry="3" transform="rotate(-30 20 70)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<ellipse cx="18" cy="57" rx="5" ry="3" transform="rotate(-15 18 57)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<ellipse cx="22" cy="45" rx="5" ry="3" transform="rotate(10 22 45)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<!-- Right Laurel Leaves -->
									<path d="M132 84 Q142 65 134 42" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
									<ellipse cx="140" cy="70" rx="5" ry="3" transform="rotate(30 140 70)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<ellipse cx="142" cy="57" rx="5" ry="3" transform="rotate(15 142 57)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<ellipse cx="138" cy="45" rx="5" ry="3" transform="rotate(-10 138 45)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<!-- Certificate Card -->
									<rect x="38" y="20" width="84" height="60" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="3.5" />
									<rect x="44" y="26" width="72" height="48" rx="4" fill="#EFF6FF" stroke="#111111" stroke-width="2" />
									<line x1="53" y1="38" x2="88" y2="38" stroke="#111111" stroke-width="3" stroke-linecap="round" />
									<line x1="53" y1="47" x2="98" y2="47" stroke="#111111" stroke-width="2.5" stroke-linecap="round" />
									<line x1="53" y1="55" x2="80" y2="55" stroke="#111111" stroke-width="2.5" stroke-linecap="round" />
									<!-- Pink Ribbon Seal -->
									<polygon points="100,72 95,94 103,88 108,94 108,72" fill="#F472B6" stroke="#111111" stroke-width="2.2" />
									<circle cx="104" cy="66" r="12" fill="#F472B6" stroke="#111111" stroke-width="2.5" />
									<circle cx="104" cy="66" r="6.5" fill="#FFD91A" stroke="#111111" stroke-width="2" />
								</svg>
							{:else}
								<!-- Trophy + Golden Laurel Wreaths -->
								<svg class="w-40 h-28 overflow-visible group-hover:scale-105 transition-transform relative z-10" viewBox="0 0 160 110" fill="none">
									<!-- Sparkles -->
									<path d="M24 24 L26 29 L31 31 L26 33 L24 38 L22 33 L17 31 L22 29 Z" fill="#FFD91A" stroke="#111111" stroke-width="1.8" />
									<path d="M134 22 L136 27 L141 29 L136 31 L134 36 L132 31 L127 29 L132 27 Z" fill="#FFD91A" stroke="#111111" stroke-width="1.8" />
									<!-- Left Laurel -->
									<path d="M36 86 Q24 68 32 45" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
									<ellipse cx="27" cy="72" rx="5" ry="3" transform="rotate(-30 27 72)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<ellipse cx="25" cy="59" rx="5" ry="3" transform="rotate(-15 25 59)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<ellipse cx="29" cy="47" rx="5" ry="3" transform="rotate(10 29 47)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<!-- Right Laurel -->
									<path d="M124 86 Q136 68 128 45" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
									<ellipse cx="133" cy="72" rx="5" ry="3" transform="rotate(30 133 72)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<ellipse cx="135" cy="59" rx="5" ry="3" transform="rotate(15 135 59)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<ellipse cx="131" cy="47" rx="5" ry="3" transform="rotate(-10 131 47)" fill="#FFD91A" stroke="#111111" stroke-width="2" />
									<!-- Trophy Handles -->
									<path d="M56 32 C40 32 40 54 56 57" stroke="#111111" stroke-width="4" fill="none" stroke-linecap="round" />
									<path d="M104 32 C120 32 120 54 104 57" stroke="#111111" stroke-width="4" fill="none" stroke-linecap="round" />
									<!-- Trophy Cup -->
									<path d="M55 22 H105 V45 C105 60 93 70 80 70 C67 70 55 60 55 45 Z" fill="#FFD91A" stroke="#111111" stroke-width="3.5" />
									<path d="M62 28 H98 V44 C98 54 90 62 80 62 C70 62 62 54 62 44 Z" fill="#FFF6E0" stroke="#111111" stroke-width="2" />
									<!-- Blue Star -->
									<path d="M80 35 L83 42 L90.5 42.5 L84.5 47.5 L86.5 55 L80 51 L73.5 55 L75.5 47.5 L69.5 42.5 L77 42 Z" fill="#38BDF8" stroke="#111111" stroke-width="2" stroke-linejoin="round" />
									<!-- Stem & Base -->
									<rect x="74" y="70" width="12" height="10" fill="#FFD91A" stroke="#111111" stroke-width="3" />
									<rect x="60" y="80" width="40" height="10" rx="2" fill="#1D5FE8" stroke="#111111" stroke-width="3" />
								</svg>
							{/if}
						</div>

						<!-- Title in Yellow Pill + Description -->
						<div class="flex flex-col gap-2.5">
							<div
								class="bg-[#FFD91A] text-[#111111] border-[2.5px] border-[#111111] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-display font-black text-center shadow-[2.5px_2.5px_0px_#111111]"
							>
								{cert.title}
							</div>
							<p class="text-xs sm:text-[13px] text-[#111111]/85 font-medium leading-relaxed text-left">
								{cert.description}
							</p>
						</div>

						<!-- Footer Area: Klik Detail & Date -->
						<div class="mt-auto flex items-center justify-between pt-3">
							<span class="text-xs font-black text-[#1D5FE8] group-hover:underline inline-flex items-center gap-1.5">
								<span>{t.achievements.clickDetail}</span>
								<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
									<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
									<polyline points="15 3 21 3 21 9" />
									<line x1="10" x2="21" y1="14" y2="3" />
								</svg>
							</span>
							<span class="bg-[#FFD91A] border-[2px] border-[#111111] text-[11px] font-black px-3 py-0.5 rounded-full shadow-[1.5px_1.5px_0px_#111111] inline-flex items-center gap-1">
								<span>📅</span>
								<span>{cert.date}</span>
							</span>
						</div>
					</WindowCard>
				</div>
			{/each}
		</div>
	</div>

	<!-- Bottom Conveyor Belt -->
	<ConveyorBelt />
</section>
