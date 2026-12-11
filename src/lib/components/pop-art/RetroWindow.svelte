<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		title = '',
		headerBg = 'bg-[#FFF6E5]',
		borderColor = 'border-[#111111]',
		class: className = '',
		headerClass = '',
		children
	}: {
		title?: string;
		headerBg?: string;
		borderColor?: string;
		class?: string;
		headerClass?: string;
		children?: Snippet;
	} = $props();
</script>

<div
	class="flex flex-col bg-[#FFF6E5] text-[#111111] rounded-2xl border-[2.5px] {borderColor} shadow-[4px_4px_0px_#111111] overflow-hidden transition-all hover:shadow-[6px_6px_0px_#111111] {className}"
>
	<!-- Window Titlebar -->
	<div
		class="flex items-center justify-between px-3.5 py-2.5 border-b-[2.5px] {borderColor} {headerBg} {headerClass}"
	>
		<div class="flex items-center gap-1.5">
			<span class="size-2.5 rounded-full border border-[#111111] bg-[#FF5F56] inline-block"></span>
			<span class="size-2.5 rounded-full border border-[#111111] bg-[#FFBD2E] inline-block"></span>
			<span class="size-2.5 rounded-full border border-[#111111] bg-[#27C93F] inline-block"></span>
		</div>
		{#if title}
			<span class="text-xs font-display font-extrabold tracking-tight px-2 truncate max-w-[220px] text-[#111111]">
				{title}
			</span>
		{/if}
		<div class="w-10 flex justify-end items-center gap-1.5 opacity-60">
			<span class="w-2.5 h-0.5 bg-[#111111] inline-block"></span>
			<span class="size-2 border border-[#111111] inline-block"></span>
			<span class="size-2 border border-[#111111] inline-block"></span>
		</div>
	</div>

	<!-- Window Body -->
	<div class="p-4 md:p-5 flex-1">
		{@render children?.()}
	</div>
</div>

