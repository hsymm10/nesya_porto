<script lang="ts">
	import ConveyorBelt from '#lib/components/pop-art/skills/ConveyorBelt.svelte';
	import LanyardCard from '#lib/components/pop-art/hero/LanyardCard.svelte';
	import PopArtSticker from '#lib/components/pop-art/common/PopArtSticker.svelte';
	import { developerConfig } from '#lib/config/developer.js';
</script>

<section
	id="home"
	class="relative bg-[#1D5FE8] text-white pt-8 pb-0 border-b-[3.5px] border-[#111111] overflow-hidden select-none"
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
		FACTORY
	</div>

	<!-- ==================== 2. CORNER CLOUDS & BACKGROUND SVG DECORATIONS ==================== -->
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

	<!-- Right Margin Interactive Cursor Sticker -->
	<div class="absolute top-60 right-6 xl:right-10 hidden xl:block pointer-events-none z-10 -rotate-12" aria-hidden="true">
		<PopArtSticker variant="cursor" class="w-14 h-14" />
	</div>

	<!-- Fluffy Cartoon Cloud (Lower Left above conveyor) -->
	<div class="absolute bottom-11 left-0 pointer-events-none z-10 hidden sm:block">
		<svg class="w-32 h-20 sm:w-40 sm:h-24" viewBox="0 0 120 70" fill="none">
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
		<svg class="w-36 h-22 sm:w-44 sm:h-28" viewBox="0 0 140 80" fill="none">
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

	<!-- ==================== 3. LEFT FACTORY ROBOT ARM & CONTROL CONSOLE ==================== -->
	<div class="absolute left-2 sm:left-4 bottom-11 hidden xl:flex flex-col items-center justify-end pointer-events-none z-20">
		<!-- Robot Arm SVG with Orange-Yellow Claw Clamp -->
		<svg class="w-28 h-auto overflow-visible" viewBox="0 0 110 140" fill="none">
			<!-- Pivot Base on console -->
			<circle cx="25" cy="125" r="11" fill="#1D5FE8" stroke="#111111" stroke-width="3" />
			<circle cx="25" cy="125" r="4.5" fill="#FFD91A" stroke="#111111" stroke-width="2" />

			<!-- Lower Beam -->
			<line x1="25" y1="125" x2="40" y2="65" stroke="#111111" stroke-width="10" stroke-linecap="round" />
			<line x1="25" y1="125" x2="40" y2="65" stroke="#1D5FE8" stroke-width="6" stroke-linecap="round" />
			<!-- Hydraulic piston -->
			<line x1="33" y1="115" x2="44" y2="75" stroke="#111111" stroke-width="3" stroke-linecap="round" />
			<line x1="33" y1="115" x2="44" y2="75" stroke="#FFD91A" stroke-width="1.5" stroke-linecap="round" />

			<!-- Elbow Joint -->
			<circle cx="40" cy="65" r="9" fill="#FFD91A" stroke="#111111" stroke-width="3" />
			<circle cx="40" cy="65" r="3.5" fill="#1D5FE8" stroke="#111111" stroke-width="2" />

			<!-- Upper Beam -->
			<line x1="40" y1="65" x2="78" y2="38" stroke="#111111" stroke-width="8" stroke-linecap="round" />
			<line x1="40" y1="65" x2="78" y2="38" stroke="#1D5FE8" stroke-width="5" stroke-linecap="round" />

			<!-- Wrist & Orange-Yellow Claw Clamp -->
			<circle cx="78" cy="38" r="6" fill="#FFD91A" stroke="#111111" stroke-width="2.5" />
			<rect x="74" y="38" width="8" height="10" rx="1.5" fill="#CBD5E1" stroke="#111111" stroke-width="2" />
			<!-- Clamp Fingers -->
			<path d="M 74 48 Q 62 58 74 68" stroke="#111111" stroke-width="3" fill="none" stroke-linecap="round" />
			<path d="M 82 48 Q 94 58 82 68" stroke="#111111" stroke-width="3" fill="none" stroke-linecap="round" />
			<path d="M 74 48 Q 62 58 74 68" stroke="#FF9800" stroke-width="1.5" fill="none" stroke-linecap="round" />
			<path d="M 82 48 Q 94 58 82 68" stroke="#FF9800" stroke-width="1.5" fill="none" stroke-linecap="round" />
		</svg>

		<!-- Machine Console in Cream & Pink (#FFF6E0 / #F472B6) -->
		<div class="w-26 bg-[#FFF6E0] rounded-2xl border-[3px] border-[#111111] shadow-[3.5px_3.5px_0px_#111111] p-2 flex flex-col gap-1.5 -mt-3 z-10">
			<!-- Blue Screen with </> -->
			<div class="h-11 bg-[#1D5FE8] rounded-xl border-2 border-[#111111] flex items-center justify-center">
				<span class="font-mono font-black text-xs text-white">&lt;/&gt;</span>
			</div>
			<!-- 3 Round Buttons (Red, Blue, Orange) -->
			<div class="flex items-center justify-around py-0.5 bg-white/70 rounded-lg border border-[#111111]">
				<span class="size-2 rounded-full bg-[#EF4444] border border-[#111111]"></span>
				<span class="size-2 rounded-full bg-[#3B82F6] border border-[#111111]"></span>
				<span class="size-2 rounded-full bg-[#F97316] border border-[#111111]"></span>
			</div>
			<!-- Pink Machine Base with Air Vents -->
			<div class="bg-[#F472B6] rounded-lg border border-[#111111] p-1 flex flex-col gap-0.5">
				<div class="h-0.5 bg-[#111111] rounded"></div>
				<div class="h-0.5 bg-[#111111] rounded"></div>
				<div class="h-0.5 bg-[#111111] rounded"></div>
				<div class="h-0.5 bg-[#111111] rounded"></div>
			</div>
		</div>
	</div>

	<!-- ==================== 4. MAIN HERO CONTENT CONTAINER (2 COLUMNS) ==================== -->
	<div class="max-w-[1080px] xl:max-w-[1140px] mx-auto px-4 sm:px-6 pt-6 pb-12 relative z-20">
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
			<!-- ==================== LEFT COLUMN: HERO SIGNBOARD CARD (CREAM) ==================== -->
			<div class="lg:col-span-7 flex flex-col gap-5">
				<!-- Cream Selection Frame Card with 4 Yellow Corner Square Handles -->
				<div class="relative bg-[#FFF6E0] text-[#111111] border-[3.5px] border-[#111111] rounded-2xl p-6 sm:p-7 shadow-[6px_6px_0px_#111111]">
					<!-- 4 Corner Yellow Selection Squares -->
					<div class="absolute -top-2.5 -left-2.5 size-5 bg-[#FFD91A] border-2 border-[#111111] rounded-xs shadow-[1px_1px_0px_#111111]"></div>
					<div class="absolute -top-2.5 -right-2.5 size-5 bg-[#FFD91A] border-2 border-[#111111] rounded-xs shadow-[1px_1px_0px_#111111]"></div>
					<div class="absolute -bottom-2.5 -left-2.5 size-5 bg-[#FFD91A] border-2 border-[#111111] rounded-xs shadow-[1px_1px_0px_#111111]"></div>
					<div class="absolute -bottom-2.5 -right-2.5 size-5 bg-[#FFD91A] border-2 border-[#111111] rounded-xs shadow-[1px_1px_0px_#111111]"></div>

					<!-- CV Top Badge -->
					<div class="inline-flex items-center gap-1.5 bg-[#FFD91A] text-[#111111] font-display font-black text-xs px-3.5 py-1 rounded-md border-2 border-[#111111] shadow-[2px_2px_0px_#111111] mb-3 select-none">
						<span>▲</span>
						<span>Curriculum Vitae</span>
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
							class="font-display font-black italic text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none text-white uppercase"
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
						{developerConfig.description}
					</p>

					<!-- Bottom Status & Location Bar in Navy Pills -->
					<div class="mt-5 pt-3.5 border-t-2 border-[#111111]/20 flex flex-wrap items-center gap-2.5 text-xs font-bold">
						<div class="bg-[#0B1F7A] text-white border-2 border-[#111111] px-3.5 py-1 rounded-full shadow-[2px_2px_0px_#111111] flex items-center gap-1.5">
							<span>Status:</span>
							<span class="text-[#FFD91A] font-black">{developerConfig.status}</span>
						</div>
						<span class="text-[#111111] font-black">•</span>
						<div class="bg-[#0B1F7A] text-white border-2 border-[#111111] px-3.5 py-1 rounded-full shadow-[2px_2px_0px_#111111] flex items-center gap-1.5">
							<span>Location:</span>
							<span class="text-[#3DE8A8] font-black">{developerConfig.location}</span>
						</div>
					</div>
				</div>

				<!-- Quick CTAs below card -->
				<div class="flex flex-wrap items-center gap-3.5">
					<a
						href="#projects"
						class="inline-flex items-center justify-center gap-2 bg-[#FFD91A] text-[#111111] border-[3px] border-[#111111] rounded-full px-6 py-2.5 font-display font-black text-xs sm:text-sm tracking-wider uppercase shadow-[4px_4px_0px_#111111] hover:translate-x-1 hover:translate-y-1 hover:shadow-[1px_1px_0px_#111111] active:translate-x-1.5 active:translate-y-1.5 transition-all cursor-pointer"
					>
						<span>⚡</span>
						<span>LIHAT PROYEK</span>
					</a>
					<a
						href="#contact"
						class="inline-flex items-center justify-center gap-2 bg-[#F472B6] text-[#111111] border-[3px] border-[#111111] rounded-full px-6 py-2.5 font-display font-black text-xs sm:text-sm tracking-wider uppercase shadow-[4px_4px_0px_#111111] hover:translate-x-1 hover:translate-y-1 hover:shadow-[1px_1px_0px_#111111] active:translate-x-1.5 active:translate-y-1.5 transition-all cursor-pointer"
					>
						<span>✉</span>
						<span>HUBUNGI SAYA</span>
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

