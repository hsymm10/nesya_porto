<script lang="ts">
	// Problem Solving Illustration: Glowing Lightbulb with </> inside + Blue Gear
</script>

<svg
	class="w-full h-full overflow-visible select-none drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)]"
	viewBox="0 0 100 90"
	fill="none"
	xmlns="http://www.w3.org/2000/svg"
>
	<!-- Radiating Energy Burst Rays from Lightbulb -->
	<g stroke="#111111" stroke-width="2.5" stroke-linecap="round">
		<line x1="45" y1="6" x2="45" y2="12" />
		<line x1="26" y1="14" x2="31" y2="19" />
		<line x1="64" y1="14" x2="59" y2="19" />
		<line x1="18" y1="32" x2="24" y2="34" />
		<line x1="72" y1="32" x2="66" y2="34" />
	</g>

	<!-- Lightbulb Glass Body (Yellow #FFD91A) -->
	<g transform="translate(16, 2)">
		<!-- Bulb Glow Aura -->
		<circle cx="29" cy="30" r="23" fill="#FEF08A" opacity="0.4" />

		<!-- Main Bulb Path -->
		<path
			d="M 14 30 C 14 17, 44 17, 44 30 C 44 38, 38 42, 36 48 L 22 48 C 20 42, 14 38, 14 30 Z"
			fill="#FFD91A"
			stroke="#111111"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<!-- Bulb Highlight Glint -->
		<path
			d="M 18 24 A 12 12 0 0 1 28 17"
			stroke="white"
			stroke-width="3"
			stroke-linecap="round"
		/>

		<!-- Filament: Code Symbol </> -->
		<text
			x="29"
			y="35"
			text-anchor="middle"
			font-family="monospace"
			font-weight="900"
			font-size="13"
			fill="#111111"
			letter-spacing="-0.5"
		>&lt;/&gt;</text>

		<!-- Bulb Metallic Screw Base -->
		<rect x="22" y="48" width="14" height="4" rx="1" fill="#E2E8F0" stroke="#111111" stroke-width="2" />
		<rect x="23" y="52" width="12" height="3" rx="1" fill="#CBD5E1" stroke="#111111" stroke-width="2" />
		<!-- Contact Point -->
		<path d="M 25 55 Q 29 58 33 55 Z" fill="#64748B" stroke="#111111" stroke-width="1.5" />
	</g>

	<!-- Blue Mechanical Gear / Cog (#1D5FE8) on Lower-Right -->
	<g transform="translate(56, 38)">
		<!-- Gear teeth & body -->
		<path
			d="M 18 6 L 22 6 L 23 10 L 27 12 L 31 9 L 34 12 L 32 16 L 34 20 L 38 21 L 38 25 L 34 26 L 32 30 L 34 34 L 31 37 L 27 34 L 23 36 L 22 40 L 18 40 L 17 36 L 13 34 L 9 37 L 6 34 L 8 30 L 6 26 L 2 25 L 2 21 L 6 20 L 8 16 L 6 12 L 9 9 L 13 12 L 17 10 Z"
			fill="#1D5FE8"
			stroke="#111111"
			stroke-width="2.5"
			stroke-linejoin="round"
		/>
		<!-- Center Hole of Gear -->
		<circle cx="20" cy="23" r="5.5" fill="#FFD91A" stroke="#111111" stroke-width="2" />
	</g>
</svg>

