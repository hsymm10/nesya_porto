<script lang="ts">
	// Industrial Animated Conveyor Belt along bottom of section
</script>

<div class="w-full relative z-20 select-none overflow-hidden border-t-[3.5px] border-[#111111]">
	<!-- Blue Top Belt Rail (#1D5FE8) -->
	<div class="w-full h-2.5 bg-[#1D5FE8] border-b-2 border-[#111111] relative overflow-hidden">
		<!-- Subtle moving track lines -->
		<div class="belt-track w-[200%] h-full flex"></div>
	</div>

	<!-- Hazard Stripes Beam (#FFD91A and #111111) -->
	<div class="w-full h-3.5 bg-[#FFD91A] border-b-2 border-[#111111] overflow-hidden relative">
		<div class="conveyor-hazard w-[200%] h-full"></div>
	</div>

	<!-- Rollers / Wheels Row on Blue Base -->
	<div class="w-full h-6 bg-[#0E3A99] flex items-center justify-around px-2 overflow-hidden relative">
		{#each Array(16) as _, i}
			<div class="roller-wheel size-4 rounded-full bg-white border-2 border-[#111111] shadow-[1px_1px_0px_#111111] flex items-center justify-center relative shrink-0">
				<!-- Center Bolt -->
				<div class="size-1.5 rounded-full bg-[#111111]"></div>
				<!-- Wheel spoke marks -->
				<div class="spoke absolute w-full h-[1.5px] bg-[#111111]/40"></div>
			</div>
		{/each}
	</div>
</div>

<style>
	.conveyor-hazard {
		background: repeating-linear-gradient(
			-45deg,
			#FFD91A,
			#FFD91A 10px,
			#111111 10px,
			#111111 20px
		);
		animation: conveyorSlide 8s linear infinite;
	}

	.roller-wheel .spoke {
		animation: rollerSpin 2s linear infinite;
	}

	@keyframes conveyorSlide {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(-50%);
		}
	}

	@keyframes rollerSpin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.conveyor-hazard,
		.roller-wheel .spoke {
			animation: none;
		}
	}
</style>

