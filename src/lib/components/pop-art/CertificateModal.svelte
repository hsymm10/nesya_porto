<script lang="ts">
	import { locale } from '#lib/i18n/locale.js';
	import { translations } from '#lib/i18n/translations.js';

	export interface CertificateData {
		title: string;
		issuer: string;
		date: string;
		description: string;
		icon: string;
		badgeColor: string;
	}

	let {
		item,
		isOpen,
		onClose
	}: {
		item: CertificateData | null;
		isOpen: boolean;
		onClose: () => void;
	} = $props();

	let t = $derived(translations[$locale]);

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') onClose();
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if isOpen && item}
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
		<div
			class="bg-[#FFF6E5] text-[#111111] rounded-2xl border-[3.5px] border-[#111111] shadow-[8px_8px_0px_#111111] max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-150"
		>
			<!-- Window Header -->
			<div
				class="flex items-center justify-between px-4 py-3 bg-[#FFD928] border-b-[2.5px] border-[#111111]"
			>
				<div class="flex items-center gap-1.5">
					<span class="size-3 rounded-full border border-[#111111] bg-[#FF5F56] inline-block"></span>
					<span class="size-3 rounded-full border border-[#111111] bg-[#FFBD2E] inline-block"></span>
					<span class="size-3 rounded-full border border-[#111111] bg-[#27C93F] inline-block"></span>
				</div>
				<span class="font-display font-black text-xs md:text-sm tracking-wider uppercase text-[#111111]">
					{t.certModal.docTitle}
				</span>
				<button
					onclick={onClose}
					class="size-6 rounded-md bg-[#FFF6E5] border border-[#111111] flex items-center justify-center text-xs font-black shadow-[1px_1px_0px_#111111] hover:bg-[#FF5F56] hover:text-white transition-colors cursor-pointer"
					aria-label="Close modal"
				>
					✕
				</button>
			</div>

			<!-- Certificate Content -->
			<div class="p-6 flex flex-col items-center text-center gap-4">
				<div
					class="size-20 rounded-full border-[3px] border-[#111111] flex items-center justify-center text-4xl shadow-[4px_4px_0px_#111111]"
					style="background-color: {item.badgeColor};"
				>
					{item.icon}
				</div>

				<div>
					<h3 class="font-display font-black text-xl text-[#111111]">
						{item.title}
					</h3>
					<div class="inline-block mt-2 bg-[#FFF6E5] border border-[#111111] px-3 py-1 rounded-full text-xs font-black text-[#1261F3] shadow-[1px_1px_0px_#111111]">
						{item.issuer} • {item.date}
					</div>
					<p class="text-xs sm:text-sm font-medium text-gray-800 leading-relaxed mt-3">
						{item.description}
					</p>
				</div>

				<div class="w-full pt-4 border-t-2 border-[#111111]/20 flex justify-center">
					<button
						onclick={onClose}
						class="bg-[#FFD928] text-[#111111] border-[2px] border-[#111111] rounded-xl px-6 py-2 text-xs font-black shadow-[2px_2px_0px_#111111] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111] cursor-pointer"
					>
						{t.certModal.closeWindow}
					</button>
				</div>
			</div>
		</div>
	</div>
{/if}
