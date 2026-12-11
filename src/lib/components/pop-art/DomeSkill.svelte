<script lang="ts">
	import WebDevIllustration from './skills/WebDevIllustration.svelte';
	import UiUxIllustration from './skills/UiUxIllustration.svelte';
	import ProblemSolvingIllustration from './skills/ProblemSolvingIllustration.svelte';
	import SoftSkillsIllustration from './skills/SoftSkillsIllustration.svelte';

	let {
		title,
		tags,
		iconType = 'code',
		isActive = false
	}: {
		title: string;
		tags: string[];
		iconType: 'code' | 'design' | 'logic' | 'team';
		isActive?: boolean;
	} = $props();
</script>

<div
	class="skill-card flex flex-col items-center w-full max-w-[245px] sm:max-w-[250px] justify-between select-none transition-transform duration-300 hover:-translate-y-1 {isActive ? 'z-20' : 'z-10'}"
>
	<!-- ==================== GLASS DOME ASSEMBLY ==================== -->
	<div class="relative flex flex-col items-center w-full">
		<!-- Transparent Glass Dome (Generous arch, ~80% of card width) -->
		<div
			class="relative w-[185px] sm:w-[195px] h-[180px] sm:h-[190px] rounded-t-full border-[3.5px] border-[#111111] bg-gradient-to-b from-white/25 via-white/5 to-transparent flex items-end justify-center overflow-hidden"
		>
			<!-- Dome Glass Curved Gloss Highlight (Left Edge Reflection) -->
			<div
				class="absolute top-4 left-3 w-3 h-24 rounded-full bg-white/60 -rotate-12 pointer-events-none"
			></div>
			<!-- Sparkle Glint Dot (Upper Left) -->
			<div class="absolute top-5 left-8 size-2 rounded-full bg-white pointer-events-none shadow-[0_0_4px_white]"></div>

			<!-- Secondary Rim Reflection (Right Edge) -->
			<div
				class="absolute top-8 right-2.5 w-1.5 h-16 rounded-full bg-white/30 rotate-12 pointer-events-none"
			></div>

			<!-- Rich Illustration Inside Dome (Sitting firmly on Pedestal Surface, ~65-70% width) -->
			<div
				class="z-10 w-full flex items-end justify-center pb-0.5 transform transition-transform duration-300 group-hover:scale-105"
			>
				{#if iconType === 'code'}
					<div class="w-32 h-26 sm:w-34 sm:h-28 flex items-end justify-center">
						<WebDevIllustration />
					</div>
				{:else if iconType === 'design'}
					<div class="w-32 h-26 sm:w-34 sm:h-28 flex items-end justify-center">
						<UiUxIllustration />
					</div>
				{:else if iconType === 'logic'}
					<div class="w-32 h-26 sm:w-34 sm:h-28 flex items-end justify-center">
						<ProblemSolvingIllustration />
					</div>
				{:else if iconType === 'team'}
					<div class="w-32 h-26 sm:w-34 sm:h-28 flex items-end justify-center">
						<SoftSkillsIllustration />
					</div>
				{/if}
			</div>
		</div>

		<!-- Dome Pedestal Base (Electric Blue #1D5FE8, Wider than Dome ~1.15x, ~90% card width) -->
		<div
			class="w-[215px] sm:w-[225px] h-7 sm:h-8 rounded-b-xl border-[3.5px] border-t-0 border-[#111111] bg-[#1D5FE8] shadow-[3.5px_3.5px_0px_#111111] flex flex-col items-center justify-between relative overflow-hidden"
		>
			<!-- Light Cyan Rim Surface where glass dome rests -->
			<div class="w-full h-2 bg-[#38BDF8] border-b-2 border-[#111111]"></div>

			<!-- Center Green Indicator LED -->
			<div class="mb-1 size-2 rounded-full bg-[#22C55E] border border-[#111111] shadow-[0_0_3px_#22C55E]"></div>
		</div>

		<!-- Title Badge Mounted on Pedestal with Golden Screws -->
		<div class="-mt-3 z-20">
			<div
				class="bg-[#FFF6E0] text-[#111111] font-display font-black text-xs sm:text-[13px] px-4 py-1 rounded-full border-[2.5px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] whitespace-nowrap flex items-center gap-2"
			>
				<!-- Left Golden Screw (SVG circle with diagonal slot) -->
				<svg class="size-3 text-[#111111] shrink-0" viewBox="0 0 12 12" fill="none">
					<circle cx="6" cy="6" r="5" fill="#FFD91A" stroke="#111111" stroke-width="1.5" />
					<line x1="3" y1="9" x2="9" y2="3" stroke="#111111" stroke-width="1.5" stroke-linecap="round" />
				</svg>

				<span class="tracking-tight">{title}</span>

				<!-- Right Golden Screw (SVG circle with diagonal slot) -->
				<svg class="size-3 text-[#111111] shrink-0" viewBox="0 0 12 12" fill="none">
					<circle cx="6" cy="6" r="5" fill="#FFD91A" stroke="#111111" stroke-width="1.5" />
					<line x1="3" y1="9" x2="9" y2="3" stroke="#111111" stroke-width="1.5" stroke-linecap="round" />
				</svg>
			</div>
		</div>
	</div>

	<!-- ==================== SKILLS CHIP BOX ==================== -->
	<!-- Solid Cream (#FFF6E0) on ALL cards, UNIFORM fixed height for exact alignment -->
	<div
		class="mt-4 sm:mt-5 w-full bg-[#FFF6E0] border-[3.5px] border-[#111111] rounded-2xl p-2.5 sm:p-3 shadow-[4px_4px_0px_#111111] flex flex-col justify-center items-center h-[128px] sm:h-[132px] text-center"
	>
		<div class="flex flex-wrap gap-1.5 sm:gap-2 justify-center items-center">
			{#each tags as tag, index}
				<span
					class="chip inline-block bg-[#FFD91A] text-[#111111] border-2 border-[#111111] rounded-full px-2.5 sm:px-3 py-1 text-xs sm:text-[13px] font-black shadow-[1.5px_1.5px_0px_#111111] hover:scale-105 active:scale-95 transition-all cursor-default whitespace-nowrap"
					style="transition-delay: {index * 40}ms;"
				>
					{tag}
				</span>
			{/each}
		</div>
	</div>
</div>

<style>
	.skill-card {
		transform-origin: center center;
	}
</style>
