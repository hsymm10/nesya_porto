<script lang="ts">
	interface Props {
		height?: string;
		class?: string;
	}

	let { height = 'h-5', class: className = '' }: Props = $props();
</script>

<div class="w-full {height} bg-[#FFD91A] border-y-[3px] border-[#111111] overflow-hidden select-none relative {className}">
	<div class="w-full h-full hazard-stripes"></div>
</div>

<style>
	.hazard-stripes {
		background: repeating-linear-gradient(
			-45deg,
			#FFD91A,
			#FFD91A 12px,
			#111111 12px,
			#111111 24px
		);
	}
</style>

