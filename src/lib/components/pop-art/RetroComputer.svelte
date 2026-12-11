<script lang="ts">
	let isSmiling = $state(true);
</script>

<div class="relative flex flex-col items-center select-none">
	<svg
		viewBox="0 0 200 190"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		class="w-44 md:w-52 h-auto drop-shadow-[5px_5px_0px_#111111] cursor-pointer hover:scale-105 active:scale-95 transition-transform"
		onclick={() => (isSmiling = !isSmiling)}
		onkeydown={(e) => {
			if (e.key === 'Enter' || e.key === ' ') isSmiling = !isSmiling;
		}}
		role="button"
		tabindex="0"
		aria-label="Interactive Retro Computer Mascot"
	>
		<!-- Plant on the side -->
		<g transform="translate(15, 110)">
			<!-- Plant pot -->
			<polygon
				points="5,25 25,25 22,45 8,45"
				fill="#F36DAF"
				stroke="#111111"
				stroke-width="2.5"
			/>
			<!-- Plant leaves (Mint Green #43D9A0) -->
			<path
				d="M15 25 C5 15 5 0 15 0 C25 0 25 15 15 25"
				fill="#43D9A0"
				stroke="#111111"
				stroke-width="2"
			/>
			<path
				d="M15 18 C3 12 0 20 8 26"
				fill="#43D9A0"
				stroke="#111111"
				stroke-width="2"
			/>
			<path
				d="M15 18 C27 12 30 20 22 26"
				fill="#43D9A0"
				stroke="#111111"
				stroke-width="2"
			/>
		</g>

		<!-- CRT Monitor Outer Case (Cream #FFF6E5) -->
		<rect
			x="45"
			y="20"
			width="120"
			height="105"
			rx="14"
			fill="#FFF6E5"
			stroke="#111111"
			stroke-width="3.5"
		/>

		<!-- CRT Inner Screen Bezel (Mint Green #43D9A0) -->
		<rect
			x="58"
			y="32"
			width="94"
			height="75"
			rx="10"
			fill="#43D9A0"
			stroke="#111111"
			stroke-width="3"
		/>

		<!-- Screen Glare / Reflection -->
		<path d="M64 38 L90 38 L68 95 L64 95 Z" fill="#FFFFFF" opacity="0.35" />

		<!-- Screen Face / Mascot -->
		{#if isSmiling}
			<!-- Happy Eyes -->
			<circle cx="90" cy="62" r="5" fill="#111111" />
			<circle cx="120" cy="62" r="5" fill="#111111" />
			<circle cx="91" cy="60" r="1.5" fill="#FFFFFF" />
			<circle cx="121" cy="60" r="1.5" fill="#FFFFFF" />
			<!-- Big Smile -->
			<path
				d="M92 74 Q105 88 118 74"
				stroke="#111111"
				stroke-width="3.5"
				stroke-linecap="round"
				fill="none"
			/>
			<!-- Rosy Cheeks (Pop Pink #F36DAF) -->
			<ellipse cx="80" cy="74" rx="4" ry="2" fill="#F36DAF" opacity="0.8" />
			<ellipse cx="130" cy="74" rx="4" ry="2" fill="#F36DAF" opacity="0.8" />
		{:else}
			<!-- Winking Face -->
			<path
				d="M85 62 Q90 55 95 62"
				stroke="#111111"
				stroke-width="3.5"
				stroke-linecap="round"
				fill="none"
			/>
			<circle cx="120" cy="62" r="5" fill="#111111" />
			<circle cx="121" cy="60" r="1.5" fill="#FFFFFF" />
			<path
				d="M92 75 Q105 84 118 75"
				stroke="#111111"
				stroke-width="3.5"
				stroke-linecap="round"
				fill="none"
			/>
			<ellipse cx="80" cy="74" rx="4" ry="2" fill="#F36DAF" opacity="0.8" />
			<ellipse cx="130" cy="74" rx="4" ry="2" fill="#F36DAF" opacity="0.8" />
		{/if}

		<!-- Monitor Pedestal Neck & Stand -->
		<rect
			x="95"
			y="125"
			width="20"
			height="15"
			fill="#FFD928"
			stroke="#111111"
			stroke-width="3"
		/>
		<polygon
			points="75,140 135,140 145,150 65,150"
			fill="#FFF6E5"
			stroke="#111111"
			stroke-width="3"
		/>

		<!-- Desktop Keyboard -->
		<g transform="translate(45, 153)">
			<polygon
				points="10,0 110,0 120,25 0,25"
				fill="#FFF6E5"
				stroke="#111111"
				stroke-width="3"
			/>
			<!-- Key Rows -->
			<line x1="12" y1="8" x2="108" y2="8" stroke="#111111" stroke-width="2" />
			<line x1="8" y1="16" x2="112" y2="16" stroke="#111111" stroke-width="2" />
			<!-- Spacebar (Bright Yellow #FFD928) -->
			<rect
				x="40"
				y="18"
				width="40"
				height="5"
				rx="1.5"
				fill="#FFD928"
				stroke="#111111"
				stroke-width="1.5"
			/>
		</g>
	</svg>
	<!-- Mascot Speech Bubble Hint -->
	<div
		class="mt-2 inline-flex items-center gap-1 bg-[#FFD928] text-[#111111] text-[10px] font-black px-2.5 py-0.5 rounded-full border border-[#111111] shadow-[1px_1px_0px_#111111]"
	>
		<span>👆</span>
		<span>KLIK AKU!</span>
	</div>
</div>

