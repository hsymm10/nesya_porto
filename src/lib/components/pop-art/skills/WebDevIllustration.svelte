<script lang="ts">
	// Web Development Illustration inside Dome: Cartoon Laptop with </> and wire coil
</script>

<svg
	class="w-full h-full overflow-visible select-none drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)]"
	viewBox="0 0 100 90"
	fill="none"
	xmlns="http://www.w3.org/2000/svg"
>
	<!-- Coiled Antenna / Wire behind Laptop -->
	<path
		d="M 68 35 C 78 20, 85 28, 76 42 C 72 48, 76 56, 80 52"
		stroke="#111111"
		stroke-width="3"
		stroke-linecap="round"
		fill="none"
	/>
	<circle cx="70" cy="22" r="3.5" fill="#FFD91A" stroke="#111111" stroke-width="2" />

	<!-- Laptop Screen Lid (Angled Back) -->
	<g class="transform -rotate-1 origin-bottom">
		<!-- Outer Bezel (Yellow #FFD91A) -->
		<rect
			x="22"
			y="18"
			width="52"
			height="38"
			rx="5"
			fill="#FFD91A"
			stroke="#111111"
			stroke-width="3"
		/>
		<!-- Blue Screen Display (#1D5FE8) -->
		<rect
			x="27"
			y="23"
			width="42"
			height="28"
			rx="3"
			fill="#1D5FE8"
			stroke="#111111"
			stroke-width="2"
		/>
		<!-- Screen Highlight Sheen -->
		<path
			d="M 28 24 L 48 24 L 38 50 L 28 50 Z"
			fill="white"
			opacity="0.25"
		/>
		<!-- Code Symbol </> inside screen -->
		<text
			x="48"
			y="42"
			text-anchor="middle"
			font-family="monospace"
			font-weight="900"
			font-size="14"
			fill="white"
			stroke="#111111"
			stroke-width="0.8"
			letter-spacing="-0.5"
		>&lt;/&gt;</text>
	</g>

	<!-- Laptop Keyboard Base (Trapezoid) -->
	<!-- Base Body (#FFD91A) -->
	<polygon
		points="12,56 84,56 90,66 6,66"
		fill="#FFD91A"
		stroke="#111111"
		stroke-width="3"
		stroke-linejoin="round"
	/>
	<!-- Base Front Edge (Darker Yellow Shadow) -->
	<polygon
		points="6,66 90,66 88,70 8,70"
		fill="#E5B800"
		stroke="#111111"
		stroke-width="2"
		stroke-linejoin="round"
	/>
	<!-- Keyboard Trackpad Area -->
	<rect
		x="42"
		y="59"
		width="12"
		height="5"
		rx="1"
		fill="#FFF6E0"
		stroke="#111111"
		stroke-width="1.5"
	/>
	<!-- Keyboard Key Row Lines -->
	<line x1="20" y1="58" x2="38" y2="58" stroke="#111111" stroke-width="1.5" stroke-linecap="round" />
	<line x1="58" y1="58" x2="76" y2="58" stroke="#111111" stroke-width="1.5" stroke-linecap="round" />
</svg>

