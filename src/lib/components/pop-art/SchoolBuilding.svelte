<script lang="ts">
	let { class: className = '' }: { class?: string } = $props();
</script>

<div class="flex flex-col items-center select-none {className}">
	<svg
		viewBox="0 0 160 140"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		class="w-32 md:w-40 h-auto drop-shadow-[3px_3px_0px_#111111]"
	>
		<!-- Ground line -->
		<line x1="10" y1="130" x2="150" y2="130" stroke="#111111" stroke-width="3" stroke-linecap="round" />

		<!-- Main Building Body (Cream #FFF6E5) -->
		<rect x="25" y="60" width="110" height="70" rx="4" fill="#FFF6E5" stroke="#111111" stroke-width="3" />

		<!-- Central Clock Tower / Peak (Bright Yellow #FFD928) -->
		<polygon points="80,18 55,48 105,48" fill="#F36DAF" stroke="#111111" stroke-width="3" />
		<rect x="62" y="48" width="36" height="24" fill="#FFD928" stroke="#111111" stroke-width="3" />

		<!-- Clock face -->
		<circle cx="80" cy="60" r="7" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
		<line x1="80" y1="60" x2="80" y2="56" stroke="#111111" stroke-width="1.5" stroke-linecap="round" />
		<line x1="80" y1="60" x2="83" y2="60" stroke="#111111" stroke-width="1.5" stroke-linecap="round" />

		<!-- Little Flag on top (Electric Blue #1261F3) -->
		<line x1="80" y1="18" x2="80" y2="6" stroke="#111111" stroke-width="2" />
		<polygon points="80,6 94,11 80,16" fill="#1261F3" stroke="#111111" stroke-width="1.5" />

		<!-- Left Wing Roof & Right Wing Roof -->
		<polygon points="20,60 50,42 80,60" fill="#FFD928" stroke="#111111" stroke-width="2.5" />
		<polygon points="80,60 110,42 140,60" fill="#FFD928" stroke="#111111" stroke-width="2.5" />

		<!-- Classroom Windows -->
		<!-- Left Windows -->
		<rect x="35" y="74" width="16" height="18" rx="2" fill="#38BDF8" stroke="#111111" stroke-width="2" />
		<line x1="43" y1="74" x2="43" y2="92" stroke="#111111" stroke-width="1" />
		<line x1="35" y1="83" x2="51" y2="83" stroke="#111111" stroke-width="1" />

		<!-- Right Windows -->
		<rect x="109" y="74" width="16" height="18" rx="2" fill="#38BDF8" stroke="#111111" stroke-width="2" />
		<line x1="117" y1="74" x2="117" y2="92" stroke="#111111" stroke-width="1" />
		<line x1="109" y1="83" x2="125" y2="83" stroke="#111111" stroke-width="1" />

		<!-- Main Entrance Double Doors (Electric Blue #1261F3) -->
		<rect x="68" y="98" width="24" height="32" rx="2" fill="#1261F3" stroke="#111111" stroke-width="2.5" />
		<line x1="80" y1="98" x2="80" y2="130" stroke="#111111" stroke-width="1.5" />
		<circle cx="76" cy="114" r="1.5" fill="#FFD928" />
		<circle cx="84" cy="114" r="1.5" fill="#FFD928" />

		<!-- Small Bushes -->
		<circle cx="22" cy="126" r="7" fill="#43D9A0" stroke="#111111" stroke-width="2" />
		<circle cx="138" cy="126" r="7" fill="#43D9A0" stroke="#111111" stroke-width="2" />
	</svg>
</div>

