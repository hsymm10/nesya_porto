<script lang="ts">
	let isSmiling = $state(true);
</script>

<div class="relative flex flex-col items-center select-none">
	<svg
		viewBox="0 0 240 220"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		class="w-56 sm:w-64 md:w-72 h-auto drop-shadow-[5px_5px_0px_#111111] cursor-pointer hover:scale-105 active:scale-95 transition-transform"
		onclick={() => (isSmiling = !isSmiling)}
		onkeydown={(e) => {
			if (e.key === 'Enter' || e.key === ' ') isSmiling = !isSmiling;
		}}
		role="button"
		tabindex="0"
		aria-label="Interactive Retro Workstation Mascot"
	>
		<!-- Desk Surface Line -->
		<line x1="10" y1="205" x2="230" y2="205" stroke="#111111" stroke-width="4" stroke-linecap="round" />

		<!-- Curved Pink Desk Lamp (Left) -->
		<g>
			<!-- Lamp Base -->
			<ellipse cx="35" cy="202" rx="14" ry="4" fill="#111111" />
			<ellipse cx="35" cy="200" rx="13" ry="3.5" fill="#F472B6" stroke="#111111" stroke-width="2" />
			<!-- Lamp Arm -->
			<path
				d="M 35 200 Q 20 120 45 80 Q 55 60 75 65"
				stroke="#111111"
				stroke-width="5"
				fill="none"
				stroke-linecap="round"
			/>
			<path
				d="M 35 200 Q 20 120 45 80 Q 55 60 75 65"
				stroke="#F472B6"
				stroke-width="2.5"
				fill="none"
				stroke-linecap="round"
			/>
			<!-- Lamp Head Cone -->
			<polygon points="70,55 95,72 82,88 62,68" fill="#F472B6" stroke="#111111" stroke-width="2.5" />
			<ellipse cx="88" cy="80" rx="9" ry="5" fill="#FFD91A" stroke="#111111" stroke-width="2" />
			<!-- Light Glow Cone -->
			<polygon points="88,80 145,170 100,185" fill="#FFD91A" opacity="0.18" />
		</g>

		<!-- Stack of Books & Pencil (Behind/Left of Computer) -->
		<g transform="translate(48, 175)">
			<!-- Book 1 (Blue) -->
			<rect x="0" y="16" width="34" height="6.5" rx="1.5" fill="#1D5FE8" stroke="#111111" stroke-width="2" />
			<!-- Book 2 (Yellow) -->
			<rect x="2" y="9.5" width="30" height="6.5" rx="1.5" fill="#FFD91A" stroke="#111111" stroke-width="2" />
			<!-- Book 3 (Pink) -->
			<rect x="4" y="3" width="26" height="6.5" rx="1.5" fill="#F472B6" stroke="#111111" stroke-width="2" />
			<!-- Little Yellow Pencil on top -->
			<polygon points="8,1 24,1 26,2.5 24,4 8,4" fill="#FFD91A" stroke="#111111" stroke-width="1" />
		</g>

		<!-- CRT Computer Monitor Case (Cream #FFF6E0) -->
		<rect
			x="75"
			y="45"
			width="115"
			height="100"
			rx="14"
			fill="#FFF6E0"
			stroke="#111111"
			stroke-width="3.5"
		/>

		<!-- CRT Screen Bezel (Mint Green #3DE8A8) -->
		<rect
			x="87"
			y="57"
			width="91"
			height="74"
			rx="8"
			fill="#3DE8A8"
			stroke="#111111"
			stroke-width="3"
		/>

		<!-- Screen Glare / Reflection -->
		<path d="M 92 62 L 120 62 L 98 122 L 92 122 Z" fill="#FFFFFF" opacity="0.3" />

		<!-- Stickers on Monitor: Heart top-right, Star bottom-left -->
		<!-- Heart Sticker (Pink) -->
		<g transform="translate(170, 48) scale(0.65)">
			<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#F472B6" stroke="#111111" stroke-width="2" />
		</g>
		<!-- Star Sticker (Yellow) -->
		<g transform="translate(76, 126) scale(0.55)">
			<polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" fill="#FFD91A" stroke="#111111" stroke-width="2" />
		</g>

		<!-- Screen Face / Mascot -->
		{#if isSmiling}
			<!-- Happy Cartoon Eyes -->
			<circle cx="118" cy="88" r="5" fill="#111111" />
			<circle cx="148" cy="88" r="5" fill="#111111" />
			<circle cx="119" cy="86" r="1.5" fill="#FFFFFF" />
			<circle cx="149" cy="86" r="1.5" fill="#FFFFFF" />
			<!-- Big Happy Smile -->
			<path
				d="M 120 100 Q 133 114 146 100"
				stroke="#111111"
				stroke-width="3.5"
				stroke-linecap="round"
				fill="none"
			/>
			<!-- Rosy Cheeks -->
			<ellipse cx="108" cy="100" rx="4" ry="2.5" fill="#F472B6" opacity="0.8" />
			<ellipse cx="158" cy="100" rx="4" ry="2.5" fill="#F472B6" opacity="0.8" />
		{:else}
			<!-- Winking Face -->
			<path
				d="M 112 88 Q 118 80 124 88"
				stroke="#111111"
				stroke-width="3.5"
				stroke-linecap="round"
				fill="none"
			/>
			<circle cx="148" cy="88" r="5" fill="#111111" />
			<circle cx="149" cy="86" r="1.5" fill="#FFFFFF" />
			<path
				d="M 122 102 Q 133 112 144 102"
				stroke="#111111"
				stroke-width="3"
				stroke-linecap="round"
				fill="none"
			/>
			<ellipse cx="108" cy="100" rx="4" ry="2.5" fill="#F472B6" opacity="0.8" />
			<ellipse cx="158" cy="100" rx="4" ry="2.5" fill="#F472B6" opacity="0.8" />
		{/if}

		<!-- Monitor Pedestal & Base Stand -->
		<rect x="122" y="145" width="22" height="12" fill="#E2E8F0" stroke="#111111" stroke-width="2.5" />
		<path d="M 105 157 H 160 V 163 H 105 Z" rx="2" fill="#FFF6E0" stroke="#111111" stroke-width="2.5" />

		<!-- Retro Keyboard on Desk -->
		<g transform="translate(85, 172)">
			<path d="M 5 0 L 85 0 L 90 24 L 0 24 Z" fill="#FFF6E0" stroke="#111111" stroke-width="2.5" />
			<!-- Colored Key Rows -->
			<rect x="8" y="4" width="74" height="4" rx="1" fill="#1D5FE8" />
			<rect x="7" y="10" width="76" height="4" rx="1" fill="#FFD91A" />
			<rect x="6" y="16" width="50" height="4" rx="1" fill="#E2E8F0" />
			<rect x="60" y="16" width="24" height="4" rx="1" fill="#F472B6" />
		</g>

		<!-- Mouse with Curly Cord (Right of Keyboard) -->
		<g transform="translate(182, 184)">
			<!-- Cord -->
			<path d="M 0 5 Q -6 -2 -3 -8 Q 0 -14 -12 -12" stroke="#111111" stroke-width="1.5" fill="none" />
			<!-- Mouse Body -->
			<rect x="0" y="0" width="14" height="18" rx="7" fill="#FFF6E0" stroke="#111111" stroke-width="2" />
			<line x1="7" y1="0" x2="7" y2="7" stroke="#111111" stroke-width="1.5" />
			<line x1="0" y1="7" x2="14" y2="7" stroke="#111111" stroke-width="1.5" />
		</g>

		<!-- Steaming Coffee Mug </> (Right of Monitor) -->
		<g transform="translate(195, 150)">
			<!-- Steam Puffs -->
			<path d="M 6 -4 Q 4 -10 8 -16" stroke="#FFF6E0" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.8" />
			<path d="M 12 -2 Q 15 -8 11 -14" stroke="#FFF6E0" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.8" />
			<!-- Mug Body (Pink #F472B6) -->
			<rect x="2" y="0" width="18" height="20" rx="3" fill="#F472B6" stroke="#111111" stroke-width="2" />
			<!-- Handle -->
			<path d="M 20 4 C 26 4 26 14 20 14" stroke="#111111" stroke-width="2" fill="none" />
			<!-- </> Symbol on Mug -->
			<text x="11" y="13" text-anchor="middle" font-family="monospace" font-weight="900" font-size="7" fill="white">&lt;/&gt;</text>
		</g>

		<!-- Potted Succulent Plant (Far Right) -->
		<g transform="translate(205, 175)">
			<!-- Pot -->
			<polygon points="2,14 18,14 15,26 5,26" fill="#FFD91A" stroke="#111111" stroke-width="2" />
			<!-- Succulent Leaves -->
			<circle cx="10" cy="11" r="5" fill="#3DE8A8" stroke="#111111" stroke-width="1.5" />
			<circle cx="5" cy="13" r="4" fill="#3DE8A8" stroke="#111111" stroke-width="1.5" />
			<circle cx="15" cy="13" r="4" fill="#3DE8A8" stroke="#111111" stroke-width="1.5" />
		</g>
	</svg>
</div>

