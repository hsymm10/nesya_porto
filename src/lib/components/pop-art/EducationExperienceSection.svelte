<script lang="ts">
	import HazardStripe from '#lib/components/pop-art/common/HazardStripe.svelte';
	import SectionHeader from '#lib/components/pop-art/common/SectionHeader.svelte';
	import WindowCard from '#lib/components/pop-art/common/WindowCard.svelte';
	import ConveyorBelt from '#lib/components/pop-art/skills/ConveyorBelt.svelte';
	import SchoolBuilding from '#lib/components/pop-art/SchoolBuilding.svelte';
	import PopArtSticker from '#lib/components/pop-art/common/PopArtSticker.svelte';
</script>

<section
	id="experience"
	class="relative bg-[#3DE8A8] text-[#111111] border-b-[3.5px] border-[#111111] overflow-hidden select-none"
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

	<!-- Top Right Corner Badge: ⚙ WORK & STUDY -->
	<div class="absolute top-9 right-4 sm:right-8 z-30">
		<div
			class="bg-[#FFD91A] border-[2.5px] border-[#111111] rounded-full px-3.5 py-1 shadow-[3px_3px_0px_#111111] flex items-center gap-1.5 text-xs font-black uppercase tracking-wider hover:scale-105 transition-transform"
		>
			<span class="text-sm">⚙</span>
			<span>WORK & STUDY</span>
		</div>
	</div>

	<!-- Outer Margin Pop-Art Stickers (Smiley Left & Pencil Right) -->
	<div class="absolute top-32 left-5 xl:left-8 hidden xl:block pointer-events-none z-10 -rotate-12" aria-hidden="true">
		<PopArtSticker variant="smiley" class="w-14 h-14" />
	</div>
	<div class="absolute top-32 right-6 xl:right-10 hidden xl:block pointer-events-none z-10 rotate-12" aria-hidden="true">
		<PopArtSticker variant="pencil" class="w-14 h-14" />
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

	<!-- LEFT FACTORY DECORATION: Robot Arm + Crate + Books Stack (Resting directly on conveyor) -->
	<div class="absolute left-2 sm:left-4 bottom-11 hidden xl:flex flex-col items-center justify-end pointer-events-none z-20">
		<svg class="w-24 h-auto overflow-visible" viewBox="0 0 100 130" fill="none">
			<!-- Arm Base -->
			<circle cx="20" cy="115" r="10" fill="#1D5FE8" stroke="#111111" stroke-width="2.5" />
			<line x1="20" y1="115" x2="35" y2="60" stroke="#111111" stroke-width="8" stroke-linecap="round" />
			<line x1="20" y1="115" x2="35" y2="60" stroke="#1D5FE8" stroke-width="5" stroke-linecap="round" />
			<!-- Elbow Joint -->
			<circle cx="35" cy="60" r="8" fill="#FFD91A" stroke="#111111" stroke-width="2.5" />
			<line x1="35" y1="60" x2="70" y2="35" stroke="#111111" stroke-width="7" stroke-linecap="round" />
			<line x1="35" y1="60" x2="70" y2="35" stroke="#1D5FE8" stroke-width="4" stroke-linecap="round" />
			<!-- Wrist & Claw -->
			<circle cx="70" cy="35" r="5" fill="#FFD91A" stroke="#111111" stroke-width="2" />
			<path d="M 68 40 Q 60 50 68 58" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
			<path d="M 74 40 Q 82 50 74 58" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
			<!-- Crate </> -->
			<g transform="translate(58, 56)">
				<rect x="0" y="0" width="22" height="22" rx="3" fill="#1D5FE8" stroke="#111111" stroke-width="2" />
				<text x="11" y="15" text-anchor="middle" font-family="monospace" font-weight="900" font-size="9" fill="white">&lt;/&gt;</text>
			</g>
		</svg>

		<!-- Book Stack at Base -->
		<div class="flex flex-col items-center -space-y-1 w-24 -mt-2">
			<!-- Top Book (Pink) -->
			<div class="w-18 h-4 bg-[#F472B6] rounded border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111]"></div>
			<!-- Middle Book (Yellow) -->
			<div class="w-22 h-4.5 bg-[#FFD91A] rounded border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111]"></div>
			<!-- Bottom Book (Blue) -->
			<div class="w-24 h-5 bg-[#1D5FE8] rounded border-2 border-[#111111] shadow-[2px_2px_0px_#111111]"></div>
		</div>
	</div>

	<!-- RIGHT FACTORY DECORATION: Big Yellow Gear + Control Console (Resting directly on conveyor) -->
	<div class="absolute right-2 sm:right-4 bottom-11 hidden xl:flex flex-col items-center justify-end pointer-events-none z-20">
		<!-- Big Yellow Gear SVG -->
		<svg class="w-20 h-20 text-[#FFD91A] animate-spin" style="animation-duration: 20s;" viewBox="0 0 100 100" fill="currentColor">
			<path
				d="M45 5h10v12a35 35 0 0 1 10 4l9-9 7 7-9 9a35 35 0 0 1 4 10h12v10H76a35 35 0 0 1-4 10l9 9-7 7-9-9a35 35 0 0 1-10 4v12H45V88a35 35 0 0 1-10-4l-9 9-7-7 9-9a35 35 0 0 1-4-10H12V47h12a35 35 0 0 1 4-10l-9-9 7-7 9 9a35 35 0 0 1 10-4V5z"
				stroke="#111111"
				stroke-width="3"
			/>
			<circle cx="50" cy="50" r="16" fill="#3DE8A8" stroke="#111111" stroke-width="3" />
			<circle cx="50" cy="50" r="6" fill="#111111" />
		</svg>

		<!-- Lower Control Console Machine -->
		<div class="w-24 bg-[#FFF6E0] rounded-xl border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] p-2 flex flex-col gap-1.5 -mt-3 z-10">
			<!-- Blue Screen with </> -->
			<div class="h-10 bg-[#1D5FE8] rounded-lg border-2 border-[#111111] flex items-center justify-center">
				<span class="font-mono font-black text-xs text-white">&lt;/&gt;</span>
			</div>
			<!-- 3 Status Buttons -->
			<div class="flex items-center justify-around py-0.5 bg-white/70 rounded border border-[#111111]">
				<span class="size-2 rounded-full bg-[#22C55E] border border-[#111111]"></span>
				<span class="size-2 rounded-full bg-[#EAB308] border border-[#111111]"></span>
				<span class="size-2 rounded-full bg-[#EF4444] border border-[#111111]"></span>
			</div>
			<!-- Air Vents -->
			<div class="flex flex-col gap-0.5 px-2">
				<div class="h-0.5 bg-[#111111]/30 rounded"></div>
				<div class="h-0.5 bg-[#111111]/30 rounded"></div>
				<div class="h-0.5 bg-[#111111]/30 rounded"></div>
			</div>
		</div>
	</div>

	<!-- Section Container -->
	<div class="max-w-[1080px] xl:max-w-[1140px] mx-auto px-4 sm:px-6 pt-8 pb-12 relative z-20">
		<!-- Section Header -->
		<SectionHeader
			title="EDUCATION & EXPERIENCE"
			subtitle="My Learning & Work Journey! 🚀"
			pillBg="#FFD91A"
			textColor="#111111"
			hasRivets={true}
		/>

		<!-- Content Grid -->
		<div class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative">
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
						<div class="flex items-start gap-3">
							<div
								class="size-12 rounded-xl bg-[#F472B6] border-2 border-[#111111] flex items-center justify-center text-2xl shadow-[2px_2px_0px_#111111] shrink-0"
							>
								🏫
							</div>
							<div>
								<h3 class="font-display font-black text-base sm:text-lg text-[#111111] leading-tight">
									SMK Negeri 71 Jakarta
								</h3>
								<p class="text-xs font-bold text-gray-700 mt-0.5">
									Rekayasa Perangkat Lunak (RPL)
								</p>
							</div>
						</div>

						<!-- Year Badge -->
						<div
							class="inline-flex items-center gap-1.5 bg-[#FFD91A] border-2 border-[#111111] rounded-full px-3 py-0.5 text-xs font-black w-fit shadow-[1.5px_1.5px_0px_#111111]"
						>
							<span>📅</span>
							<span>2024 - 2027 (Perkiraan Lulus)</span>
						</div>

						<!-- Description -->
						<p class="text-xs sm:text-xs text-gray-800 font-medium leading-relaxed">
							Mempelajari pengembangan perangkat lunak, basis data, rekayasa web, dan manajemen proyek IT secara komprehensif.
						</p>
					</div>

					<!-- School Cartoon Building Illustration -->
					<div class="mt-4 pt-3 border-t-2 border-[#111111]/15 flex justify-center">
						<SchoolBuilding class="scale-95" />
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
					bodyClass="justify-between"
				>
					<div class="flex flex-col divide-y-2 divide-[#111111]/15 gap-3.5">
						<!-- Item 1: PKL QA -->
						<div class="flex items-start justify-between gap-3 pt-1 first:pt-0">
							<div class="flex items-start gap-3">
								<div
									class="size-11 rounded-xl bg-[#FFD91A] border-2 border-[#111111] flex items-center justify-center text-xl shrink-0 shadow-[2px_2px_0px_#111111]"
								>
									💼
								</div>
								<div>
									<h4 class="font-display font-black text-sm text-[#111111] leading-tight">
										Praktik Kerja Lapangan (PKL)
									</h4>
									<div class="text-xs font-black text-[#1D5FE8]">
										Quality Assurance (QA)
									</div>
									<p class="text-xs text-gray-700 font-medium mt-1 leading-relaxed">
										Melakukan pengujian fitur web, menyusun skenario, mencatat bug, dan memastikan standar kualitas perangkat lunak.
									</p>
								</div>
							</div>
							<span
								class="bg-[#F472B6] border-2 border-[#111111] text-[10px] font-black px-2.5 py-0.5 rounded-full shrink-0 shadow-[1px_1px_0px_#111111]"
							>
								Jan - Jun 2026
							</span>
						</div>

						<!-- Item 2: Wakil Koordinator Acara -->
						<div class="flex items-start justify-between gap-3 pt-3.5">
							<div class="flex items-start gap-3">
								<div
									class="size-11 rounded-xl bg-[#38BDF8] border-2 border-[#111111] flex items-center justify-center text-xl shrink-0 shadow-[2px_2px_0px_#111111]"
								>
									👥
								</div>
								<div>
									<h4 class="font-display font-black text-sm text-[#111111] leading-tight">
										Wakil Koordinator Acara - Dies Natalis
									</h4>
									<div class="text-xs font-bold text-gray-700">
										SMK Negeri 71 Jakarta
									</div>
									<p class="text-xs text-gray-700 font-medium mt-1 leading-relaxed">
										Mengatur alur jalannya acara, memimpin koordinasi dengan pihak eksternal, serta memastikan seluruh aspek operasional berjalan lancar.
									</p>
								</div>
							</div>
							<span
								class="bg-[#F472B6] border-2 border-[#111111] text-[10px] font-black px-2.5 py-0.5 rounded-full shrink-0 shadow-[1px_1px_0px_#111111]"
							>
								Okt 2025
							</span>
						</div>

						<!-- Item 3: Anggota Aktif GSSI -->
						<div class="flex items-start justify-between gap-3 pt-3.5">
							<div class="flex items-start gap-3">
								<div
									class="size-11 rounded-xl bg-[#C084FC] border-2 border-[#111111] flex items-center justify-center text-xl shrink-0 shadow-[2px_2px_0px_#111111]"
								>
									⭐
								</div>
								<div>
									<h4 class="font-display font-black text-sm text-[#111111] leading-tight">
										Anggota Aktif - GSSI
									</h4>
									<div class="text-xs font-bold text-gray-700">
										Gerakan Siswa Siswi Indonesia
									</div>
									<p class="text-xs text-gray-700 font-medium mt-1 leading-relaxed">
										Berpartisipasi aktif dalam program pengembangan diri, pelatihan kepemimpinan, dan proyek kolaboratif antar siswa se-Indonesia.
									</p>
								</div>
							</div>
							<span
								class="bg-[#F472B6] border-2 border-[#111111] text-[10px] font-black px-2.5 py-0.5 rounded-full shrink-0 shadow-[1px_1px_0px_#111111]"
							>
								2025 - Sekarang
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
