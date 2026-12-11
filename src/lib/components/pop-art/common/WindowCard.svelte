<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		titleBarBg?: string; // default #F472B6
		icon?: string; // optional icon before title
		class?: string;
		bodyClass?: string;
		children?: Snippet;
	}

	let {
		title,
		titleBarBg = '#F472B6',
		icon = '',
		class: className = '',
		bodyClass = '',
		children
	}: Props = $props();
</script>

<div
	class="bg-[#FFF6E0] rounded-2xl border-[3.5px] border-[#111111] shadow-[5px_5px_0px_#111111] flex flex-col overflow-hidden transition-all duration-200 {className}"
>
	<!-- Title Bar -->
	<div
		class="px-3.5 py-2 border-b-[3px] border-[#111111] flex items-center justify-between select-none relative z-10 shrink-0"
		style="background-color: {titleBarBg};"
	>
		<!-- 3 Traffic Light Dots -->
		<div class="flex items-center gap-1.5 shrink-0">
			<div class="size-2.5 sm:size-3 rounded-full bg-[#FF5F56] border-[1.5px] border-[#111111]"></div>
			<div class="size-2.5 sm:size-3 rounded-full bg-[#FFBD2E] border-[1.5px] border-[#111111]"></div>
			<div class="size-2.5 sm:size-3 rounded-full bg-[#27C93F] border-[1.5px] border-[#111111]"></div>
		</div>

		<!-- Window Title -->
		<div class="flex items-center gap-1.5 px-2 truncate">
			{#if icon}
				<span class="text-xs">{icon}</span>
			{/if}
			<span class="font-mono font-black text-xs sm:text-xs text-[#111111] tracking-tight truncate">
				{title}
			</span>
		</div>

		<!-- Window Controls Icons (Minimize, Maximize, Close) -->
		<div class="flex items-center gap-1.5 text-[#111111] text-[10px] font-mono font-black shrink-0">
			<span class="cursor-pointer hover:opacity-75">_</span>
			<span class="cursor-pointer hover:opacity-75">□</span>
			<span class="cursor-pointer hover:opacity-75">✕</span>
		</div>
	</div>

	<!-- Window Body -->
	<div class="p-4 sm:p-5 flex-1 flex flex-col {bodyClass}">
		{@render children?.()}
	</div>
</div>

