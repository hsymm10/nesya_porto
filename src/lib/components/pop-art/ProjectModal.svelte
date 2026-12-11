<script lang="ts">
	export interface ProjectData {
		title: string;
		description: string;
		fullDescription: string;
		tags: string[];
		features: string[];
		bannerType: 'uic' | 'presensi' | 'linkku' | 'fitlog';
		thumbnailBg: string;
		link?: string;
		github?: string;
	}

	let {
		project,
		isOpen,
		onClose
	}: {
		project: ProjectData | null;
		isOpen: boolean;
		onClose: () => void;
	} = $props();

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') onClose();
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if isOpen && project}
	<div
		class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
		onclick={(e) => {
			if (e.target === e.currentTarget) onClose();
		}}
		onkeydown={handleKeydown}
		role="dialog"
		aria-modal="true"
		tabindex="-1"
	>
		<!-- Modal Window Box -->
		<div
			class="bg-[#FFF6E5] text-[#111111] rounded-2xl border-[3.5px] border-[#111111] shadow-[8px_8px_0px_#111111] max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-150"
		>
			<!-- Window Header Bar (Pop Pink #F36DAF) -->
			<div
				class="flex items-center justify-between px-4 py-3 bg-[#F36DAF] border-b-[2.5px] border-[#111111]"
			>
				<div class="flex items-center gap-1.5">
					<span class="size-3 rounded-full border border-[#111111] bg-[#FF5F56] inline-block"></span>
					<span class="size-3 rounded-full border border-[#111111] bg-[#FFBD2E] inline-block"></span>
					<span class="size-3 rounded-full border border-[#111111] bg-[#27C93F] inline-block"></span>
				</div>
				<span class="font-display font-black text-xs md:text-sm tracking-wider uppercase text-[#111111]">
					{project.title}.exe
				</span>
				<button
					onclick={onClose}
					class="size-6 rounded-md bg-[#FFF6E5] border border-[#111111] flex items-center justify-center text-xs font-black shadow-[1px_1px_0px_#111111] hover:bg-[#FF5F56] hover:text-white transition-colors cursor-pointer"
					aria-label="Close modal"
				>
					✕
				</button>
			</div>

			<!-- Project Banner -->
			<div
				class="h-36 {project.thumbnailBg} border-b-[2.5px] border-[#111111] p-4 flex items-center justify-center relative overflow-hidden"
			>
				{#if project.bannerType === 'uic'}
					<div
						class="w-full h-full bg-[#1E1B4B] rounded-xl border-2 border-[#111111] flex items-center justify-center gap-3 p-3 shadow-[3px_3px_0px_#111111]"
					>
						<span class="text-3xl">📖</span>
						<span class="font-mono font-black text-white text-lg tracking-wider">UIC PRESS</span>
					</div>
				{:else if project.bannerType === 'presensi'}
					<div
						class="w-full h-full bg-[#064E3B] rounded-xl border-2 border-[#111111] flex items-center justify-center gap-3 p-3 shadow-[3px_3px_0px_#111111]"
					>
						<span class="text-3xl">📲</span>
						<span class="font-mono font-black text-white text-lg tracking-wider">E-Presensi</span>
					</div>
				{:else if project.bannerType === 'linkku'}
					<div
						class="w-full h-full bg-[#312E81] rounded-xl border-2 border-[#111111] flex items-center justify-center gap-3 p-3 shadow-[3px_3px_0px_#111111]"
					>
						<span class="text-3xl">🔗</span>
						<span class="font-mono font-black text-white text-lg tracking-wider">LinkKu</span>
					</div>
				{:else if project.bannerType === 'fitlog'}
					<div
						class="w-full h-full bg-[#38BDF8] rounded-xl border-2 border-[#111111] flex items-center justify-center gap-3 p-3 shadow-[3px_3px_0px_#111111]"
					>
						<span class="text-3xl">🏃</span>
						<span class="font-mono font-black text-[#111111] text-lg tracking-wider">FITLOG</span>
					</div>
				{/if}
			</div>

			<!-- Modal Body Content -->
			<div class="p-5 flex flex-col gap-4">
				<div>
					<h3 class="font-display font-black text-xl text-[#111111]">
						{project.title}
					</h3>
					<p class="text-xs sm:text-sm font-medium text-gray-800 leading-relaxed mt-1">
						{project.fullDescription}
					</p>
				</div>

				<!-- Key Features -->
				<div>
					<div
						class="inline-block bg-[#FFD928] text-[#111111] font-display font-black text-[11px] px-2.5 py-0.5 rounded-md border border-[#111111] shadow-[1px_1px_0px_#111111] mb-2"
					>
						FITUR UTAMA
					</div>
					<ul class="space-y-1.5 text-xs font-bold text-gray-800">
						{#each project.features as feature}
							<li class="flex items-start gap-2">
								<span class="text-[#FFD928] text-sm leading-none drop-shadow-[1px_1px_0px_#111111]">
									★
								</span>
								<span>{feature}</span>
							</li>
						{/each}
					</ul>
				</div>

				<!-- Tech Stack Tags -->
				<div>
					<div class="text-[11px] font-black text-gray-600 uppercase tracking-wider mb-1.5">
						Tech Stack
					</div>
					<div class="flex flex-wrap gap-1.5">
						{#each project.tags as tag}
							<span
								class="bg-[#FFF6E5] text-[#111111] border border-[#111111] rounded-md px-2.5 py-0.5 text-xs font-black shadow-[1px_1px_0px_#111111]"
							>
								{tag}
							</span>
						{/each}
					</div>
				</div>

				<!-- Modal Actions -->
				<div class="pt-3 border-t-2 border-[#111111]/20 flex items-center justify-end gap-2.5">
					<button
						onclick={onClose}
						class="bg-[#FFF6E5] text-[#111111] border-[2px] border-[#111111] rounded-xl px-4 py-2 text-xs font-black shadow-[2px_2px_0px_#111111] hover:bg-gray-100 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111] cursor-pointer"
					>
						Tutup
					</button>
					<button
						onclick={onClose}
						class="bg-[#FFD928] text-[#111111] border-[2px] border-[#111111] rounded-xl px-4 py-2 text-xs font-black shadow-[2px_2px_0px_#111111] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111] cursor-pointer"
					>
						⚡ Siap Eksplor
					</button>
				</div>
			</div>
		</div>
	</div>
{/if}
