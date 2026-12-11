<script lang="ts">
	// Factory Chimney Pipe with Rising Smoke Puffs & Pixel Heart Machine (Right side decoration)
</script>

<div class="chimney-container flex flex-col items-center pointer-events-none select-none relative">
	<!-- Rising Smoke Clouds Container -->
	<div class="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
		<!-- Puff 1 (Highest) -->
		<div class="smoke-puff-1 w-8 h-5.5 bg-[#FFF6E0] rounded-full border-[2.5px] border-[#111111] shadow-[1px_1px_0px_#111111] flex items-center justify-center">
			<div class="w-3.5 h-1.5 bg-white rounded-full"></div>
		</div>
		<!-- Puff 2 (Middle) -->
		<div class="smoke-puff-2 w-7 h-5 bg-[#FFF6E0] rounded-full border-[2.5px] border-[#111111] -mt-1"></div>
		<!-- Puff 3 (Lowest, emerging from chimney) -->
		<div class="smoke-puff-3 w-5 h-3.5 bg-[#FFF6E0] rounded-full border-[2px] border-[#111111] -mt-1"></div>
	</div>

	<!-- Chimney Pipe Assembly SVG -->
	<svg
		class="w-24 sm:w-28 lg:w-32 h-auto overflow-visible drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)] relative z-10"
		viewBox="0 0 100 130"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<!-- Chimney Exhaust Flange Top -->
		<rect x="30" y="8" width="40" height="7" rx="2" fill="#1D5FE8" stroke="#111111" stroke-width="2.5" />

		<!-- Vertical Chimney Tube 1 (Blue #1D5FE8) -->
		<rect x="35" y="15" width="30" height="26" fill="#1D5FE8" stroke="#111111" stroke-width="2.5" />
		<!-- Yellow Ring Collar -->
		<rect x="32" y="41" width="36" height="8" rx="2" fill="#FFD91A" stroke="#111111" stroke-width="2.5" />

		<!-- Vertical Chimney Tube 2 (Blue #1D5FE8) -->
		<rect x="35" y="49" width="30" height="26" fill="#1D5FE8" stroke="#111111" stroke-width="2.5" />

		<!-- Lower Machine Junction Block -->
		<rect x="25" y="75" width="50" height="12" rx="3" fill="#0E3A99" stroke="#111111" stroke-width="3" />

		<!-- Curved Exhaust Tube leading to side (Pink #F472B6) -->
		<path
			d="M 65 30 H 82 Q 90 30 90 38 V 90 Q 90 98 82 98 H 75"
			stroke="#111111"
			stroke-width="7"
			fill="none"
			stroke-linecap="round"
		/>
		<path
			d="M 65 30 H 82 Q 90 30 90 38 V 90 Q 90 98 82 98 H 75"
			stroke="#F472B6"
			stroke-width="3.5"
			fill="none"
			stroke-linecap="round"
		/>
	</svg>

	<!-- Lower Pixel Heart Console Machine -->
	<div class="w-26 sm:w-30 bg-[#FFF6E0] rounded-xl border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] p-2 flex flex-col gap-1.5 -mt-6 relative z-20">
		<!-- CRT Display with Pixel Heart (#F472B6) -->
		<div class="h-14 bg-[#1D5FE8] rounded-lg border-2 border-[#111111] flex items-center justify-center p-1 relative overflow-hidden">
			<!-- CRT scanline overlay -->
			<div
				class="absolute inset-0 pointer-events-none opacity-15"
				style="background: repeating-linear-gradient(0deg, #111111, #111111 1px, transparent 1px, transparent 3px);"
			></div>

			<!-- Pixel Heart SVG -->
			<svg class="size-7 text-[#F472B6] heart-beat" viewBox="0 0 16 16" fill="currentColor">
				<path d="M 4 2 H 7 V 4 H 4 Z M 9 2 H 12 V 4 H 9 Z M 2 4 H 9 V 7 H 2 Z M 7 4 H 14 V 7 H 7 Z M 2 7 H 14 V 9 H 2 Z M 4 9 H 12 V 11 H 4 Z M 6 11 H 10 V 13 H 6 Z M 7 13 H 9 V 15 H 7 Z" stroke="#111111" stroke-width="0.5" />
			</svg>
		</div>

		<!-- 4 Round Buttons / Status Lights -->
		<div class="flex items-center justify-around bg-white/70 py-0.5 rounded-full border border-[#111111]">
			<span class="size-2 rounded-full bg-[#E2E8F0] border border-[#111111]"></span>
			<span class="size-2 rounded-full bg-[#E2E8F0] border border-[#111111]"></span>
			<span class="size-2 rounded-full bg-[#E2E8F0] border border-[#111111]"></span>
			<span class="size-2 rounded-full bg-[#22C55E] border border-[#111111] animate-pulse"></span>
		</div>
	</div>
</div>

<style>
	.heart-beat {
		animation: heartPulse 1.8s ease-in-out infinite;
	}

	.smoke-puff-1 {
		animation: smokeDrift1 3s ease-out infinite;
	}

	.smoke-puff-2 {
		animation: smokeDrift2 3s ease-out infinite 0.6s;
	}

	.smoke-puff-3 {
		animation: smokeDrift3 3s ease-out infinite 1.2s;
	}

	@keyframes heartPulse {
		0%, 100% {
			transform: scale(1);
		}
		15% {
			transform: scale(1.15);
		}
		30% {
			transform: scale(1);
		}
		45% {
			transform: scale(1.1);
		}
	}

	@keyframes smokeDrift1 {
		0% {
			transform: translateY(12px) scale(0.6);
			opacity: 0;
		}
		50% {
			opacity: 0.8;
		}
		100% {
			transform: translateY(-20px) scale(1.2);
			opacity: 0;
		}
	}

	@keyframes smokeDrift2 {
		0% {
			transform: translateY(10px) scale(0.6);
			opacity: 0;
		}
		50% {
			opacity: 0.85;
		}
		100% {
			transform: translateY(-16px) scale(1.1);
			opacity: 0;
		}
	}

	@keyframes smokeDrift3 {
		0% {
			transform: translateY(8px) scale(0.6);
			opacity: 0;
		}
		50% {
			opacity: 0.9;
		}
		100% {
			transform: translateY(-12px) scale(1.05);
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.heart-beat,
		.smoke-puff-1,
		.smoke-puff-2,
		.smoke-puff-3 {
			animation: none;
		}
	}
</style>

