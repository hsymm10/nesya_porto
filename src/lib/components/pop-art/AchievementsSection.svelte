<script lang="ts">
	import HazardStripe from '#lib/components/pop-art/common/HazardStripe.svelte';
	import SectionHeader from '#lib/components/pop-art/common/SectionHeader.svelte';
	import WindowCard from '#lib/components/pop-art/common/WindowCard.svelte';
	import ConveyorBelt from '#lib/components/pop-art/skills/ConveyorBelt.svelte';
	import PopArtSticker from '#lib/components/pop-art/common/PopArtSticker.svelte';
	import type { CertificateData } from '#lib/components/pop-art/CertificateModal.svelte';

	interface Props {
		certificates: CertificateData[];
		onSelectCert: (c: CertificateData) => void;
	}

	let { certificates, onSelectCert }: Props = $props();
</script>

<section
	id="achievements"
	class="relative bg-[#F472B6] text-[#111111] border-b-[3.5px] border-[#111111] overflow-hidden select-none"
>
	<!-- Top Caution Hazard Stripe -->
	<HazardStripe />

	<!-- Background Halftone Dot Pattern (Top Left) -->
	<div
		class="absolute top-6 left-0 w-64 h-64 pointer-events-none opacity-20"
		style="background-image: radial-gradient(#111111 2px, transparent 2px); background-size: 14px 14px;"
	></div>

	<!-- Top Left Cartoon Cream Cloud -->
	<div class="absolute top-10 left-6 hidden lg:flex items-center pointer-events-none opacity-90 z-0">
		<div class="w-16 h-8 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -mr-4"></div>
		<div class="w-24 h-12 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -mb-2"></div>
		<div class="w-14 h-7 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -ml-4"></div>
	</div>

	<!-- Top Right Cartoon Cream Cloud -->
	<div class="absolute top-10 right-6 hidden lg:flex items-center pointer-events-none opacity-90 z-0">
		<div class="w-14 h-7 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -mr-3"></div>
		<div class="w-20 h-10 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -mb-1"></div>
		<div class="w-16 h-8 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -ml-3"></div>
	</div>

	<!-- Left Pop Burst Star (Yellow #FFD91A) -->
	<div class="absolute top-20 left-12 hidden md:block pointer-events-none z-10">
		<svg class="w-14 h-14 text-[#FFD91A] drop-shadow-[2.5px_2.5px_0px_#111111]" viewBox="0 0 100 100" fill="currentColor">
			<path
				d="M 50 0 L 62 35 L 98 35 L 69 57 L 80 93 L 50 71 L 20 93 L 31 57 L 2 35 L 38 35 Z"
				stroke="#111111"
				stroke-width="5"
				stroke-linejoin="round"
			/>
		</svg>
	</div>

	<!-- Right Sparkle Star -->
	<div class="absolute top-24 right-16 hidden md:block pointer-events-none z-10">
		<svg class="w-10 h-10 text-white drop-shadow-[2px_2px_0px_#111111]" viewBox="0 0 100 100" fill="currentColor">
			<path
				d="M 50 5 Q 50 50 5 50 Q 50 50 50 95 Q 50 50 95 50 Q 50 50 50 5 Z"
				stroke="#111111"
				stroke-width="6"
				stroke-linejoin="round"
			/>
		</svg>
	</div>

	<!-- Outer Margin Pop-Art Trophy Sticker -->
	<div class="absolute top-44 right-6 xl:right-10 hidden xl:block pointer-events-none z-10 rotate-12" aria-hidden="true">
		<PopArtSticker variant="trophy" class="w-14 h-16" />
	</div>

	<!-- Fluffy Cartoon Cloud (Lower Left above conveyor) -->
	<div class="absolute bottom-11 left-0 pointer-events-none z-10 hidden sm:block">
		<svg class="w-28 h-18 sm:w-36 sm:h-22" viewBox="0 0 120 70" fill="none">
			<path
				d="M 10 70 C 10 50, 30 35, 45 42 C 50 25, 75 20, 90 35 C 105 30, 120 45, 120 70 Z"
				fill="#FFF6E0"
				stroke="#111111"
				stroke-width="3"
			/>
		</svg>
	</div>

	<!-- Fluffy Cartoon Cloud with Halftone Dots (Lower Right above conveyor) -->
	<div class="absolute bottom-11 right-0 pointer-events-none z-10 hidden sm:block">
		<svg class="w-32 h-20 sm:w-40 sm:h-24" viewBox="0 0 140 80" fill="none">
			<path
				d="M 130 80 C 130 55, 110 40, 95 48 C 90 28, 65 24, 50 40 C 35 35, 15 50, 10 80 Z"
				fill="#FFF6E0"
				stroke="#111111"
				stroke-width="3"
			/>
			<circle cx="85" cy="55" r="3" fill="#111111" opacity="0.3" />
			<circle cx="95" cy="55" r="3" fill="#111111" opacity="0.3" />
			<circle cx="105" cy="55" r="3" fill="#111111" opacity="0.3" />
			<circle cx="90" cy="65" r="3" fill="#111111" opacity="0.3" />
			<circle cx="100" cy="65" r="3" fill="#111111" opacity="0.3" />
		</svg>
	</div>

	<!-- LEFT FACTORY ROBOT ARM HOLDING CERTIFICATE (Resting directly on conveyor) -->
	<div class="absolute left-2 sm:left-4 bottom-11 hidden xl:flex flex-col items-center justify-end pointer-events-none z-20">
		<svg class="w-24 h-auto overflow-visible" viewBox="0 0 100 130" fill="none">
			<circle cx="20" cy="115" r="10" fill="#1D5FE8" stroke="#111111" stroke-width="2.5" />
			<line x1="20" y1="115" x2="35" y2="60" stroke="#111111" stroke-width="8" stroke-linecap="round" />
			<line x1="20" y1="115" x2="35" y2="60" stroke="#1D5FE8" stroke-width="5" stroke-linecap="round" />
			<circle cx="35" cy="60" r="8" fill="#FFD91A" stroke="#111111" stroke-width="2.5" />
			<line x1="35" y1="60" x2="70" y2="35" stroke="#111111" stroke-width="7" stroke-linecap="round" />
			<line x1="35" y1="60" x2="70" y2="35" stroke="#1D5FE8" stroke-width="4" stroke-linecap="round" />
			<circle cx="70" cy="35" r="5" fill="#FFD91A" stroke="#111111" stroke-width="2" />
			<path d="M 68 40 Q 58 50 68 58" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
			<path d="M 74 40 Q 82 50 74 58" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
			<!-- Certificate sheet held by claw -->
			<g transform="translate(56, 56)">
				<rect x="0" y="0" width="24" height="18" rx="2" fill="white" stroke="#111111" stroke-width="1.8" />
				<line x1="4" y1="5" x2="20" y2="5" stroke="#111111" stroke-width="1.2" />
				<line x1="4" y1="9" x2="16" y2="9" stroke="#111111" stroke-width="1.2" />
				<circle cx="18" cy="13" r="3" fill="#F472B6" stroke="#111111" stroke-width="1" />
			</g>
		</svg>

		<!-- Lower Machine Console with </> -->
		<div class="w-24 bg-[#FFF6E0] rounded-xl border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] p-2 flex flex-col gap-1.5 -mt-3 z-10">
			<div class="h-10 bg-[#1D5FE8] rounded-lg border-2 border-[#111111] flex items-center justify-center">
				<span class="font-mono font-black text-xs text-white">&lt;/&gt;</span>
			</div>
			<div class="flex items-center justify-around py-0.5 bg-white/70 rounded border border-[#111111]">
				<span class="size-2 rounded-full bg-[#FF5F56] border border-[#111111]"></span>
				<span class="size-2 rounded-full bg-[#FFBD2E] border border-[#111111]"></span>
				<span class="size-2 rounded-full bg-[#27C93F] border border-[#111111]"></span>
			</div>
			<!-- Stack of books -->
			<div class="flex flex-col -space-y-0.5 pt-0.5">
				<div class="h-1.5 bg-[#FFD91A] rounded-xs border border-[#111111]"></div>
				<div class="h-1.5 bg-[#1D5FE8] rounded-xs border border-[#111111]"></div>
			</div>
		</div>
	</div>

	<!-- RIGHT FACTORY MACHINE (Resting directly on conveyor) -->
	<div class="absolute right-2 sm:right-4 bottom-11 hidden xl:flex flex-col items-center justify-end pointer-events-none z-20">
		<svg class="w-20 h-auto overflow-visible" viewBox="0 0 80 80" fill="none">
			<rect x="25" y="10" width="30" height="6" rx="2" fill="#1D5FE8" stroke="#111111" stroke-width="2.5" />
			<rect x="30" y="16" width="20" height="30" fill="#1D5FE8" stroke="#111111" stroke-width="2.5" />
			<rect x="27" y="32" width="26" height="6" rx="1.5" fill="#FFD91A" stroke="#111111" stroke-width="2" />
			<rect x="20" y="46" width="40" height="34" rx="3" fill="#0E3A99" stroke="#111111" stroke-width="2.5" />
		</svg>

		<div class="w-24 bg-[#FFF6E0] rounded-xl border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] p-2 flex flex-col gap-1.5 -mt-3 z-10">
			<div class="h-10 bg-[#1D5FE8] rounded-lg border-2 border-[#111111] flex items-center justify-center">
				<span class="text-sm">⭐</span>
			</div>
			<div class="flex items-center justify-around py-0.5 bg-white/70 rounded border border-[#111111]">
				<span class="size-2 rounded-full bg-[#E2E8F0] border border-[#111111]"></span>
				<span class="size-2 rounded-full bg-[#E2E8F0] border border-[#111111]"></span>
				<span class="size-2 rounded-full bg-[#E2E8F0] border border-[#111111]"></span>
				<span class="size-2 rounded-full bg-[#22C55E] border border-[#111111]"></span>
			</div>
		</div>
	</div>

	<!-- Section Container -->
	<div class="max-w-[1080px] xl:max-w-[1140px] mx-auto px-4 sm:px-6 pt-8 pb-12 relative z-20">
		<!-- Section Header -->
		<SectionHeader
			title="ACHIEVEMENTS & CERTIFICATES"
			subtitle="Milestones That Mark My Learning Journey! 🏆"
			pillBg="#FFD91A"
			textColor="#111111"
			hasRivets={true}
		/>

		<!-- 3 Cards Grid -->
		<div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch relative">
			<!-- CARD 1: Pelatihan Kampung Inggris Pare (Medal) -->
			{#if certificates[0]}
				<div
					onclick={() => onSelectCert(certificates[0])}
					onkeydown={(e) => { if (e.key === 'Enter') onSelectCert(certificates[0]); }}
					role="button"
					tabindex="0"
					class="cursor-pointer group flex flex-col text-left"
				>
					<WindowCard
						title="achievement_01.exe"
						titleBarBg="#F472B6"
						class="h-full group-hover:-translate-y-2 group-hover:shadow-[7px_7px_0px_#111111] transition-all"
						bodyClass="p-5 flex flex-col justify-between gap-4"
					>
						<!-- Top Medal Illustration -->
						<div class="flex flex-col items-center justify-center py-2 relative">
							<div class="absolute -top-1 -left-2 text-xs font-black text-[#111111]">✦</div>
							<div class="absolute -top-1 -right-2 text-xs font-black text-[#111111]">✦</div>

							<svg class="w-24 h-24 overflow-visible group-hover:scale-105 transition-transform" viewBox="0 0 100 100" fill="none">
								<polygon points="36,20 22,50 34,48 40,32" fill="#1D5FE8" stroke="#111111" stroke-width="2.5" />
								<polygon points="64,20 78,50 66,48 60,32" fill="#1D5FE8" stroke="#111111" stroke-width="2.5" />
								<circle cx="50" cy="56" r="28" fill="#FFD91A" stroke="#111111" stroke-width="3.5" />
								<circle cx="50" cy="56" r="23" fill="#FFE047" stroke="#111111" stroke-width="2" stroke-dasharray="3 3" />
								<path
									d="M 50 38 L 54 48 L 65 48 L 56 55 L 59 66 L 50 60 L 41 66 L 44 55 L 35 48 L 46 48 Z"
									fill="#FFD91A"
									stroke="#111111"
									stroke-width="2.5"
									stroke-linejoin="round"
								/>
							</svg>
						</div>

						<!-- Title in Yellow Pill -->
						<div class="flex flex-col gap-2">
							<div
								class="bg-[#FFD91A] text-[#111111] border-[2px] border-[#111111] px-3 py-1 rounded-full text-xs sm:text-sm font-display font-black text-center shadow-[1.5px_1.5px_0px_#111111]"
							>
								{certificates[0].title}
							</div>
							<p class="text-xs text-gray-700 font-medium leading-relaxed mt-1 text-center sm:text-left">
								{certificates[0].description}
							</p>
						</div>

						<!-- Footer Area: Klik Detail & Date -->
						<div class="flex items-center justify-between pt-3 border-t-2 border-[#111111]/15">
							<span class="text-xs font-black text-[#1D5FE8] group-hover:underline flex items-center gap-1">
								<span>KLIK DETAIL</span>
								<span>↗</span>
							</span>
							<span class="bg-[#FFD91A] border-[1.5px] border-[#111111] text-[11px] font-black px-3 py-0.5 rounded-full shadow-[1px_1px_0px_#111111]">
								{certificates[0].date}
							</span>
						</div>
					</WindowCard>
				</div>
			{/if}

			<!-- CARD 2: Sertifikat Frontend Developer (Certificate) -->
			{#if certificates[1]}
				<div
					onclick={() => onSelectCert(certificates[1])}
					onkeydown={(e) => { if (e.key === 'Enter') onSelectCert(certificates[1]); }}
					role="button"
					tabindex="0"
					class="cursor-pointer group flex flex-col text-left"
				>
					<WindowCard
						title="certificate_02.exe"
						titleBarBg="#F472B6"
						class="h-full group-hover:-translate-y-2 group-hover:shadow-[7px_7px_0px_#111111] transition-all"
						bodyClass="p-5 flex flex-col justify-between gap-4"
					>
						<!-- Top Certificate Illustration -->
						<div class="flex flex-col items-center justify-center py-2 relative">
							<div class="absolute -top-1 -left-2 text-xs font-black text-[#111111]">✦</div>
							<div class="absolute -top-1 -right-2 text-xs font-black text-[#111111]">✦</div>

							<svg class="w-24 h-24 overflow-visible group-hover:scale-105 transition-transform" viewBox="0 0 100 100" fill="none">
								<rect x="18" y="22" width="64" height="48" rx="4" fill="white" stroke="#111111" stroke-width="3.5" />
								<rect x="23" y="27" width="54" height="38" rx="2" fill="white" stroke="#111111" stroke-width="1.5" stroke-dasharray="2 2" />
								<line x1="30" y1="35" x2="60" y2="35" stroke="#111111" stroke-width="2.5" stroke-linecap="round" />
								<line x1="30" y1="42" x2="70" y2="42" stroke="#111111" stroke-width="2" stroke-linecap="round" />
								<line x1="30" y1="48" x2="55" y2="48" stroke="#111111" stroke-width="2" stroke-linecap="round" />
								<circle cx="70" cy="58" r="11" fill="#F472B6" stroke="#111111" stroke-width="2.5" />
								<polygon points="67,67 63,80 70,75 73,80 73,67" fill="#F472B6" stroke="#111111" stroke-width="2" />
								<circle cx="70" cy="58" r="6" fill="#FFD91A" stroke="#111111" stroke-width="1.5" />
							</svg>
						</div>

						<!-- Title in Yellow Pill -->
						<div class="flex flex-col gap-2">
							<div
								class="bg-[#FFD91A] text-[#111111] border-[2px] border-[#111111] px-3 py-1 rounded-full text-xs sm:text-sm font-display font-black text-center shadow-[1.5px_1.5px_0px_#111111]"
							>
								{certificates[1].title}
							</div>
							<p class="text-xs text-gray-700 font-medium leading-relaxed mt-1 text-center sm:text-left">
								{certificates[1].description}
							</p>
						</div>

						<!-- Footer Area: Klik Detail & Date -->
						<div class="flex items-center justify-between pt-3 border-t-2 border-[#111111]/15">
							<span class="text-xs font-black text-[#1D5FE8] group-hover:underline flex items-center gap-1">
								<span>KLIK DETAIL</span>
								<span>↗</span>
							</span>
							<span class="bg-[#FFD91A] border-[1.5px] border-[#111111] text-[11px] font-black px-3 py-0.5 rounded-full shadow-[1px_1px_0px_#111111]">
								{certificates[1].date}
							</span>
						</div>
					</WindowCard>
				</div>
			{/if}

			<!-- CARD 3: Koordinator Kegiatan GSSI (Trophy) -->
			{#if certificates[2]}
				<div
					onclick={() => onSelectCert(certificates[2])}
					onkeydown={(e) => { if (e.key === 'Enter') onSelectCert(certificates[2]); }}
					role="button"
					tabindex="0"
					class="cursor-pointer group flex flex-col text-left"
				>
					<WindowCard
						title="achievement_03.exe"
						titleBarBg="#F472B6"
						class="h-full group-hover:-translate-y-2 group-hover:shadow-[7px_7px_0px_#111111] transition-all"
						bodyClass="p-5 flex flex-col justify-between gap-4"
					>
						<!-- Top Trophy Illustration -->
						<div class="flex flex-col items-center justify-center py-2 relative">
							<div class="absolute -top-1 -left-2 text-xs font-black text-[#111111]">✦</div>
							<div class="absolute -top-1 -right-2 text-xs font-black text-[#111111]">✦</div>

							<svg class="w-24 h-24 overflow-visible group-hover:scale-105 transition-transform" viewBox="0 0 100 100" fill="none">
								<path d="M 28 35 C 15 35 15 55 28 58" stroke="#111111" stroke-width="3.5" fill="none" stroke-linecap="round" />
								<path d="M 72 35 C 85 35 85 55 72 58" stroke="#111111" stroke-width="3.5" fill="none" stroke-linecap="round" />
								<path
									d="M 28 26 H 72 V 46 C 72 60 60 68 50 68 C 40 68 28 60 28 46 Z"
									fill="#FFD91A"
									stroke="#111111"
									stroke-width="3.5"
								/>
								<path
									d="M 50 36 L 53 43 L 60 43 L 54 48 L 56 55 L 50 51 L 44 55 L 46 48 L 40 43 L 47 43 Z"
									fill="#FFFFFF"
									stroke="#111111"
									stroke-width="1.8"
									stroke-linejoin="round"
								/>
								<rect x="44" y="68" width="12" height="10" fill="#FFD91A" stroke="#111111" stroke-width="3" />
								<path d="M 34 78 H 66 V 86 H 34 Z" fill="#64748B" stroke="#111111" stroke-width="3" />
							</svg>
						</div>

						<!-- Title in Yellow Pill -->
						<div class="flex flex-col gap-2">
							<div
								class="bg-[#FFD91A] text-[#111111] border-[2px] border-[#111111] px-3 py-1 rounded-full text-xs sm:text-sm font-display font-black text-center shadow-[1.5px_1.5px_0px_#111111]"
							>
								{certificates[2].title}
							</div>
							<p class="text-xs text-gray-700 font-medium leading-relaxed mt-1 text-center sm:text-left">
								{certificates[2].description}
							</p>
						</div>

						<!-- Footer Area: Klik Detail & Date -->
						<div class="flex items-center justify-between pt-3 border-t-2 border-[#111111]/15">
							<span class="text-xs font-black text-[#1D5FE8] group-hover:underline flex items-center gap-1">
								<span>KLIK DETAIL</span>
								<span>↗</span>
							</span>
							<span class="bg-[#FFD91A] border-[1.5px] border-[#111111] text-[11px] font-black px-3 py-0.5 rounded-full shadow-[1px_1px_0px_#111111]">
								{certificates[2].date}
							</span>
						</div>
					</WindowCard>
				</div>
			{/if}
		</div>
	</div>

	<!-- Bottom Conveyor Belt -->
	<ConveyorBelt />
</section>
