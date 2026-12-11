<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: 'yellow' | 'cream' | 'pink' | 'blue' | 'mint';
		size?: 'sm' | 'md';
		class?: string;
		children?: Snippet;
	}

	let { variant = 'cream', size = 'sm', class: className = '', children }: Props = $props();

	const variantStyles = {
		yellow: 'bg-[#FFD91A] text-[#111111]',
		cream: 'bg-[#FFF6E0] text-[#111111]',
		pink: 'bg-[#F472B6] text-[#111111]',
		blue: 'bg-[#1D5FE8] text-white',
		mint: 'bg-[#3DE8A8] text-[#111111]'
	};

	const sizeStyles = {
		sm: 'px-2.5 py-0.5 text-[11px]',
		md: 'px-3 py-1 text-xs'
	};
</script>

<span
	class="inline-flex items-center justify-center font-black rounded-full border-[2px] border-[#111111] shadow-[1.5px_1.5px_0px_#111111] select-none transition-transform hover:scale-105 {variantStyles[variant]} {sizeStyles[size]} {className}"
>
	{@render children?.()}
</span>

