<script lang="ts" module>
	import { type VariantProps, tv } from 'tailwind-variants';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	export const buttonVariants = tv({
		base: "inline-flex shrink-0 items-center justify-center gap-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all outline-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 cursor-pointer select-none",
		variants: {
			variant: {
				default:
					'bg-[#FFD928] text-[#111111] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]',
				popYellow:
					'bg-[#FFD928] text-[#111111] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]',
				popPink:
					'bg-[#F36DAF] text-[#111111] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]',
				popBlue:
					'bg-[#1261F3] text-white border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]',
				popGreen:
					'bg-[#43D9A0] text-[#111111] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]',
				popCream:
					'bg-[#FFF6E5] text-[#111111] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]',
				popOutline:
					'bg-white text-[#111111] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]',
				secondary:
					'bg-[#1261F3] text-white border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]',
				accent:
					'bg-[#F36DAF] text-[#111111] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]',
				outline:
					'bg-[#FFF6E5] text-[#111111] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111]',
				destructive:
					'bg-[#EF4444] text-white border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111]',
				ghost: 'border-transparent shadow-none hover:bg-black/5 hover:text-black',
				link: 'text-[#111111] underline-offset-4 hover:underline'
			},
			size: {
				default: 'h-10 px-5 py-2',
				xs: 'h-7 px-2.5 text-xs rounded-md',
				sm: 'h-8 px-3 text-xs rounded-lg',
				lg: 'h-12 px-7 text-base rounded-2xl',
				icon: 'size-10 rounded-full',
				'icon-xs': 'size-6 rounded-full',
				'icon-sm': 'size-8 rounded-full',
				'icon-lg': 'size-12 rounded-full'
			}
		},
		defaultVariants: {
			variant: 'default',
			size: 'default'
		}
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
	export type ButtonSize = VariantProps<typeof buttonVariants>['size'];

	export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
		WithElementRef<HTMLAnchorAttributes> & {
			variant?: ButtonVariant;
			size?: ButtonSize;
		};
</script>

<script lang="ts">
	let {
		class: className,
		variant = 'default',
		size = 'default',
		ref = $bindable(null),
		href = undefined,
		type = 'button',
		disabled,
		children,
		...restProps
	}: ButtonProps = $props();
</script>

{#if href}
	<a
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		href={disabled ? undefined : href}
		aria-disabled={disabled}
		role={disabled ? 'link' : undefined}
		tabindex={disabled ? -1 : undefined}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		{type}
		{disabled}
		{...restProps}
	>
		{@render children?.()}
	</button>
{/if}
