<script lang="ts">
	// UI / UX Design Illustration: Window Browser with Mountains, Tilted Pencil, and Color Swatch Bar
</script>

<svg
	class="w-full h-full overflow-visible select-none drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)]"
	viewBox="0 0 100 90"
	fill="none"
	xmlns="http://www.w3.org/2000/svg"
>
	<!-- Browser Window -->
	<g transform="translate(14, 12)">
		<!-- Window Body (Cream #FFF6E0) -->
		<rect
			x="0"
			y="0"
			width="54"
			height="46"
			rx="5"
			fill="#FFF6E0"
			stroke="#111111"
			stroke-width="3"
		/>
		<!-- Window Header (Pop Pink #F472B6) -->
		<path
			d="M 0 5 Q 0 0 5 0 L 49 0 Q 54 0 54 5 L 54 11 L 0 11 Z"
			fill="#F472B6"
			stroke="#111111"
			stroke-width="3"
		/>
		<!-- 3 Header Dots -->
		<circle cx="6" cy="5.5" r="1.5" fill="#FFF6E0" stroke="#111111" stroke-width="1" />
		<circle cx="11" cy="5.5" r="1.5" fill="#FFF6E0" stroke="#111111" stroke-width="1" />
		<circle cx="16" cy="5.5" r="1.5" fill="#FFF6E0" stroke="#111111" stroke-width="1" />

		<!-- Graphic Inside Window (Blue Sky, Sun, Mountains) -->
		<g transform="translate(4, 14)">
			<!-- Canvas Area -->
			<rect
				x="0"
				y="0"
				width="46"
				height="28"
				rx="2"
				fill="#38BDF8"
				stroke="#111111"
				stroke-width="1.5"
			/>
			<!-- Sun (#FFD91A) -->
			<circle cx="34" cy="8" r="4.5" fill="#FFD91A" stroke="#111111" stroke-width="1.5" />
			<!-- Mountain 1 (Dark Teal) -->
			<polygon
				points="4,28 18,12 30,28"
				fill="#0284C7"
				stroke="#111111"
				stroke-width="1.5"
				stroke-linejoin="round"
			/>
			<!-- Mountain 2 (Mint Green #43D9A0) -->
			<polygon
				points="18,28 32,15 44,28"
				fill="#43D9A0"
				stroke="#111111"
				stroke-width="1.5"
				stroke-linejoin="round"
			/>
		</g>
	</g>

	<!-- Color Swatch Palette Bar (Bottom Left of Window) -->
	<g transform="translate(20, 56)">
		<rect x="0" y="0" width="34" height="10" rx="3" fill="#FFF6E0" stroke="#111111" stroke-width="2" />
		<!-- 4 color blocks -->
		<rect x="2" y="2" width="6.5" height="6" rx="1.5" fill="#8B5CF6" stroke="#111111" stroke-width="1" />
		<rect x="10" y="2" width="6.5" height="6" rx="1.5" fill="#F472B6" stroke="#111111" stroke-width="1" />
		<rect x="18" y="2" width="6.5" height="6" rx="1.5" fill="#FFD91A" stroke="#111111" stroke-width="1" />
		<rect x="26" y="2" width="6.5" height="6" rx="1.5" fill="#1D5FE8" stroke="#111111" stroke-width="1" />
	</g>

	<!-- Vertical Color Swatch Strip (Right of window) -->
	<g transform="translate(72, 36)">
		<rect x="0" y="0" width="8" height="24" rx="2" fill="#FFF6E0" stroke="#111111" stroke-width="2" />
		<rect x="1.5" y="2" width="5" height="4.5" rx="1" fill="#F472B6" />
		<rect x="1.5" y="8" width="5" height="4.5" rx="1" fill="#FFD91A" />
		<rect x="1.5" y="14" width="5" height="4.5" rx="1" fill="#1D5FE8" />
	</g>

	<!-- Tilted Yellow Drafting Pencil -->
	<g transform="translate(56, 18) rotate(34)">
		<!-- Pencil Body (Yellow #FFD91A) -->
		<rect x="0" y="0" width="9" height="38" rx="1" fill="#FFD91A" stroke="#111111" stroke-width="2.5" />
		<!-- Metal Ferrule -->
		<rect x="0" y="32" width="9" height="6" fill="#E2E8F0" stroke="#111111" stroke-width="2" />
		<!-- Pink Eraser -->
		<path d="M 0 38 Q 4.5 44 9 38 Z" fill="#F472B6" stroke="#111111" stroke-width="2" />
		<!-- Pencil Tip (Sharpened Wood) -->
		<polygon points="0,0 9,0 4.5,-10" fill="#FDE68A" stroke="#111111" stroke-width="2" />
		<!-- Graphite Point -->
		<polygon points="3,-7 6,-7 4.5,-10" fill="#111111" />
	</g>
</svg>

