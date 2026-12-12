<script lang="ts">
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

	const domeImages: Record<'code' | 'logic' | 'team' | 'design', string> = {
		code: '/images/skills/v2/dome_1_web.png',
		logic: '/images/skills/v2/dome_2_logic.png',
		team: '/images/skills/v2/dome_3_team.png',
		design: '/images/skills/v2/dome_4_design.png'
	};

	const categoryIcons: Record<'code' | 'logic' | 'team' | 'design', string> = {
		code: '</>',
		logic: '⚙',
		team: '👥',
		design: '🎨'
	};

	const tagIcons: Record<string, string> = {
		Laravel: '🔺',
		SvelteKit: '🧡',
		PHP: '🐘',
		'Tailwind CSS': '🌊',
		'Manual Testing': '🛡️',
		'Test Case & Bug Report': '🐞',
		'Logika Pemrograman': '💻',
		'Programming Logic': '💻',
		Debugging: '🔍',
		Optimasi: '🚀',
		Optimization: '🚀',
		Komunikasi: '💬',
		Communication: '💬',
		'Kerja Sama Tim': '🤝',
		Teamwork: '🤝',
		'Manajemen Waktu': '📅',
		'Time Management': '📅',
		Figma: '🎨',
		'Design System': '🧩',
		Prototyping: '📱'
	};
</script>

<div
	class="skill-card flex flex-col items-center w-full max-w-[250px] justify-between select-none transition-transform duration-300 hover:-translate-y-1 {isActive ? 'z-20' : 'z-10'}"
>
	<!-- ==================== GLASS DOME ASSEMBLY (FROM bagian3.webp) ==================== -->
	<div class="relative flex flex-col items-center w-full">
		<div class="w-[224px] sm:w-[238px] h-[236px] sm:h-[250px] flex items-end justify-center">
			<img
				src={domeImages[iconType]}
				alt={title}
				class="w-full h-full object-contain drop-shadow-[3px_3px_0px_rgba(17,17,17,0.2)]"
				draggable="false"
			/>
		</div>

		<!-- Title Badge Mounted on Pedestal -->
		<div class="-mt-4 z-20 max-w-[238px]">
			<div
				class="bg-[#FFF6E0] text-[#111111] font-display font-black text-[11px] sm:text-xs px-3.5 py-1 rounded-full border-[2.5px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] whitespace-nowrap flex items-center gap-1.5"
			>
				<span class="text-[11px] font-mono font-black text-[#1D5FE8] shrink-0">
					{categoryIcons[iconType]}
				</span>
				<span class="tracking-tight">{title}</span>
			</div>
		</div>
	</div>

	<!-- ==================== SKILLS CHIP BOX ==================== -->
	<div
		class="mt-3.5 sm:mt-4 w-full bg-[#FFF6E0] border-[3.5px] border-[#111111] rounded-2xl p-2.5 sm:p-3 shadow-[4px_4px_0px_#111111] flex flex-col justify-center items-center h-[164px] sm:h-[170px] text-center"
	>
		<div class="flex flex-wrap gap-1.5 justify-center items-center">
			{#each tags as tag, index}
				<span
					class="chip inline-flex items-center gap-1 bg-[#FFD91A] text-[#111111] border-2 border-[#111111] rounded-full px-2.5 py-0.5 text-[11px] sm:text-xs font-black shadow-[1.5px_1.5px_0px_#111111] hover:scale-105 active:scale-95 transition-all cursor-default whitespace-nowrap"
					style="transition-delay: {index * 40}ms;"
				>
					{#if tagIcons[tag]}
						<span class="text-[11px] leading-none">{tagIcons[tag]}</span>
					{/if}
					<span>{tag}</span>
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
