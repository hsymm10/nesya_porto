<script lang="ts">
	import HazardStripe from '#lib/components/pop-art/common/HazardStripe.svelte';
	import SectionHeader from '#lib/components/pop-art/common/SectionHeader.svelte';
	import WindowCard from '#lib/components/pop-art/common/WindowCard.svelte';
	import ConveyorBelt from '#lib/components/pop-art/skills/ConveyorBelt.svelte';
	import FactoryChimney from '#lib/components/pop-art/skills/FactoryChimney.svelte';
	import PopArtSticker from '#lib/components/pop-art/common/PopArtSticker.svelte';
	import type { ProjectData } from '#lib/components/pop-art/ProjectModal.svelte';

	interface Props {
		projects: ProjectData[];
		onSelectProject: (p: ProjectData) => void;
	}

	let { projects, onSelectProject }: Props = $props();
</script>

<section
	id="projects"
	class="relative bg-[#FFD91A] text-[#111111] border-b-[3.5px] border-[#111111] overflow-hidden select-none"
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

	<!-- Left Pop Burst Star (Pink #F472B6) -->
	<div class="absolute top-20 left-12 hidden md:block pointer-events-none z-10">
		<svg class="w-14 h-14 text-[#F472B6] drop-shadow-[2.5px_2.5px_0px_#111111]" viewBox="0 0 100 100" fill="currentColor">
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

	<!-- Outer Margin Pop-Art Stickers (Squiggle Left & Cursor Right) -->
	<div class="absolute top-44 left-4 xl:left-8 hidden xl:block pointer-events-none z-10 -rotate-12" aria-hidden="true">
		<PopArtSticker variant="squiggle" class="w-20 h-9" />
	</div>
	<div class="absolute top-44 right-6 xl:right-10 hidden xl:block pointer-events-none z-10 rotate-12" aria-hidden="true">
		<PopArtSticker variant="cursor" class="w-13 h-13" />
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

	<!-- LEFT FACTORY ROBOT ARM (Resting directly on conveyor) -->
	<div class="absolute left-2 sm:left-4 bottom-11 hidden xl:flex flex-col items-center justify-end pointer-events-none z-20">
		<svg class="w-24 h-auto overflow-visible" viewBox="0 0 100 130" fill="none">
			<circle cx="20" cy="115" r="10" fill="#1D5FE8" stroke="#111111" stroke-width="2.5" />
			<line x1="20" y1="115" x2="35" y2="60" stroke="#111111" stroke-width="8" stroke-linecap="round" />
			<line x1="20" y1="115" x2="35" y2="60" stroke="#1D5FE8" stroke-width="5" stroke-linecap="round" />
			<circle cx="35" cy="60" r="8" fill="#FFD91A" stroke="#111111" stroke-width="2.5" />
			<line x1="35" y1="60" x2="70" y2="35" stroke="#111111" stroke-width="7" stroke-linecap="round" />
			<line x1="35" y1="60" x2="70" y2="35" stroke="#1D5FE8" stroke-width="4" stroke-linecap="round" />
			<!-- Pink Gripper Clamp -->
			<circle cx="70" cy="35" r="5" fill="#F472B6" stroke="#111111" stroke-width="2" />
			<path d="M 68 40 Q 58 52 70 60" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
			<path d="M 74 40 Q 84 52 72 60" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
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
			<div class="flex flex-col gap-0.5 px-2">
				<div class="h-0.5 bg-[#111111]/30 rounded"></div>
				<div class="h-0.5 bg-[#111111]/30 rounded"></div>
				<div class="h-0.5 bg-[#111111]/30 rounded"></div>
			</div>
		</div>
	</div>

	<!-- RIGHT FACTORY CHIMNEY & PIXEL HEART (Resting directly on conveyor) -->
	<div class="absolute right-2 sm:right-4 bottom-11 hidden xl:flex flex-col items-center justify-end pointer-events-none z-20">
		<FactoryChimney />
	</div>

	<!-- Section Container -->
	<div class="max-w-[1080px] xl:max-w-[1140px] mx-auto px-4 sm:px-6 pt-8 pb-12 relative z-20">
		<!-- Section Header (Pink Speech Bubble Style) -->
		<SectionHeader
			title="FEATURED PROJECTS"
			subtitle="A Collection of My Best Works! 💻✨"
			pillBg="#F472B6"
			textColor="#111111"
			isBubble={true}
			hasRivets={false}
		/>

		<!-- 4 Project Cards Grid (1 col mobile, 2 col tablet, 4 col desktop) -->
		<div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch relative">
			<!-- CARD 1: UIC PRESS -->
			{#if projects[0]}
				<WindowCard
					title="{projects[0].title}.exe"
					titleBarBg="#F472B6"
					class="h-full hover:-translate-y-1.5 hover:shadow-[7px_7px_0px_#111111] transition-all"
					bodyClass="p-3.5 flex flex-col justify-between gap-3"
				>
					<!-- Preview Mockup Screen: Dark Navy Laptop -->
					<div class="h-32 bg-[#1E1B4B] rounded-xl border-2 border-[#111111] p-2.5 flex flex-col items-center justify-center relative overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
						<!-- Laptop Screen Graphic -->
						<div class="w-32 h-20 bg-[#0F172A] rounded border-[1.5px] border-[#111111] flex flex-col items-center justify-center gap-1 relative shadow-[0_2px_0px_#111111]">
							<div class="flex items-center gap-1 text-white font-mono font-black text-[11px] tracking-wider">
								<span class="text-[#F472B6] text-xs">📖</span>
								<span>UIC</span>
							</div>
							<span class="text-white/90 font-mono font-bold text-[9px] tracking-widest">PRESS</span>
						</div>
						<!-- Laptop Base -->
						<div class="w-36 h-2 bg-[#E2E8F0] rounded-b border-[1.5px] border-[#111111] -mt-0.5"></div>
						<!-- Decorative Book Stack on side -->
						<div class="absolute bottom-2 left-2 flex flex-col -space-y-0.5">
							<div class="w-6 h-1.5 bg-[#FFD91A] rounded-xs border border-[#111111]"></div>
							<div class="w-7 h-1.5 bg-[#F472B6] rounded-xs border border-[#111111]"></div>
						</div>
					</div>

					<!-- Content -->
					<div class="flex flex-col gap-1.5">
						<h3 class="font-display font-black text-base text-[#111111] leading-tight">
							{projects[0].title}
						</h3>
						<p class="text-xs text-gray-700 font-medium leading-relaxed">
							{projects[0].description}
						</p>
					</div>

					<!-- Tags -->
					<div class="flex flex-wrap gap-1.5">
						{#each projects[0].tags as tag}
							<span
								class="bg-[#FFF6E0] text-[#111111] font-bold text-[10px] px-2 py-0.5 rounded-full border-[1.5px] border-[#111111] shadow-[1px_1px_0px_#111111]"
							>
								{tag}
							</span>
						{/each}
					</div>

					<!-- Button -->
					<button
						onclick={() => onSelectProject(projects[0])}
						class="w-full bg-[#FFD91A] hover:bg-[#FFE047] active:translate-y-0.5 text-[#111111] font-display font-black text-xs py-2 rounded-xl border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
					>
						<span>↗</span>
						<span>LIHAT DETAIL</span>
					</button>
				</WindowCard>
			{/if}

			<!-- CARD 2: E-PRESENSI SEKOLAH -->
			{#if projects[1]}
				<WindowCard
					title="{projects[1].title}.exe"
					titleBarBg="#F472B6"
					class="h-full hover:-translate-y-1.5 hover:shadow-[7px_7px_0px_#111111] transition-all"
					bodyClass="p-3.5 flex flex-col justify-between gap-3"
				>
					<!-- Preview Mockup Screen: Green Dashboard -->
					<div class="h-32 bg-[#064E3B] rounded-xl border-2 border-[#111111] p-2.5 flex items-center justify-center relative overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
						<!-- Browser Graphic Window -->
						<div class="w-full h-24 bg-[#0B2E21] rounded-lg border-[1.5px] border-[#111111] p-2 flex flex-col justify-between">
							<div class="flex items-center gap-1">
								<span class="size-1.5 rounded-full bg-[#FF5F56]"></span>
								<span class="size-1.5 rounded-full bg-[#FFBD2E]"></span>
								<span class="size-1.5 rounded-full bg-[#27C93F]"></span>
							</div>
							<div class="flex items-center justify-between">
								<div class="flex flex-col gap-0.5">
									<div class="text-white font-mono font-bold text-[10px] flex items-center gap-1">
										<span class="text-[#3DE8A8]">📱</span>
										<span>E-Presensi</span>
									</div>
									<span class="text-white/70 font-mono text-[8px]">Sekolah</span>
									<div class="w-14 h-2 bg-[#3DE8A8]/30 rounded-xs mt-1 border border-[#3DE8A8]/50"></div>
								</div>
								<!-- Calendar Icon -->
								<div class="w-8 h-8 bg-white rounded border border-[#111111] flex flex-col items-center justify-center shadow-[1px_1px_0px_#111111]">
									<div class="w-full h-2.5 bg-[#EF4444] rounded-t flex items-center justify-around px-0.5">
										<span class="size-0.5 bg-white rounded-full"></span>
										<span class="size-0.5 bg-white rounded-full"></span>
									</div>
									<span class="text-[9px] font-black text-[#111111]">📅</span>
								</div>
							</div>
						</div>
					</div>

					<!-- Content -->
					<div class="flex flex-col gap-1.5">
						<h3 class="font-display font-black text-base text-[#111111] leading-tight">
							{projects[1].title}
						</h3>
						<p class="text-xs text-gray-700 font-medium leading-relaxed">
							{projects[1].description}
						</p>
					</div>

					<!-- Tags -->
					<div class="flex flex-wrap gap-1.5">
						{#each projects[1].tags as tag}
							<span
								class="bg-[#FFF6E0] text-[#111111] font-bold text-[10px] px-2 py-0.5 rounded-full border-[1.5px] border-[#111111] shadow-[1px_1px_0px_#111111]"
							>
								{tag}
							</span>
						{/each}
					</div>

					<!-- Button -->
					<button
						onclick={() => onSelectProject(projects[1])}
						class="w-full bg-[#FFD91A] hover:bg-[#FFE047] active:translate-y-0.5 text-[#111111] font-display font-black text-xs py-2 rounded-xl border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
					>
						<span>↗</span>
						<span>LIHAT DETAIL</span>
					</button>
				</WindowCard>
			{/if}

			<!-- CARD 3: LINKKU -->
			{#if projects[2]}
				<WindowCard
					title="{projects[2].title}.exe"
					titleBarBg="#F472B6"
					class="h-full hover:-translate-y-1.5 hover:shadow-[7px_7px_0px_#111111] transition-all"
					bodyClass="p-3.5 flex flex-col justify-between gap-3"
				>
					<!-- Preview Mockup Screen: Purple Retro Window -->
					<div class="h-32 bg-[#312E81] rounded-xl border-2 border-[#111111] p-2.5 flex items-center justify-center relative overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
						<div class="w-full h-24 bg-[#1E1B4B] rounded-lg border-[1.5px] border-[#111111] p-2 flex flex-col justify-between relative">
							<div class="flex items-center gap-1 bg-[#F472B6]/30 px-1 py-0.5 rounded -mx-1 -mt-1 border-b border-[#111111]/40">
								<span class="size-1.5 rounded-full bg-[#FF5F56]"></span>
								<span class="size-1.5 rounded-full bg-[#FFBD2E]"></span>
								<span class="size-1.5 rounded-full bg-[#27C93F]"></span>
							</div>

							<div class="my-auto flex items-center justify-center">
								<div class="bg-[#1D5FE8] text-white font-mono font-black text-xs px-3 py-1 rounded-lg border border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center gap-1.5">
									<span>🔗</span>
									<span>LinkKu</span>
								</div>
							</div>

							<div class="absolute bottom-2 right-4 text-sm drop-shadow-[1px_1px_0px_#111111]">
								👆
							</div>
						</div>
					</div>

					<!-- Content -->
					<div class="flex flex-col gap-1.5">
						<h3 class="font-display font-black text-base text-[#111111] leading-tight">
							{projects[2].title}
						</h3>
						<p class="text-xs text-gray-700 font-medium leading-relaxed">
							{projects[2].description}
						</p>
					</div>

					<!-- Tags -->
					<div class="flex flex-wrap gap-1.5">
						{#each projects[2].tags as tag}
							<span
								class="bg-[#FFF6E0] text-[#111111] font-bold text-[10px] px-2 py-0.5 rounded-full border-[1.5px] border-[#111111] shadow-[1px_1px_0px_#111111]"
							>
								{tag}
							</span>
						{/each}
					</div>

					<!-- Button -->
					<button
						onclick={() => onSelectProject(projects[2])}
						class="w-full bg-[#FFD91A] hover:bg-[#FFE047] active:translate-y-0.5 text-[#111111] font-display font-black text-xs py-2 rounded-xl border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
					>
						<span>↗</span>
						<span>LIHAT DETAIL</span>
					</button>
				</WindowCard>
			{/if}

			<!-- CARD 4: FITLOG -->
			{#if projects[3]}
				<WindowCard
					title="{projects[3].title}.exe"
					titleBarBg="#F472B6"
					class="h-full hover:-translate-y-1.5 hover:shadow-[7px_7px_0px_#111111] transition-all"
					bodyClass="p-3.5 flex flex-col justify-between gap-3"
				>
					<!-- Preview Mockup Screen: Cyan Dashboard with Fitness Graphics -->
					<div class="h-32 bg-[#38BDF8] rounded-xl border-2 border-[#111111] p-2.5 flex items-center justify-center relative overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
						<div class="w-full h-24 bg-[#0284C7] rounded-lg border-[1.5px] border-[#111111] p-1.5 flex flex-col justify-between relative">
							<div class="flex items-center justify-between">
								<span class="text-xs">🏋️</span>
								<span class="font-display font-black text-white text-[11px] tracking-wide">FITLOG</span>
								<span class="text-xs">💖</span>
							</div>

							<div class="flex items-end justify-between px-1">
								<svg class="w-14 h-6 text-[#F472B6]" viewBox="0 0 60 20" fill="none">
									<path d="M 0 10 H 15 L 20 2 L 25 18 L 30 6 L 35 14 L 40 10 H 60" stroke="#FFD91A" stroke-width="2" stroke-linecap="round" />
								</svg>
								<div class="flex items-end gap-1 h-6">
									<div class="w-1.5 h-3 bg-white rounded-xs"></div>
									<div class="w-1.5 h-5 bg-[#FFD91A] rounded-xs"></div>
									<div class="w-1.5 h-4 bg-[#43D9A0] rounded-xs"></div>
								</div>
							</div>
						</div>
					</div>

					<!-- Content -->
					<div class="flex flex-col gap-1.5">
						<h3 class="font-display font-black text-base text-[#111111] leading-tight">
							{projects[3].title}
						</h3>
						<p class="text-xs text-gray-700 font-medium leading-relaxed">
							{projects[3].description}
						</p>
					</div>

					<!-- Tags -->
					<div class="flex flex-wrap gap-1.5">
						{#each projects[3].tags as tag}
							<span
								class="bg-[#FFF6E0] text-[#111111] font-bold text-[10px] px-2 py-0.5 rounded-full border-[1.5px] border-[#111111] shadow-[1px_1px_0px_#111111]"
							>
								{tag}
							</span>
						{/each}
					</div>

					<!-- Button -->
					<button
						onclick={() => onSelectProject(projects[3])}
						class="w-full bg-[#FFD91A] hover:bg-[#FFE047] active:translate-y-0.5 text-[#111111] font-display font-black text-xs py-2 rounded-xl border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
					>
						<span>↗</span>
						<span>LIHAT DETAIL</span>
					</button>
				</WindowCard>
			{/if}
		</div>
	</div>

	<!-- Bottom Conveyor Belt -->
	<ConveyorBelt />
</section>
