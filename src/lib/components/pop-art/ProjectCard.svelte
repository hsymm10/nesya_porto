<script lang="ts">
	let {
		title,
		description,
		tags,
		thumbnailBg = 'bg-[#1261F3]',
		bannerType = 'uic',
		onSelect
	}: {
		title: string;
		description: string;
		tags: string[];
		thumbnailBg?: string;
		bannerType?: 'uic' | 'presensi' | 'linkku' | 'fitlog';
		onSelect?: () => void;
	} = $props();
</script>

<div
	class="flex flex-col bg-[#FFF6E5] text-[#111111] rounded-2xl border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] overflow-hidden transition-all hover:-translate-y-1.5 hover:shadow-[6px_6px_0px_#111111] group"
>
	<!-- Retro Software Window Bar (Pop Pink #F36DAF Header) -->
	<div
		class="flex items-center justify-between px-3.5 py-2 border-b-[2.5px] border-[#111111] bg-[#F36DAF]"
	>
		<div class="flex items-center gap-1.5">
			<span class="size-2.5 rounded-full border border-[#111111] bg-[#FF5F56] inline-block"></span>
			<span class="size-2.5 rounded-full border border-[#111111] bg-[#FFBD2E] inline-block"></span>
			<span class="size-2.5 rounded-full border border-[#111111] bg-[#27C93F] inline-block"></span>
		</div>
		<span class="text-xs font-display font-black tracking-tight text-[#111111] truncate max-w-[140px]">
			{title}.exe
		</span>
		<div class="w-6 flex justify-end">
			<span class="size-2 border border-[#111111] inline-block opacity-40"></span>
		</div>
	</div>

	<!-- Project Preview Banner / Thumbnail -->
	<div
		class="h-28 {thumbnailBg} border-b-[2.5px] border-[#111111] p-3 flex items-center justify-center relative overflow-hidden"
	>
		<!-- Graphic Screen Content -->
		{#if bannerType === 'uic'}
			<div
				class="w-full h-full bg-[#1E1B4B] rounded-lg border-2 border-[#111111] flex items-center justify-center gap-2 p-2 shadow-[2px_2px_0px_#111111] group-hover:scale-105 transition-transform"
			>
				<span class="text-xl">📖</span>
				<span class="font-black text-white text-sm tracking-wider font-mono">UIC PRESS</span>
			</div>
		{:else if bannerType === 'presensi'}
			<div
				class="w-full h-full bg-[#064E3B] rounded-lg border-2 border-[#111111] flex items-center justify-center gap-2 p-2 shadow-[2px_2px_0px_#111111] group-hover:scale-105 transition-transform"
			>
				<span class="text-xl">📲</span>
				<span class="font-black text-white text-sm tracking-wider font-mono">E-Presensi</span>
				<span class="text-base">🏁</span>
			</div>
		{:else if bannerType === 'linkku'}
			<div
				class="w-full h-full bg-[#312E81] rounded-lg border-2 border-[#111111] flex items-center justify-center gap-2 p-2 shadow-[2px_2px_0px_#111111] group-hover:scale-105 transition-transform"
			>
				<span class="text-xl">🔗</span>
				<span class="font-black text-white text-sm tracking-wider font-mono">LinkKu</span>
			</div>
		{:else if bannerType === 'fitlog'}
			<div
				class="w-full h-full bg-[#38BDF8] rounded-lg border-2 border-[#111111] flex flex-col justify-between p-2 shadow-[2px_2px_0px_#111111] relative overflow-hidden group-hover:scale-105 transition-transform"
			>
				<div class="text-right text-xs font-mono font-black text-[#111111]">🏃 FITLOG</div>
				<!-- 8-bit floor and trees -->
				<div class="h-4 bg-[#43D9A0] border-t-2 border-[#111111] -mx-2 -mb-2 flex items-center justify-around">
					<span class="text-[10px]">🌳</span>
					<span class="text-[10px]">🏃</span>
					<span class="text-[10px]">🌳</span>
				</div>
			</div>
		{/if}
	</div>

	<!-- Card Body -->
	<div class="p-4 flex flex-col flex-1 justify-between gap-3 bg-[#FFF6E5]">
		<div>
			<h4 class="font-display font-black text-base text-[#111111] leading-snug">
				{title}
			</h4>
			<p class="text-xs font-medium text-gray-700 leading-relaxed mt-1">
				{description}
			</p>
		</div>

		<!-- Footer Area: Tags & Action Button -->
		<div class="flex flex-col gap-2.5 pt-2 border-t-2 border-[#111111]/10">
			<!-- Tags -->
			<div class="flex flex-wrap gap-1">
				{#each tags as tag}
					<span
						class="bg-white text-[#111111] border border-[#111111] rounded-md px-2 py-0.5 text-[10px] font-black shadow-[1px_1px_0px_#111111]"
					>
						{tag}
					</span>
				{/each}
			</div>

			<!-- Launch / Detail Trigger -->
			<button
				type="button"
				onclick={onSelect}
				class="w-full inline-flex items-center justify-center gap-1.5 bg-[#FFD928] text-[#111111] font-display font-black text-xs py-1.5 rounded-lg border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#111111] active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111] transition-all cursor-pointer"
			>
				<span>🚀</span>
				<span>LIHAT DETAIL</span>
			</button>
		</div>
	</div>
</div>

