<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import DomeSkill from './DomeSkill.svelte';
	import GooglyEyes from './skills/GooglyEyes.svelte';
	import ConveyorBelt from './skills/ConveyorBelt.svelte';
	import { locale } from '#lib/i18n/locale.js';
	import { translations } from '#lib/i18n/translations.js';

	let t = $derived(translations[$locale]);

	// Skill categories data (Exactly 4 cards)
	let skillsData = $derived(
		t.skills.items.map((item) => ({
			title: item.title,
			iconType: (item.iconType === 'web' ? 'code' : item.iconType) as 'code' | 'logic' | 'team' | 'design',
			tags: item.tags
		}))
	);

	// 3 copies for seamless infinite circular carousel on ALL screen sizes
	let extendedSkills = $derived([
		...skillsData.map((s, idx) => ({ ...s, origIndex: idx, copy: 0 })),
		...skillsData.map((s, idx) => ({ ...s, origIndex: idx, copy: 1 })),
		...skillsData.map((s, idx) => ({ ...s, origIndex: idx, copy: 2 }))
	]);

	// ==================== INFINITE CIRCULAR CAROUSEL STATE ====================
	let virtualIndex = $state(4); // Starts at canonical copy (4..7)
	let currentIndex = $derived(((virtualIndex % 4) + 4) % 4); // 0..3

	let viewportEl: HTMLDivElement | null = $state(null);
	let trackEl: HTMLDivElement | null = $state(null);
	let sectionEl: HTMLElement | null = $state(null);
	let viewportWidth = $state(1080);

	// Card measurement
	const cardWidth = 250;
	const cardGap = 18;
	const step = cardWidth + cardGap; // 268px
	const totalTrackWidth = 4 * cardWidth + 3 * cardGap; // 1054px

	// Drag state
	let isDragging = $state(false);
	let dragStartX = 0;
	let dragDeltaX = $state(0);
	let hasMoved = $state(false);
	let lastPointerX = 0;
	let lastPointerTime = 0;
	let pointerVelocity = 0;

	// Animation & Transitions
	let isTransitioning = $state(true);
	let isHovered = $state(false);
	let isFocused = $state(false);
	let isVisible = $state(true);
	let prefersReducedMotion = $state(false);
	let isPausedByUser = $state(false);

	let autoplayTimer: ReturnType<typeof setInterval> | null = null;
	let resumeTimer: ReturnType<typeof setTimeout> | null = null;

	// Dynamic offset calculation (allows smooth left/right scrolling on ALL viewports)
	let trackOffset = $derived.by(() => {
		if (viewportWidth >= totalTrackWidth) {
			// Desktop: at virtualIndex=4, all 4 canonical cards (4..7) sit centered like the mockup
			const centerOffset = (viewportWidth - totalTrackWidth) / 2;
			return centerOffset - (virtualIndex - 4) * step + dragDeltaX;
		}
		// Tablet & Mobile: center the active card
		const activeCenter = (viewportWidth - cardWidth) / 2 - virtualIndex * step;
		return activeCenter + dragDeltaX;
	});

	function normalizeVirtualIndex() {
		if (virtualIndex >= 8) {
			isTransitioning = false;
			virtualIndex = virtualIndex - 4;
		} else if (virtualIndex < 4) {
			isTransitioning = false;
			virtualIndex = virtualIndex + 4;
		}
	}

	function handleTransitionEnd(e: TransitionEvent) {
		if (e.target !== trackEl || e.propertyName !== 'transform') return;
		normalizeVirtualIndex();
	}

	function goToIndex(idx: number, smooth = true) {
		const targetOrig = ((idx % 4) + 4) % 4;
		isTransitioning = smooth;
		virtualIndex = 4 + targetOrig;
	}

	function next() {
		isTransitioning = true;
		if (virtualIndex >= 8) {
			normalizeVirtualIndex();
			requestAnimationFrame(() => {
				isTransitioning = true;
				virtualIndex += 1;
			});
		} else {
			virtualIndex += 1;
		}
	}

	function prev() {
		isTransitioning = true;
		if (virtualIndex <= 3) {
			normalizeVirtualIndex();
			requestAnimationFrame(() => {
				isTransitioning = true;
				virtualIndex -= 1;
			});
		} else {
			virtualIndex -= 1;
		}
	}

	// ==================== AUTOPLAY ====================
	function startAutoplay() {
		if (autoplayTimer) clearInterval(autoplayTimer);
		if (prefersReducedMotion || isHovered || isDragging || isFocused || !isVisible || isPausedByUser) {
			return;
		}
		autoplayTimer = setInterval(() => {
			next();
		}, 3800);
	}

	function stopAutoplay() {
		if (autoplayTimer) {
			clearInterval(autoplayTimer);
			autoplayTimer = null;
		}
	}

	function restartAutoplayDelayed(delayMs = 2000) {
		if (resumeTimer) clearTimeout(resumeTimer);
		stopAutoplay();
		resumeTimer = setTimeout(() => {
			startAutoplay();
		}, delayMs);
	}

	// ==================== POINTER DRAG & SWIPE ====================
	function handlePointerDown(e: PointerEvent) {
		if (e.button !== 0) return;
		isDragging = true;
		hasMoved = false;
		dragStartX = e.clientX;
		dragDeltaX = 0;
		lastPointerX = e.clientX;
		lastPointerTime = Date.now();
		pointerVelocity = 0;
		isTransitioning = false;

		stopAutoplay();

		if (viewportEl) {
			try {
				viewportEl.setPointerCapture(e.pointerId);
			} catch (_) {}
		}
	}

	function handlePointerMove(e: PointerEvent) {
		if (!isDragging) return;
		const dx = e.clientX - dragStartX;
		if (Math.abs(dx) > 6) {
			hasMoved = true;
		}
		dragDeltaX = dx;

		const now = Date.now();
		const dt = now - lastPointerTime;
		if (dt > 10) {
			pointerVelocity = (e.clientX - lastPointerX) / dt;
			lastPointerX = e.clientX;
			lastPointerTime = now;
		}
	}

	function handlePointerUp(e: PointerEvent) {
		if (!isDragging) return;
		isDragging = false;
		if (viewportEl) {
			try {
				viewportEl.releasePointerCapture(e.pointerId);
			} catch (_) {}
		}

		isTransitioning = true;
		const projected = dragDeltaX + pointerVelocity * 120;
		if (Math.abs(projected) > step * 0.22) {
			const slideDelta = Math.max(-2, Math.min(2, Math.round(-projected / step) || (projected < 0 ? 1 : -1)));
			virtualIndex = Math.max(2, Math.min(9, virtualIndex + slideDelta));
		}

		dragDeltaX = 0;
		restartAutoplayDelayed(2000);
	}

	// ==================== WHEEL / TRACKPAD ====================
	let wheelTimeout: ReturnType<typeof setTimeout> | null = null;
	function handleWheel(e: WheelEvent) {
		if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
			e.preventDefault();
			stopAutoplay();

			if (!wheelTimeout) {
				if (e.deltaX > 25) {
					next();
				} else if (e.deltaX < -25) {
					prev();
				}
				wheelTimeout = setTimeout(() => {
					wheelTimeout = null;
					restartAutoplayDelayed(2000);
				}, 350);
			}
		}
	}

	// ==================== KEYBOARD NAVIGATION ====================
	function handleKeyDown(e: KeyboardEvent) {
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			stopAutoplay();
			prev();
			restartAutoplayDelayed(2500);
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			stopAutoplay();
			next();
			restartAutoplayDelayed(2500);
		}
	}

	// ==================== LIFECYCLE ====================
	let resizeObserver: ResizeObserver | null = null;
	let intersectionObserver: IntersectionObserver | null = null;

	function handleVisibilityChange() {
		if (document.hidden) {
			stopAutoplay();
		} else {
			startAutoplay();
		}
	}

	onMount(() => {
		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		prefersReducedMotion = mediaQuery.matches;

		if (viewportEl) {
			viewportWidth = viewportEl.clientWidth;
			resizeObserver = new ResizeObserver((entries) => {
				for (const entry of entries) {
					viewportWidth = entry.contentRect.width;
				}
			});
			resizeObserver.observe(viewportEl);
		}

		if (sectionEl) {
			intersectionObserver = new IntersectionObserver(
				(entries) => {
					for (const entry of entries) {
						isVisible = entry.isIntersecting;
						if (isVisible) {
							startAutoplay();
						} else {
							stopAutoplay();
						}
					}
				},
				{ threshold: 0.25 }
			);
			intersectionObserver.observe(sectionEl);
		}

		document.addEventListener('visibilitychange', handleVisibilityChange);
		startAutoplay();
	});

	onDestroy(() => {
		stopAutoplay();
		if (resumeTimer) clearTimeout(resumeTimer);
		if (resizeObserver) resizeObserver.disconnect();
		if (intersectionObserver) intersectionObserver.disconnect();
		if (typeof document !== 'undefined') {
			document.removeEventListener('visibilitychange', handleVisibilityChange);
		}
	});
</script>

<section
	id="skills"
	bind:this={sectionEl}
	class="bg-[#F472B6] relative border-b-[3.5px] border-[#111111] pt-0 select-none isolate overflow-x-clip"
	style="overflow-x: clip;"
	aria-label="Skills Section"
>
	<!-- Visually Hidden Play/Pause for Screen Readers -->
	<button
		type="button"
		class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-2 focus:border-2 focus:border-black"
		onclick={() => {
			isPausedByUser = !isPausedByUser;
			if (isPausedByUser) stopAutoplay();
			else startAutoplay();
		}}
	>
		{isPausedByUser ? 'Putar Carousel Otomatis' : 'Jeda Carousel Otomatis'}
	</button>

	<!-- ==================== LAYER 1: BACKGROUND & HAZARD STRIPES ==================== -->
	<!-- Top Single Hazard Stripe -->
	<div class="w-full h-3.5 sm:h-4 bg-[#FFD91A] border-b-[3px] border-[#111111] overflow-hidden relative z-0">
		<div
			class="w-full h-full"
			style="background: repeating-linear-gradient(-45deg, #FFD91A, #FFD91A 10px, #111111 10px, #111111 20px);"
		></div>
	</div>

	<!-- Top Left Halftone Dots Pattern (Subtle Pop Art Accent) -->
	<div
		class="absolute top-4 left-0 w-64 h-64 pointer-events-none opacity-25 z-0"
		aria-hidden="true"
		style="background-image: radial-gradient(#111111 2px, transparent 2px); background-size: 14px 14px; mask-image: radial-gradient(circle at 0% 0%, black 40%, transparent 80%); -webkit-mask-image: radial-gradient(circle at 0% 0%, black 40%, transparent 80%);"
	></div>

	<!-- ==================== LAYER 2: TOP-LEFT & TOP-RIGHT DECORATIONS (FROM bagian3.webp) ==================== -->
	<!-- Top-Left Pink Halftone Wave + Yellow Burst Star + Sparkle -->
	<div
		class="absolute top-[15px] sm:top-[17px] left-0 z-10 pointer-events-none select-none hidden sm:block w-44 md:w-56 lg:w-64 xl:w-72"
		aria-hidden="true"
	>
		<img src="/images/skills/v2/top_left_wave.png" alt="" class="w-full h-auto object-contain object-left-top" />
	</div>

	<!-- Top-Right Sparkle + Yellow Lightning Bolt -->
	<div
		class="absolute top-6 right-6 sm:right-10 lg:right-12 z-20 pointer-events-none select-none hidden sm:block w-24 md:w-28 lg:w-36"
		aria-hidden="true"
	>
		<img src="/images/skills/v2/top_right_spark_bolt.png" alt="" class="w-full h-auto object-contain" />
	</div>

	<!-- Top-Right Cream Cloud (Flush to right edge) -->
	<div
		class="absolute top-36 -right-1 z-10 pointer-events-none select-none hidden xl:block w-28 2xl:w-36"
		aria-hidden="true"
	>
		<img src="/images/skills/v2/top_right_cloud.png" alt="" class="w-full h-auto object-contain object-right" />
	</div>

	<!-- ==================== LAYER 2: ROBOT ARM MACHINE (BOTTOM LEFT, FROM bagian3.webp) ==================== -->
	<div
		class="absolute left-0 bottom-[50px] z-10 pointer-events-none select-none hidden xl:block"
		aria-hidden="true"
	>
		<img src="/images/skills/v2/left_machine.png" alt="" class="h-[220px] min-[1360px]:h-[265px] 2xl:h-[305px] w-auto object-contain object-left-bottom" />
	</div>

	<!-- ==================== LAYER 2: FACTORY CHIMNEY MACHINE (BOTTOM RIGHT, FROM bagian3.webp) ==================== -->
	<div
		class="absolute right-0 bottom-[50px] z-10 pointer-events-none select-none hidden xl:block"
		aria-hidden="true"
	>
		<img src="/images/skills/v2/right_machine.png" alt="" class="h-[220px] min-[1360px]:h-[265px] 2xl:h-[305px] w-auto object-contain object-right-bottom" />
	</div>

	<!-- ==================== LAYER 3: MAIN CONTENT (CENTERED & UNTOUCHED BY DECORATIONS) ==================== -->
	<div class="w-full max-w-[1140px] mx-auto px-4 sm:px-6 relative z-30 pt-7 pb-20 sm:pb-24 flex flex-col items-center">
		<!-- ==================== SECTION HEADING ==================== -->
		<div class="flex flex-col items-center mb-5 relative">
			<!-- Cartoon Googly Eyes with Cursor Tracking -->
			<div class="z-30 scale-110">
				<GooglyEyes />
			</div>

			<!-- Slender Yellow Pill Header + Yellow Comic Burst Rays -->
			<div class="relative flex items-center justify-center -mt-1.5">
				<!-- Left Comic Action Burst Rays (Chunky Yellow #FFD91A) -->
				<div class="absolute -left-14 sm:-left-16 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-12 h-12 sm:w-14 sm:h-14 overflow-visible" viewBox="0 0 48 48">
						<line x1="40" y1="18" x2="10" y2="8" stroke="#111111" stroke-width="8" stroke-linecap="round" />
						<line x1="40" y1="18" x2="10" y2="8" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="42" y1="24" x2="8" y2="24" stroke="#111111" stroke-width="8" stroke-linecap="round" />
						<line x1="42" y1="24" x2="8" y2="24" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="40" y1="30" x2="10" y2="40" stroke="#111111" stroke-width="8" stroke-linecap="round" />
						<line x1="40" y1="30" x2="10" y2="40" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
					</svg>
				</div>

				<!-- Main Yellow Pill Header (#FFD91A) -->
				<div
					class="relative bg-[#FFD91A] px-11 sm:px-14 py-2 sm:py-2.5 rounded-full border-[3.5px] border-[#111111] shadow-[5px_5px_0px_#111111] z-20 flex items-center gap-3"
				>
					<span class="text-white text-base font-black drop-shadow-[1.5px_1.5px_0px_#111111]">✦</span>
					<h2
						class="font-display font-black italic text-3xl sm:text-[42px] tracking-wider text-white uppercase m-0 leading-none"
						style="-webkit-text-stroke: 2.5px #111111; text-shadow: 3px 3px 0px #0B1F7A;"
					>
						{t.skills.title}
					</h2>
					<span class="text-white text-base font-black drop-shadow-[1.5px_1.5px_0px_#111111]">✦</span>
				</div>

				<!-- Right Comic Action Burst Rays (Chunky Yellow #FFD91A) -->
				<div class="absolute -right-14 sm:-right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-12 h-12 sm:w-14 sm:h-14 overflow-visible" viewBox="0 0 48 48">
						<line x1="8" y1="18" x2="38" y2="8" stroke="#111111" stroke-width="8" stroke-linecap="round" />
						<line x1="8" y1="18" x2="38" y2="8" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="6" y1="24" x2="40" y2="24" stroke="#111111" stroke-width="8" stroke-linecap="round" />
						<line x1="6" y1="24" x2="40" y2="24" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="8" y1="30" x2="38" y2="40" stroke="#111111" stroke-width="8" stroke-linecap="round" />
						<line x1="8" y1="30" x2="38" y2="40" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
					</svg>
				</div>
			</div>

			<!-- Cream Subtitle Capsule Pill (#FFF6E0) -->
			<div class="relative -mt-2 z-30">
				<div class="bg-[#FFF6E0] text-[#111111] px-5 py-1 rounded-full border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] text-xs sm:text-sm font-black tracking-tight flex items-center gap-1.5">
					<span>{t.skills.subtitle}</span>
					<span class="text-sm">✨</span>
				</div>
			</div>
		</div>

		<!-- ==================== 4. INFINITE CIRCULAR CAROUSEL VIEWPORT ==================== -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div
			bind:this={viewportEl}
			class="carousel-viewport w-full max-w-[1066px] mx-auto overflow-hidden relative py-4 px-0 select-none touch-pan-y {isDragging ? 'cursor-grabbing' : 'cursor-grab'}"
			role="region"
			aria-roledescription="carousel"
			aria-label="Interactive Skills Carousel"
			onwheel={handleWheel}
			onpointerdown={handlePointerDown}
			onpointermove={handlePointerMove}
			onpointerup={handlePointerUp}
			onpointercancel={handlePointerUp}
			onkeydown={handleKeyDown}
			onmouseenter={() => {
				isHovered = true;
				stopAutoplay();
			}}
			onmouseleave={() => {
				isHovered = false;
				restartAutoplayDelayed(1500);
			}}
			onfocusin={() => {
				isFocused = true;
				stopAutoplay();
			}}
			onfocusout={() => {
				isFocused = false;
				restartAutoplayDelayed(2000);
			}}
			style={isDragging || virtualIndex !== 4 || viewportWidth < totalTrackWidth ? 'mask-image: linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent); -webkit-mask-image: linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent);' : ''}
		>
			<!-- Carousel Track with Infinite Circular Sliding -->
			<div
				bind:this={trackEl}
				ontransitionend={handleTransitionEnd}
				class="carousel-track flex items-stretch gap-[18px] will-change-transform {isTransitioning ? 'transition-transform duration-400 ease-out' : ''}"
				style="transform: translate3d({trackOffset}px, 0, 0);"
			>
				{#each extendedSkills as skill, i (`${skill.copy}-${skill.origIndex}`)}
					{@const isDuplicate = skill.copy !== 1}
					<div
						class="shrink-0 w-[250px] flex justify-center py-2"
						role="group"
						aria-roledescription="slide"
						aria-label="{skill.origIndex + 1} dari 4"
						aria-hidden={isDuplicate ? 'true' : undefined}
					>
						<DomeSkill
							title={skill.title}
							iconType={skill.iconType}
							tags={skill.tags}
							isActive={skill.origIndex === currentIndex}
						/>
					</div>
				{/each}
			</div>
		</div>

		<!-- ==================== 5. CAROUSEL DOTS INDICATOR ==================== -->
		<div class="flex items-center justify-center gap-2.5 mt-5 sm:mt-6 mb-1 z-30 relative" role="tablist" aria-label="Skills navigation">
			{#each skillsData as skill, idx}
				<button
					type="button"
					role="tab"
					aria-selected={currentIndex === idx}
					aria-label="Pilih skill {skill.title}"
					onclick={() => goToIndex(idx)}
					class="transition-all duration-300 cursor-pointer {currentIndex === idx ? 'w-8 h-2.5 rounded-full bg-[#FFD91A] border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111]' : 'size-2.5 rounded-full bg-[#111111]/30 hover:bg-[#111111]/60'}"
				></button>
			{/each}
		</div>
	</div>

	<!-- ==================== LAYER 1: BOTTOM CONVEYOR BELT ==================== -->
	<div class="w-full absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
		<ConveyorBelt />
	</div>
</section>

<style>
	/* Disable hover transforms while dragging */
	.cursor-grabbing :global(.skill-card) {
		pointer-events: none;
	}
</style>
