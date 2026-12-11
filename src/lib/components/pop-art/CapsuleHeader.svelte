<script lang="ts">
	let {
		title,
		class: className = '',
		color = '#FFD928'
	}: {
		title: string;
		class?: string;
		color?: string;
	} = $props();
</script>

<div class="flex items-center justify-center my-6 {className}">
	<div
		class="inline-flex items-center gap-2.5 text-[#111111] font-display font-black text-sm md:text-base px-6 py-2 rounded-full border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] tracking-wider uppercase select-none transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]"
		style="background-color: {color};"
	>
		<span class="text-xs">◀</span>
		<span>{title}</span>
		<span class="text-xs">▶</span>
	</div>
</div>

