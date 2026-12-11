<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import DomeSkill from './DomeSkill.svelte';
	import GooglyEyes from './skills/GooglyEyes.svelte';
	import ConveyorBelt from './skills/ConveyorBelt.svelte';
	import SkillsLeftMachine from './skills/SkillsLeftMachine.svelte';
	import SkillsRightMachine from './skills/SkillsRightMachine.svelte';
	import PopArtSticker from '#lib/components/pop-art/common/PopArtSticker.svelte';

	// Skill categories data (Exactly 4 cards)
	const skillsData = [
		{
			title: 'Web Development',
			iconType: 'code' as const,
			tags: ['Laravel', 'SvelteKit', 'PHP', 'Tailwind CSS']
		},
		{
			title: 'UI / UX Design',
			iconType: 'design' as const,
			tags: ['Figma', 'Design System', 'Prototyping']
		},
		{
			title: 'Problem Solving',
			iconType: 'logic' as const,
			tags: ['Logic', 'Debugging', 'Optimization']
		},
		{
			title: 'Soft Skills',
			iconType: 'team' as const,
			tags: ['Communication', 'Teamwork', 'Time Management']
		}
	];

	// ==================== CONTAINED SLIDER STATE ====================
	let currentIndex = $state(0); // 0, 1, 2, 3

	let viewportEl: HTMLDivElement | null = $state(null);
	let trackEl: HTMLDivElement | null = $state(null);
	let sectionEl: HTMLElement | null = $state(null);
	let viewportWidth = $state(1040);

	// Card measurement
	const cardWidth = 240;
	const cardGap = 20;
	const totalTrackWidth = 4 * cardWidth + 3 * cardGap; // 1020px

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

	// Dynamic offset calculation
	let trackOffset = $derived.by(() => {
		// Case A: Desktop where viewport fits all 4 cards comfortably (≥ 1040px)
		if (viewportWidth >= totalTrackWidth) {
			const centerOffset = (viewportWidth - totalTrackWidth) / 2;
			// Add slight rubber-band if dragged, capped at ±25px
			const clampedDrag = Math.max(-25, Math.min(25, dragDeltaX * 0.25));
			return centerOffset + clampedDrag;
		}

		// Case B: Mobile (< 640px) - Center the active card
		if (viewportWidth < 640) {
			const activeCenter = (viewportWidth - cardWidth) / 2 - currentIndex * (cardWidth + cardGap);
			const maxOffset = (viewportWidth - cardWidth) / 2;
			const minOffset = (viewportWidth - cardWidth) / 2 - 3 * (cardWidth + cardGap);
			const raw = activeCenter + dragDeltaX;
			if (raw > maxOffset) return maxOffset + (raw - maxOffset) * 0.3;
			if (raw < minOffset) return minOffset + (raw - minOffset) * 0.3;
			return raw;
		}

		// Case C: Tablet (640px to totalTrackWidth) - Bounded start-to-end sliding
		const maxScroll = totalTrackWidth - viewportWidth;
		const step = maxScroll / 3;
		const targetBase = -currentIndex * step;
		const maxOffset = 0;
		const minOffset = -maxScroll;
		const raw = targetBase + dragDeltaX;

		if (raw > maxOffset) return maxOffset + (raw - maxOffset) * 0.3;
		if (raw < minOffset) return minOffset + (raw - minOffset) * 0.3;
		return raw;
	});

	function goToIndex(idx: number, smooth = true) {
		isTransitioning = smooth;
		currentIndex = Math.max(0, Math.min(3, idx));
	}

	function next() {
		if (currentIndex >= 3) {
			goToIndex(0); // loop back to first
		} else {
			goToIndex(currentIndex + 1);
		}
	}

	function prev() {
		if (currentIndex <= 0) {
			goToIndex(3); // loop back to last
		} else {
			goToIndex(currentIndex - 1);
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
		const projected = dragDeltaX + pointerVelocity * 100;

		if (viewportWidth < 640) {
			const step = cardWidth + cardGap;
			if (projected < -step * 0.25) {
				goToIndex(currentIndex + 1);
			} else if (projected > step * 0.25) {
				goToIndex(currentIndex - 1);
			} else {
				goToIndex(currentIndex);
			}
		} else if (viewportWidth < totalTrackWidth) {
			const step = (totalTrackWidth - viewportWidth) / 3;
			if (projected < -step * 0.3) {
				goToIndex(currentIndex + 1);
			} else if (projected > step * 0.3) {
				goToIndex(currentIndex - 1);
			} else {
				goToIndex(currentIndex);
			}
		} else {
			goToIndex(currentIndex);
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

	<!-- ==================== LAYER 2: POP ART BURST STAR (TOP LEFT, PURE SVG) ==================== -->
	<!-- Crisp vector star, zero artifacts, positioned cleanly above halftone dots -->
	<div
		class="absolute top-10 sm:top-12 left-5 sm:left-8 lg:left-12 xl:left-14 z-20 pointer-events-none select-none hidden sm:block w-16 md:w-20 lg:w-24 xl:w-28"
		aria-hidden="true"
	>
		<svg viewBox="0 0 120 120" class="w-full h-auto overflow-visible drop-shadow-[3px_3px_0px_#111111]">
			<polygon
				points="60,6 70,35 98,18 84,46 114,52 86,68 106,92 75,84 74,114 55,88 30,108 38,77 8,72 34,54 14,28 45,38"
				fill="#FFD91A"
				stroke="#111111"
				stroke-width="4.5"
				stroke-linejoin="round"
			/>
			<line x1="46" y1="82" x2="54" y2="96" stroke="#111111" stroke-width="3.5" stroke-linecap="round" />
		</svg>
	</div>

	<!-- Top-Right Balancing Lightning + Sparkle Stickers -->
	<div
		class="absolute top-12 right-6 sm:right-10 lg:right-14 z-20 pointer-events-none select-none hidden sm:flex items-center gap-3 rotate-12"
		aria-hidden="true"
	>
		<PopArtSticker variant="sparkle4" class="w-8 h-8 -mt-6" />
		<PopArtSticker variant="lightning" class="w-12 h-14 lg:w-14 lg:h-16" />
	</div>

	<!-- ==================== LAYER 2: ROBOT ARM MACHINE (BOTTOM LEFT, PURE SVG) ==================== -->
	<!-- Sits cleanly above conveyor belt (bottom-12), hidden below xl so carousel never collides -->
	<div
		class="absolute left-0 bottom-12 z-10 pointer-events-none select-none hidden xl:block w-[105px] min-[1360px]:w-[140px] 2xl:w-[175px]"
		aria-hidden="true"
	>
		<SkillsLeftMachine />
	</div>

	<!-- ==================== LAYER 2: FACTORY CHIMNEY MACHINE (BOTTOM RIGHT, PURE SVG) ==================== -->
	<!-- Sits flush at right-0 above conveyor belt (bottom-12), hidden below xl so carousel never collides -->
	<div
		class="absolute right-0 bottom-12 z-10 pointer-events-none select-none hidden xl:block w-[108px] min-[1360px]:w-[145px] 2xl:w-[180px]"
		aria-hidden="true"
	>
		<SkillsRightMachine />
	</div>

	<!-- ==================== LAYER 3: MAIN CONTENT (CENTERED & UNTOUCHED BY DECORATIONS) ==================== -->
	<div class="w-full max-w-[1100px] mx-auto px-4 sm:px-6 relative z-30 pt-8 pb-24 sm:pb-28 flex flex-col items-center">
		<!-- ==================== SECTION HEADING ==================== -->
		<div class="flex flex-col items-center mb-6 relative">
			<!-- Cartoon Googly Eyes with Cursor Tracking -->
			<div class="z-30">
				<GooglyEyes />
			</div>

			<!-- Slender Yellow Pill Header + Comic Burst Rays -->
			<div class="relative flex items-center justify-center -mt-1">
				<!-- Left Comic Action Burst Rays -->
				<div class="absolute -left-11 sm:-left-13 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-10 h-10 overflow-visible" viewBox="0 0 40 40">
						<line x1="36" y1="20" x2="6" y2="7" stroke="#111111" stroke-width="6" stroke-linecap="round" />
						<line x1="36" y1="20" x2="6" y2="7" stroke="white" stroke-width="3" stroke-linecap="round" />
						<line x1="38" y1="20" x2="4" y2="20" stroke="#111111" stroke-width="6" stroke-linecap="round" />
						<line x1="38" y1="20" x2="4" y2="20" stroke="white" stroke-width="3" stroke-linecap="round" />
						<line x1="36" y1="20" x2="6" y2="33" stroke="#111111" stroke-width="6" stroke-linecap="round" />
						<line x1="36" y1="20" x2="6" y2="33" stroke="white" stroke-width="3" stroke-linecap="round" />
					</svg>
				</div>

				<!-- Main Slender Yellow Pill Header (#FFD91A) -->
				<div
					class="relative bg-[#FFD91A] px-12 sm:px-16 py-2 sm:py-2.5 rounded-full border-[3.5px] border-[#111111] shadow-[5px_5px_0px_#111111] z-20 flex items-center gap-4"
				>
					<span class="size-2 rounded-full bg-[#111111] inline-block shadow-[1px_1px_0px_white]"></span>
					<h2 class="font-display font-black text-2xl sm:text-3xl tracking-wider text-[#111111] uppercase m-0 leading-tight">
						SKILLS
					</h2>
					<span class="size-2 rounded-full bg-[#111111] inline-block shadow-[1px_1px_0px_white]"></span>
				</div>

				<!-- Right Comic Action Burst Rays -->
				<div class="absolute -right-11 sm:-right-13 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-10 h-10 overflow-visible" viewBox="0 0 40 40">
						<line x1="4" y1="20" x2="34" y2="7" stroke="#111111" stroke-width="6" stroke-linecap="round" />
						<line x1="4" y1="20" x2="34" y2="7" stroke="white" stroke-width="3" stroke-linecap="round" />
						<line x1="2" y1="20" x2="36" y2="20" stroke="#111111" stroke-width="6" stroke-linecap="round" />
						<line x1="2" y1="20" x2="36" y2="20" stroke="white" stroke-width="3" stroke-linecap="round" />
						<line x1="4" y1="20" x2="34" y2="33" stroke="#111111" stroke-width="6" stroke-linecap="round" />
						<line x1="4" y1="20" x2="34" y2="33" stroke="white" stroke-width="3" stroke-linecap="round" />
					</svg>
				</div>
			</div>

			<!-- Cream Subtitle Capsule Pill (#FFF6E0) -->
			<div class="relative mt-2.5 z-30">
				<div class="bg-[#FFF6E0] text-[#111111] px-5 py-1 rounded-full border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] text-xs sm:text-sm font-black tracking-tight flex items-center gap-1.5 rotate-[-0.5deg]">
					<span>My Toolkit & Superpowers!</span>
					<span class="text-sm">⚡</span>
				</div>
			</div>
		</div>

		<!-- ==================== 4. CONTAINED / INSET CAROUSEL VIEWPORT ==================== -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div
			bind:this={viewportEl}
			class="carousel-viewport w-full max-w-[1052px] mx-auto overflow-hidden relative py-4 px-1 select-none touch-pan-y {isDragging ? 'cursor-grabbing' : 'cursor-grab'}"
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
			style={viewportWidth < totalTrackWidth - 30 ? 'mask-image: linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent); -webkit-mask-image: linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent);' : ''}
		>
			<!-- Carousel Track with bounded sliding -->
			<div
				bind:this={trackEl}
				class="flex items-stretch gap-5 will-change-transform {isTransitioning ? 'transition-transform duration-400 ease-out' : ''}"
				style="transform: translate3d({trackOffset}px, 0, 0);"
			>
				{#each skillsData as skill, i}
					<div
						class="shrink-0 w-[240px] flex justify-center py-2 px-1"
						role="group"
						aria-roledescription="slide"
						aria-label="{i + 1} dari 4"
					>
						<DomeSkill
							title={skill.title}
							iconType={skill.iconType}
							tags={skill.tags}
							isActive={i === currentIndex}
						/>
					</div>
				{/each}
			</div>
		</div>

		<!-- ==================== 5. CAROUSEL DOTS INDICATOR ==================== -->
		<!-- Generous vertical spacing above conveyor belt (~35px clearance) -->
		<div class="flex items-center justify-center gap-2.5 mt-8 sm:mt-10 mb-2 z-30 relative" role="tablist" aria-label="Skills navigation">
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
