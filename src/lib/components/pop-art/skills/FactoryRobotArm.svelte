<script lang="ts">
	// Factory Robotic Arm & Control Console (Left side decoration)
</script>

<div class="robot-arm-container flex flex-col items-center pointer-events-none select-none">
	<!-- Robotic Arm SVG -->
	<svg
		class="w-28 sm:w-32 lg:w-36 h-auto overflow-visible drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)]"
		viewBox="0 0 120 180"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<!-- Arm Base Pivot on Machine -->
		<circle cx="28" cy="165" r="12" fill="#1D5FE8" stroke="#111111" stroke-width="3" />
		<circle cx="28" cy="165" r="5" fill="#FFD91A" stroke="#111111" stroke-width="2" />

		<!-- Lower Mechanical Beam (Blue #1D5FE8 with yellow stripes) -->
		<line x1="28" y1="165" x2="42" y2="95" stroke="#111111" stroke-width="12" stroke-linecap="round" />
		<line x1="28" y1="165" x2="42" y2="95" stroke="#1D5FE8" stroke-width="8" stroke-linecap="round" />
		<!-- Hydraulic Piston alongside -->
		<line x1="36" y1="155" x2="48" y2="105" stroke="#111111" stroke-width="4" stroke-linecap="round" />
		<line x1="36" y1="155" x2="48" y2="105" stroke="#FFD91A" stroke-width="2" stroke-linecap="round" />

		<!-- Middle Elbow Joint -->
		<circle cx="42" cy="95" r="10" fill="#FFD91A" stroke="#111111" stroke-width="3" />
		<circle cx="42" cy="95" r="4" fill="#1D5FE8" stroke="#111111" stroke-width="2" />

		<!-- Upper Mechanical Beam -->
		<line x1="42" y1="95" x2="82" y2="60" stroke="#111111" stroke-width="10" stroke-linecap="round" />
		<line x1="42" y1="95" x2="82" y2="60" stroke="#1D5FE8" stroke-width="6" stroke-linecap="round" />

		<!-- Wrist Joint -->
		<circle cx="82" cy="60" r="7" fill="#FFD91A" stroke="#111111" stroke-width="2.5" />

		<!-- Gripper Wrist Assembly -->
		<rect x="78" y="60" width="8" height="12" rx="2" fill="#E2E8F0" stroke="#111111" stroke-width="2" />

		<!-- Claw Fingers Gripping the Crate -->
		<path
			d="M 78 72 Q 70 82 80 92"
			stroke="#111111"
			stroke-width="3"
			stroke-linecap="round"
			fill="none"
		/>
		<path
			d="M 86 72 Q 94 82 84 92"
			stroke="#111111"
			stroke-width="3"
			stroke-linecap="round"
			fill="none"
		/>

		<!-- Pink Crate with </> held by claw -->
		<g transform="translate(68, 92)">
			<!-- Crate Body (#F472B6) -->
			<rect
				x="0"
				y="0"
				width="28"
				height="28"
				rx="4"
				fill="#F472B6"
				stroke="#111111"
				stroke-width="3"
			/>
			<!-- Wood crate diagonal brace line -->
			<line x1="2" y1="2" x2="26" y2="26" stroke="#111111" stroke-width="1.5" opacity="0.3" />
			<!-- Code Symbol </> -->
			<text
				x="14"
				y="19"
				text-anchor="middle"
				font-family="monospace"
				font-weight="900"
				font-size="11"
				fill="white"
				stroke="#111111"
				stroke-width="0.7"
			>&lt;/&gt;</text>
		</g>
	</svg>

	<!-- Lower Control Console Machine -->
	<div class="w-24 sm:w-28 bg-[#FFF6E0] rounded-xl border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] p-2 flex flex-col gap-1.5 -mt-3 relative z-10">
		<!-- 4 Round Status Lights -->
		<div class="flex items-center justify-around bg-white/70 py-0.5 rounded-full border border-[#111111]">
			<span class="size-2 rounded-full bg-[#22C55E] border border-[#111111] animate-pulse"></span>
			<span class="size-2 rounded-full bg-[#EAB308] border border-[#111111]"></span>
			<span class="size-2 rounded-full bg-[#EF4444] border border-[#111111]"></span>
			<span class="size-2 rounded-full bg-[#3B82F6] border border-[#111111]"></span>
		</div>

		<!-- Bar Chart Display Screen (#1D5FE8) -->
		<div class="h-10 bg-[#1D5FE8] rounded-lg border-2 border-[#111111] p-1 flex items-end justify-around gap-1 overflow-hidden">
			<div class="w-2 bg-[#FFD91A] border border-[#111111] rounded-t-xs h-[45%]"></div>
			<div class="w-2 bg-[#F472B6] border border-[#111111] rounded-t-xs h-[75%]"></div>
			<div class="w-2 bg-[#43D9A0] border border-[#111111] rounded-t-xs h-[90%]"></div>
			<div class="w-2 bg-[#FFF6E0] border border-[#111111] rounded-t-xs h-[60%]"></div>
		</div>
	</div>
</div>

<style>
	.robot-arm-container {
		animation: robotArmBob 4s ease-in-out infinite;
	}

	@keyframes robotArmBob {
		0%, 100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-5px);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.robot-arm-container {
			animation: none;
		}
	}
</style>

