<script lang="ts">
	import GooglyEyes from '#lib/components/pop-art/skills/GooglyEyes.svelte';

	interface Props {
		title: string;
		subtitle: string;
		pillBg?: string; // default #FFD91A
		textColor?: string; // default #111111
		shadowColor?: string; // default #111111
		isBubble?: boolean; // if true, render with speech bubble tail (like Featured Projects)
		hasRivets?: boolean; // decorative rivets at left & right edges
	}

	let {
		title,
		subtitle,
		pillBg = '#FFD91A',
		textColor = '#111111',
		shadowColor = '#111111',
		isBubble = false,
		hasRivets = true
	}: Props = $props();
</script>

<div class="flex flex-col items-center justify-center relative select-none">
	<!-- Googly Eyes Centered on Top -->
	<GooglyEyes />

	<!-- Header Pill with Comic Rays -->
	<div class="relative flex items-center justify-center -mt-1">
		<!-- Left Comic Burst Rays -->
		<div class="hidden sm:flex flex-col items-end gap-1.5 mr-3 pointer-events-none">
			<div class="w-6 h-1 bg-[#111111] rounded-full rotate-[-25deg] origin-right"></div>
			<div class="w-8 h-1.5 bg-[#111111] rounded-full"></div>
			<div class="w-6 h-1 bg-[#111111] rounded-full rotate-[25deg] origin-right"></div>
		</div>

		<!-- Main Pill / Bubble Container -->
		<div class="relative">
			<div
				class="relative z-10 px-6 sm:px-10 py-2 sm:py-2.5 rounded-full border-[3.5px] border-[#111111] flex items-center gap-3 transition-transform hover:scale-[1.02]"
				style="background-color: {pillBg}; box-shadow: 4px 4px 0px {shadowColor};"
			>
				{#if hasRivets && !isBubble}
					<!-- Left Screw / Rivet -->
					<div class="size-3.5 rounded-full bg-[#111111]/20 border-[1.5px] border-[#111111] flex items-center justify-center shrink-0">
						<div class="w-2 h-0.5 bg-[#111111]"></div>
					</div>
				{/if}

				<!-- Title Text -->
				<h2
					class="font-display font-black text-xl sm:text-2xl md:text-3xl tracking-wide uppercase leading-none"
					style="color: {textColor};"
				>
					{title}
				</h2>

				{#if hasRivets && !isBubble}
					<!-- Right Screw / Rivet -->
					<div class="size-3.5 rounded-full bg-[#111111]/20 border-[1.5px] border-[#111111] flex items-center justify-center shrink-0">
						<div class="w-2 h-0.5 bg-[#111111]"></div>
					</div>
				{/if}
			</div>

			{#if isBubble}
				<!-- Speech Bubble Pointer Tail at Bottom -->
				<div
					class="absolute -bottom-2.5 left-12 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[12px] z-20 pointer-events-none drop-shadow-[2px_2px_0px_#111111]"
					style="border-t-color: {pillBg};"
				></div>
			{/if}
		</div>

		<!-- Right Comic Burst Rays -->
		<div class="hidden sm:flex flex-col items-start gap-1.5 ml-3 pointer-events-none">
			<div class="w-6 h-1 bg-[#111111] rounded-full rotate-[25deg] origin-left"></div>
			<div class="w-8 h-1.5 bg-[#111111] rounded-full"></div>
			<div class="w-6 h-1 bg-[#111111] rounded-full rotate-[-25deg] origin-left"></div>
		</div>
	</div>

	<!-- Subtitle Cream Pill -->
	<div class="mt-2.5 z-10">
		<div
			class="bg-[#FFF6E0] border-[2px] border-[#111111] px-4 py-1 rounded-full shadow-[2px_2px_0px_#111111] text-xs sm:text-sm font-black text-[#111111] flex items-center gap-1.5"
		>
			<span>{subtitle}</span>
		</div>
	</div>
</div>

