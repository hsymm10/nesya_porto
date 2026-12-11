<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer class="bg-[#0B1F7A] text-white py-6 px-4 md:px-8 border-t-[3.5px] border-[#111111] select-none relative z-20">
	<div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
		<!-- Left: Brand Pill & Caution Stripe -->
		<div class="flex items-center gap-3">
			<a
				href="#home"
				class="bg-[#FFF6E0] text-[#111111] px-4 py-1.5 rounded-full border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#F472B6] font-display font-black text-sm tracking-wider uppercase hover:scale-105 transition-transform"
			>
				NESYA.DEV
			</a>
			<!-- Mini Caution Hazard Stripe -->
			<div class="w-16 h-4 bg-[#FFD91A] rounded border-[1.5px] border-[#111111] overflow-hidden">
				<div
					class="w-full h-full"
					style="background: repeating-linear-gradient(-45deg, #FFD91A, #FFD91A 6px, #111111 6px, #111111 12px);"
				></div>
			</div>
		</div>

		<!-- Center: Copyright -->
		<div class="text-blue-100 text-xs font-bold leading-relaxed">
			© {currentYear} Nesya Ainurrosi. Built with ❤️, Code, and Creativity.
		</div>

		<!-- Right: Factory Online Status Badge -->
		<div class="flex items-center gap-2.5 bg-[#081554] border-[2px] border-[#111111] px-3.5 py-1.5 rounded-full shadow-[2px_2px_0px_#111111]">
			<!-- Pulsing Green Light -->
			<span class="size-2.5 rounded-full bg-[#3DE8A8] border border-[#111111] animate-pulse"></span>
			<span class="text-[11px] font-mono font-black text-[#3DE8A8] tracking-wider">
				CREATIVE FACTORY: ONLINE
			</span>
			<!-- 3 Status Dots -->
			<div class="hidden sm:flex items-center gap-1 ml-1 border-l border-white/20 pl-2">
				<span class="size-1.5 rounded-full bg-[#FFD91A]"></span>
				<span class="size-1.5 rounded-full bg-[#F472B6]"></span>
				<span class="size-1.5 rounded-full bg-[#3DE8A8]"></span>
			</div>
		</div>
	</div>
</footer>

