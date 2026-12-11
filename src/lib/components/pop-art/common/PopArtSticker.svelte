<script lang="ts">
	export type StickerVariant =
		| 'lightning'
		| 'squiggle'
		| 'cursor'
		| 'trophy'
		| 'megaphone'
		| 'heart3d'
		| 'sparkle4'
		| 'pencil'
		| 'smiley';

	let {
		variant,
		class: className = 'w-14 h-14'
	}: {
		variant: StickerVariant;
		class?: string;
	} = $props();
</script>

{#if variant === 'lightning'}
	<!-- Pop-Art Yellow Lightning Bolt (from asfunshapes / rahardicreative) -->
	<svg viewBox="0 0 80 100" fill="none" class="{className} overflow-visible drop-shadow-[3px_3px_0px_#111111]" aria-hidden="true">
		<polygon
			points="44,4 12,54 36,54 24,96 68,42 44,42"
			fill="#FFD91A"
			stroke="#111111"
			stroke-width="4.5"
			stroke-linejoin="round"
		/>
		<path d="M 38 18 L 24 44" stroke="#FFF6E0" stroke-width="3" stroke-linecap="round" />
	</svg>
{:else if variant === 'squiggle'}
	<!-- Pop-Art Wavy Squiggle (from asfunshapes) -->
	<svg viewBox="0 0 120 48" fill="none" class="{className} overflow-visible drop-shadow-[3px_3px_0px_#111111]" aria-hidden="true">
		<path
			d="M 10 30 C 18 8, 30 8, 38 26 C 46 42, 58 42, 66 24 C 74 8, 86 8, 94 26 C 102 40, 110 36, 114 22"
			stroke="#111111"
			stroke-width="14"
			stroke-linecap="round"
		/>
		<path
			d="M 10 30 C 18 8, 30 8, 38 26 C 46 42, 58 42, 66 24 C 74 8, 86 8, 94 26 C 102 40, 110 36, 114 22"
			stroke="#1D5FE8"
			stroke-width="7"
			stroke-linecap="round"
		/>
	</svg>
{:else if variant === 'cursor'}
	<!-- Pop-Art Yellow-Framed Blue Cursor Arrow (from asfunshapes) -->
	<svg viewBox="0 0 80 80" fill="none" class="{className} overflow-visible drop-shadow-[3px_3px_0px_#111111]" aria-hidden="true">
		<polygon
			points="14,10 68,32 45,42 58,58 46,68 33,52 20,66"
			fill="#FFD91A"
			stroke="#111111"
			stroke-width="4"
			stroke-linejoin="round"
		/>
		<polygon
			points="21,19 56,33 40,40 51,55 44,61 33,46 24,56"
			fill="#1D5FE8"
			stroke="#111111"
			stroke-width="2.5"
			stroke-linejoin="round"
		/>
	</svg>
{:else if variant === 'trophy'}
	<!-- Pop-Art Golden Trophy (from xavierastudio) -->
	<svg viewBox="0 0 90 96" fill="none" class="{className} overflow-visible drop-shadow-[3px_3px_0px_#111111]" aria-hidden="true">
		<!-- Handles -->
		<path d="M 24 22 C 10 22, 10 44, 26 44" stroke="#111111" stroke-width="7" stroke-linecap="round" />
		<path d="M 24 22 C 10 22, 10 44, 26 44" stroke="#FFD91A" stroke-width="3" stroke-linecap="round" />
		<path d="M 66 22 C 80 22, 80 44, 64 44" stroke="#111111" stroke-width="7" stroke-linecap="round" />
		<path d="M 66 22 C 80 22, 80 44, 64 44" stroke="#FFD91A" stroke-width="3" stroke-linecap="round" />
		<!-- Cup Body -->
		<path
			d="M 24 14 H 66 V 38 C 66 54, 56 62, 45 62 C 34 62, 24 54, 24 38 Z"
			fill="#FFD91A"
			stroke="#111111"
			stroke-width="4"
			stroke-linejoin="round"
		/>
		<!-- Shine -->
		<line x1="33" y1="22" x2="33" y2="42" stroke="#FFF6E0" stroke-width="3.5" stroke-linecap="round" />
		<!-- Stem & Base -->
		<rect x="40" y="62" width="10" height="12" fill="#FFD91A" stroke="#111111" stroke-width="3.5" />
		<rect x="26" y="74" width="38" height="12" rx="3" fill="#FFF6E0" stroke="#111111" stroke-width="4" />
	</svg>
{:else if variant === 'megaphone'}
	<!-- Pop-Art Pink Megaphone (from xavierastudio) -->
	<svg viewBox="0 0 96 86" fill="none" class="{className} overflow-visible drop-shadow-[3px_3px_0px_#111111]" aria-hidden="true">
		<!-- Handle -->
		<path
			d="M 28 50 L 34 72 L 46 70 L 40 48"
			fill="#1D5FE8"
			stroke="#111111"
			stroke-width="4"
			stroke-linejoin="round"
		/>
		<!-- Cone Body -->
		<path
			d="M 16 36 L 68 14 L 78 58 L 22 48 Z"
			fill="#F472B6"
			stroke="#111111"
			stroke-width="4"
			stroke-linejoin="round"
		/>
		<!-- Front Rim -->
		<ellipse cx="73" cy="36" rx="8" ry="22" fill="#FFD91A" stroke="#111111" stroke-width="4" />
		<!-- Sound Lines -->
		<line x1="86" y1="22" x2="94" y2="18" stroke="#111111" stroke-width="3.5" stroke-linecap="round" />
		<line x1="88" y1="36" x2="96" y2="36" stroke="#111111" stroke-width="3.5" stroke-linecap="round" />
		<line x1="86" y1="50" x2="94" y2="54" stroke="#111111" stroke-width="3.5" stroke-linecap="round" />
	</svg>
{:else if variant === 'heart3d'}
	<!-- Pop-Art 3D Pink Heart (from asfunshapes / xavierastudio) -->
	<svg viewBox="0 0 88 80" fill="none" class="{className} overflow-visible drop-shadow-[3px_3px_0px_#111111]" aria-hidden="true">
		<path
			d="M 44 72 C 44 72, 10 52, 10 28 C 10 15, 20 8, 31 8 C 38 8, 42 12, 44 17 C 46 12, 50 8, 57 8 C 68 8, 78 15, 78 28 C 78 52, 44 72, 44 72 Z"
			fill="#F472B6"
			stroke="#111111"
			stroke-width="4.5"
			stroke-linejoin="round"
		/>
		<path d="M 22 24 C 22 18, 27 15, 32 16" stroke="#FFF6E0" stroke-width="3.5" stroke-linecap="round" />
	</svg>
{:else if variant === 'sparkle4'}
	<!-- Pop-Art 4-Point Sparkle (from asfunshapes / rahardicreative) -->
	<svg viewBox="0 0 80 80" fill="none" class="{className} overflow-visible drop-shadow-[2.5px_2.5px_0px_#111111]" aria-hidden="true">
		<path
			d="M 40 6 Q 42 38 74 40 Q 42 42 40 74 Q 38 42 6 40 Q 38 38 40 6 Z"
			fill="#FFF6E0"
			stroke="#111111"
			stroke-width="4"
			stroke-linejoin="round"
		/>
	</svg>
{:else if variant === 'pencil'}
	<!-- Pop-Art Yellow Retro Pencil (from xavierastudio) -->
	<svg viewBox="0 0 88 88" fill="none" class="{className} overflow-visible drop-shadow-[3px_3px_0px_#111111]" aria-hidden="true">
		<g transform="rotate(-35 44 44)">
			<!-- Eraser -->
			<rect x="34" y="10" width="20" height="12" rx="3" fill="#F472B6" stroke="#111111" stroke-width="3.5" />
			<!-- Ferrule -->
			<rect x="34" y="22" width="20" height="8" fill="#FFF6E0" stroke="#111111" stroke-width="3.5" />
			<!-- Body -->
			<rect x="34" y="30" width="20" height="36" fill="#FFD91A" stroke="#111111" stroke-width="3.5" />
			<line x1="44" y1="30" x2="44" y2="66" stroke="#111111" stroke-width="2" />
			<!-- Tip -->
			<polygon points="34,66 54,66 44,82" fill="#FFF6E0" stroke="#111111" stroke-width="3.5" stroke-linejoin="round" />
			<polygon points="40,75 48,75 44,82" fill="#111111" />
		</g>
	</svg>
{:else if variant === 'smiley'}
	<!-- Pop-Art Retro Smiley Badge (from rahardicreative / asfunshapes) -->
	<svg viewBox="0 0 84 84" fill="none" class="{className} overflow-visible drop-shadow-[3px_3px_0px_#111111]" aria-hidden="true">
		<circle cx="42" cy="42" r="34" fill="#FFD91A" stroke="#111111" stroke-width="4.5" />
		<!-- Eyes -->
		<ellipse cx="32" cy="34" rx="4" ry="7" fill="#111111" />
		<ellipse cx="52" cy="34" rx="4" ry="7" fill="#111111" />
		<!-- Rosy Cheeks -->
		<circle cx="23" cy="46" r="4.5" fill="#F472B6" />
		<circle cx="61" cy="46" r="4.5" fill="#F472B6" />
		<!-- Smile -->
		<path d="M 27 48 C 32 58, 52 58, 57 48" stroke="#111111" stroke-width="4" stroke-linecap="round" />
	</svg>
{/if}

