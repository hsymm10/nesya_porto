<script lang="ts" module>
	import { type VariantProps, tv } from 'tailwind-variants';

	export const badgeVariants = tv({
		base: 'inline-flex w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition-all border-[2px] border-[#111111] select-none',
		variants: {
			variant: {
				default: 'bg-[#FFD928] text-[#111111] shadow-[2px_2px_0px_#111111]',
				popYellow: 'bg-[#FFD928] text-[#111111] shadow-[2px_2px_0px_#111111]',
				lime: 'bg-[#FFD928] text-[#111111] shadow-[2px_2px_0px_#111111]',
				pink: 'bg-[#F36DAF] text-[#111111] shadow-[2px_2px_0px_#111111]',
				popPink: 'bg-[#F36DAF] text-[#111111] shadow-[2px_2px_0px_#111111]',
				popGreen: 'bg-[#43D9A0] text-[#111111] shadow-[2px_2px_0px_#111111]',
				popBlue: 'bg-[#1261F3] text-white shadow-[2px_2px_0px_#111111]',
				popCyan: 'bg-[#38BDF8] text-[#111111] shadow-[2px_2px_0px_#111111]',
				popCream: 'bg-[#FFF6E5] text-[#111111] shadow-[2px_2px_0px_#111111]',
				popPurple: 'bg-[#C084FC] text-[#111111] shadow-[2px_2px_0px_#111111]',
				popCapsule:
					'bg-[#FFD928] text-[#111111] shadow-[3px_3px_0px_#111111] px-4 py-1.5 text-sm uppercase tracking-wider font-extrabold rounded-full border-[2.5px] border-[#111111]',
				outline: 'bg-white text-[#111111] shadow-[2px_2px_0px_#111111]',
				secondary: 'bg-[#1261F3] text-white shadow-[2px_2px_0px_#111111]',
				destructive: 'bg-[#EF4444] text-white shadow-[2px_2px_0px_#111111]',
				ghost: 'border-transparent shadow-none hover:bg-black/5',
				link: 'border-transparent shadow-none text-[#111111] underline-offset-4 hover:underline'
			}
		},
		defaultVariants: {
			variant: 'default'
		}
	});

	export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
</script>

<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		href,
		class: className,
		variant = 'default',
		children,
		...restProps
	}: WithElementRef<HTMLAnchorAttributes> & {
		variant?: BadgeVariant;
	} = $props();
</script>

<svelte:element
	this={href ? 'a' : 'span'}
	bind:this={ref}
	data-slot="badge"
	{href}
	class={cn(badgeVariants({ variant }), className)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
