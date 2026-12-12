<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import HazardStripe from '#lib/components/pop-art/common/HazardStripe.svelte';
	import WindowCard from '#lib/components/pop-art/common/WindowCard.svelte';
	import ConveyorBelt from '#lib/components/pop-art/skills/ConveyorBelt.svelte';
	import GooglyEyes from '#lib/components/pop-art/skills/GooglyEyes.svelte';
	import type { ProjectData } from '#lib/components/pop-art/ProjectModal.svelte';
	import { locale } from '#lib/i18n/locale.js';
	import { translations } from '#lib/i18n/translations.js';

	let t = $derived(translations[$locale]);

	interface Props {
		projects: ProjectData[];
		onSelectProject: (p: ProjectData) => void;
	}

	let { projects, onSelectProject }: Props = $props();
	let activeFilter = $state<'Semua' | 'QA' | 'Konseptor' | 'Web Dev'>('Semua');

	let filteredProjects = $derived(
		activeFilter === 'Semua' ? projects : projects.filter((p) => p.category === activeFilter)
	);

	let count = $derived(filteredProjects.length);
	let isCarousel = $derived(count > 4);

	// 3-copy circular array when count > 4 for seamless infinite looping
	let extendedProjects = $derived(
		isCarousel
			? [
					...filteredProjects.map((p, i) => ({ project: p, origIndex: i, copy: 0 })),
					...filteredProjects.map((p, i) => ({ project: p, origIndex: i, copy: 1 })),
					...filteredProjects.map((p, i) => ({ project: p, origIndex: i, copy: 2 }))
				]
			: filteredProjects.map((p, i) => ({ project: p, origIndex: i, copy: 1 }))
	);

	// Carousel state
	let sectionEl: HTMLElement | null = $state(null);
	let viewportEl: HTMLDivElement | null = $state(null);
	let trackEl: HTMLDivElement | null = $state(null);

	let virtualIndex = $state(untrack(() => (projects.length > 4 ? projects.length : 0)));
	let currentIndex = $derived(count > 0 ? ((virtualIndex % count) + count) % count : 0);
	let viewportWidth = $state(1130);

	// Card dimensions: 4 * 266 + 3 * 18 = 1118px
	const cardWidth = 266;
	const cardGap = 18;
	const step = cardWidth + cardGap; // 284px
	const total4Width = 4 * cardWidth + 3 * cardGap; // 1118px

	// Drag state
	let isDragging = $state(false);
	let dragStartX = 0;
	let dragDeltaX = $state(0);
	let hasMoved = $state(false);
	let lastPointerX = 0;
	let lastPointerTime = 0;
	let pointerVelocity = 0;

	// Animation & lifecycle flags
	let isTransitioning = $state(true);
	let isHovered = $state(false);
	let isFocused = $state(false);
	let isVisible = $state(true);
	let prefersReducedMotion = $state(false);

	let autoplayTimer: ReturnType<typeof setInterval> | null = null;
	let resumeTimer: ReturnType<typeof setTimeout> | null = null;

	let trackOffset = $derived.by(() => {
		if (!isCarousel) return 0;
		if (viewportWidth >= total4Width) {
			const centerOffset = (viewportWidth - total4Width) / 2;
			return centerOffset - (virtualIndex - count) * step + dragDeltaX;
		}
		const activeCenter = (viewportWidth - cardWidth) / 2 - virtualIndex * step;
		return activeCenter + dragDeltaX;
	});

	function normalizeVirtualIndex() {
		if (!isCarousel) return;
		if (virtualIndex >= 2 * count) {
			isTransitioning = false;
			virtualIndex -= count;
		} else if (virtualIndex < count) {
			isTransitioning = false;
			virtualIndex += count;
		}
	}

	function handleTransitionEnd(e: TransitionEvent) {
		if (e.target !== trackEl || e.propertyName !== 'transform') return;
		normalizeVirtualIndex();
	}

	function goToIndex(idx: number, smooth = true) {
		if (!isCarousel) return;
		const targetOrig = ((idx % count) + count) % count;
		isTransitioning = smooth;
		virtualIndex = count + targetOrig;
	}

	function next() {
		if (!isCarousel) return;
		isTransitioning = true;
		if (virtualIndex >= 2 * count) {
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
		if (!isCarousel) return;
		isTransitioning = true;
		if (virtualIndex <= count - 1) {
			normalizeVirtualIndex();
			requestAnimationFrame(() => {
				isTransitioning = true;
				virtualIndex -= 1;
			});
		} else {
			virtualIndex -= 1;
		}
	}

	function startAutoplay() {
		if (autoplayTimer) clearInterval(autoplayTimer);
		if (!isCarousel || prefersReducedMotion || isHovered || isDragging || isFocused || !isVisible) {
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

	function selectFilter(val: 'Semua' | 'QA' | 'Konseptor' | 'Web Dev') {
		activeFilter = val;
		const nextCount = val === 'Semua' ? projects.length : projects.filter((p) => p.category === val).length;
		isTransitioning = false;
		virtualIndex = nextCount > 4 ? nextCount : 0;
		dragDeltaX = 0;
		restartAutoplayDelayed(2000);
	}

	// Pointer Drag / Swipe
	function handlePointerDown(e: PointerEvent) {
		if (!isCarousel || e.button !== 0) return;
		// Don't hijack clicks on buttons inside cards unless user drags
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
		if (Math.abs(dx) > 6) hasMoved = true;
		dragDeltaX = dx;
		const now = Date.now();
		const dt = now - lastPointerTime;
		if (dt > 0) pointerVelocity = (e.clientX - lastPointerX) / dt;
		lastPointerX = e.clientX;
		lastPointerTime = now;
	}

	function handlePointerUp(e: PointerEvent) {
		if (!isDragging) return;
		isDragging = false;
		if (viewportEl) {
			try {
				if (viewportEl.hasPointerCapture(e.pointerId)) {
					viewportEl.releasePointerCapture(e.pointerId);
				}
			} catch (_) {}
		}
		const projectedDelta = dragDeltaX + pointerVelocity * 160;
		const movedCards = Math.round(-projectedDelta / step);
		isTransitioning = true;
		if (movedCards !== 0) {
			const clamped = Math.max(-3, Math.min(3, movedCards));
			virtualIndex += clamped;
		}
		dragDeltaX = 0;
		restartAutoplayDelayed(2000);
		setTimeout(() => {
			hasMoved = false;
		}, 60);
	}

	let wheelAccum = 0;
	let wheelTimeout: ReturnType<typeof setTimeout> | null = null;
	function handleWheel(e: WheelEvent) {
		if (!isCarousel) return;
		if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 3) {
			e.preventDefault();
			stopAutoplay();
			wheelAccum += e.deltaX;
			if (Math.abs(wheelAccum) > 60) {
				if (wheelAccum > 0) next();
				else prev();
				wheelAccum = 0;
				restartAutoplayDelayed(2000);
			}
			if (wheelTimeout) clearTimeout(wheelTimeout);
			wheelTimeout = setTimeout(() => {
				wheelAccum = 0;
			}, 120);
		}
	}

	function handleKeyDown(e: KeyboardEvent) {
		if (!isCarousel) return;
		if (e.key === 'ArrowRight') {
			e.preventDefault();
			next();
			restartAutoplayDelayed(2000);
		} else if (e.key === 'ArrowLeft') {
			e.preventDefault();
			prev();
			restartAutoplayDelayed(2000);
		}
	}

	function handleCardClick(project: ProjectData) {
		if (hasMoved) return;
		onSelectProject(project);
	}

	onMount(() => {
		const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		prefersReducedMotion = motionQuery.matches;
		const handleMotionChange = (ev: MediaQueryListEvent) => {
			prefersReducedMotion = ev.matches;
			if (prefersReducedMotion) stopAutoplay();
			else startAutoplay();
		};
		motionQuery.addEventListener('change', handleMotionChange);

		const updateWidth = () => {
			if (viewportEl) viewportWidth = viewportEl.clientWidth;
		};
		updateWidth();
		const resizeObs = new ResizeObserver(() => updateWidth());
		if (viewportEl) resizeObs.observe(viewportEl);

		const intersectionObs = new IntersectionObserver(
			(entries) => {
				isVisible = entries[0]?.isIntersecting ?? false;
				if (isVisible) startAutoplay();
				else stopAutoplay();
			},
			{ threshold: 0.15 }
		);
		if (sectionEl) intersectionObs.observe(sectionEl);

		const handleVisibility = () => {
			if (document.hidden) stopAutoplay();
			else if (isVisible) startAutoplay();
		};
		document.addEventListener('visibilitychange', handleVisibility);

		startAutoplay();

		return () => {
			stopAutoplay();
			if (resumeTimer) clearTimeout(resumeTimer);
			if (wheelTimeout) clearTimeout(wheelTimeout);
			motionQuery.removeEventListener('change', handleMotionChange);
			resizeObs.disconnect();
			intersectionObs.disconnect();
			document.removeEventListener('visibilitychange', handleVisibility);
		};
	});
</script>

<section
	bind:this={sectionEl}
	id="projects"
	class="relative bg-[#FFD91A] text-[#111111] border-b-[3.5px] border-[#111111] overflow-x-clip select-none"
>
	<!-- Top Single Caution Hazard Stripe -->
	<HazardStripe />

	<!-- Background Halftone Dots Pattern (Top Left & Top Right with radial fade) -->
	<div
		class="absolute top-4 left-0 w-80 h-80 pointer-events-none opacity-20 z-0"
		aria-hidden="true"
		style="background-image: radial-gradient(#111111 2px, transparent 2px); background-size: 14px 14px; mask-image: radial-gradient(circle at 0% 0%, black 42%, transparent 78%); -webkit-mask-image: radial-gradient(circle at 0% 0%, black 42%, transparent 78%);"
	></div>
	<div
		class="absolute top-4 right-0 w-80 h-80 pointer-events-none opacity-20 z-0"
		aria-hidden="true"
		style="background-image: radial-gradient(#111111 2px, transparent 2px); background-size: 14px 14px; mask-image: radial-gradient(circle at 100% 0%, black 42%, transparent 78%); -webkit-mask-image: radial-gradient(circle at 100% 0%, black 42%, transparent 78%);"
	></div>

	<!-- Top-Left Decor Cluster from bagian5.webp (Cloud + Star + </> Laptop + Squiggle) -->
	<div class="absolute top-8 left-4 xl:left-8 w-52 xl:w-60 hidden xl:block pointer-events-none z-10 select-none" aria-hidden="true">
		<img src="/images/projects/v2/left_decor.png" alt="" class="w-full h-auto object-contain" draggable="false" />
	</div>

	<!-- Top-Right Decor Cluster from bagian5.webp (Cloud + Sparkle + </> Browser + Cursor) -->
	<div class="absolute top-8 right-4 xl:right-8 w-48 xl:w-56 hidden xl:block pointer-events-none z-10 select-none" aria-hidden="true">
		<img src="/images/projects/v2/right_decor.png" alt="" class="w-full h-auto object-contain" draggable="false" />
	</div>

	<!-- Fluffy White Cartoon Cloud (Lower Left flush on conveyor) -->
	<div class="absolute bottom-[48px] left-0 pointer-events-none z-30 hidden sm:block" aria-hidden="true">
		<svg class="w-28 h-16 sm:w-36 sm:h-20" viewBox="0 0 130 70" fill="none">
			<path
				d="M -2 70 L -2 40 C 12 34, 28 38, 38 45 C 46 24, 76 18, 94 36 C 110 32, 126 46, 128 70 Z"
				fill="#FFFFFF"
				stroke="#111111"
				stroke-width="3.5"
				stroke-linejoin="round"
			/>
		</svg>
	</div>

	<!-- Fluffy White Cartoon Cloud (Lower Right flush on conveyor) -->
	<div class="absolute bottom-[48px] right-0 pointer-events-none z-30 hidden sm:block" aria-hidden="true">
		<svg class="w-32 h-18 sm:w-40 sm:h-22" viewBox="0 0 140 75" fill="none">
			<path
				d="M 142 75 L 142 38 C 124 32, 108 38, 98 46 C 88 24, 58 20, 42 40 C 26 36, 10 48, 4 75 Z"
				fill="#FFFFFF"
				stroke="#111111"
				stroke-width="3.5"
				stroke-linejoin="round"
			/>
		</svg>
	</div>

	<!-- Section Container -->
	<div class="max-w-[1180px] mx-auto px-4 sm:px-6 pt-7 pb-12 relative z-20 flex flex-col items-center">
		<!-- Section Header (Matching bagian5.webp & mockup) -->
		<div class="flex flex-col items-center relative">
			<div class="z-30 scale-115">
				<GooglyEyes />
			</div>

			<div class="relative flex items-center justify-center mt-0 sm:-mt-1.5">
				<!-- Left Yellow Comic Action Burst Rays -->
				<div class="absolute -left-10 sm:-left-16 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-9 h-9 sm:w-13 sm:h-13 overflow-visible" viewBox="0 0 48 48">
						<line x1="40" y1="18" x2="8" y2="7" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="40" y1="18" x2="8" y2="7" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="42" y1="24" x2="6" y2="24" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="42" y1="24" x2="6" y2="24" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="40" y1="30" x2="8" y2="41" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="40" y1="30" x2="8" y2="41" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
					</svg>
				</div>

				<!-- Pink Pill Header -->
				<div class="relative bg-[#F472B6] px-6 sm:px-14 py-2.5 sm:py-3.5 rounded-full border-[3.5px] border-[#111111] shadow-[5px_5px_0px_#111111] z-20">
					<h2
						class="font-display font-black italic text-xl sm:text-[40px] tracking-wider uppercase m-0 leading-none flex flex-wrap items-center justify-center gap-x-2.5"
						style="-webkit-text-stroke: 4.5px #111111; paint-order: stroke fill; text-shadow: 3px 3px 0px #111111;"
					>
						<span class="text-white">{t.projects.titleLeft}</span>
						<span class="text-[#FFD91A]">{t.projects.titleRight}</span>
					</h2>
				</div>

				<!-- Right Yellow Comic Action Burst Rays -->
				<div class="absolute -right-10 sm:-right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-9 h-9 sm:w-13 sm:h-13 overflow-visible" viewBox="0 0 48 48">
						<line x1="8" y1="18" x2="40" y2="7" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="8" y1="18" x2="40" y2="7" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="6" y1="24" x2="42" y2="24" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="6" y1="24" x2="42" y2="24" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
						<line x1="8" y1="30" x2="40" y2="41" stroke="#111111" stroke-width="8.5" stroke-linecap="round" />
						<line x1="8" y1="30" x2="40" y2="41" stroke="#FFD91A" stroke-width="4.5" stroke-linecap="round" />
					</svg>
				</div>
			</div>

			<!-- Cream Subtitle Pill -->
			<div class="relative -mt-2 z-30">
				<div class="bg-[#FFF6E0] text-[#111111] px-6 py-1 rounded-full border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] text-xs sm:text-sm font-black tracking-tight flex items-center gap-1.5">
					<span>{t.projects.subtitle}</span>
					<span class="text-sm">💻✨</span>
				</div>
			</div>
		</div>

		<!-- Category Filter Pills -->
		<div class="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
			{#each [
				{ label: `${t.projects.filterAll} (${projects.length})`, value: 'Semua' as const },
				{ label: `${t.projects.filterQA} (${projects.filter((p) => p.category === 'QA').length})`, value: 'QA' as const },
				{ label: `${t.projects.filterConcept} (${projects.filter((p) => p.category === 'Konseptor').length})`, value: 'Konseptor' as const },
				{ label: `${t.projects.filterWeb} (${projects.filter((p) => p.category === 'Web Dev').length})`, value: 'Web Dev' as const }
			] as tab}
				<button
					type="button"
					onclick={() => selectFilter(tab.value)}
					class="px-5 py-1.5 rounded-full border-[2.5px] border-[#111111] font-display font-black text-xs sm:text-sm tracking-wide transition-all cursor-pointer {activeFilter === tab.value
						? 'bg-[#F472B6] text-[#111111] shadow-[3px_3px_0px_#111111] -translate-y-0.5'
						: 'bg-[#FFF6E0] text-[#111111] shadow-[2.5px_2.5px_0px_#111111] hover:bg-white'}"
				>
					{tab.label}
				</button>
			{/each}
		</div>

		<!-- 1-Row Horizontal Auto-Sliding Carousel Viewport -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div
			bind:this={viewportEl}
			class="projects-carousel-viewport w-full max-w-[1130px] mx-auto overflow-hidden relative mt-5 py-3 px-0 select-none touch-pan-y {isCarousel ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''}"
			role="region"
			aria-roledescription="carousel"
			aria-label="Featured Projects Carousel"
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
		>
			<div
				bind:this={trackEl}
				ontransitionend={handleTransitionEnd}
				class="projects-carousel-track flex items-stretch gap-[18px] {isCarousel ? 'will-change-transform' : 'justify-center flex-wrap'} {isTransitioning && isCarousel ? 'transition-transform duration-500 ease-out' : ''}"
				style={isCarousel ? `transform: translate3d(${trackOffset}px, 0, 0);` : ''}
			>
				{#each extendedProjects as item (`${activeFilter}-${item.copy}-${item.origIndex}`)}
					{@const project = item.project}
					{@const isDuplicate = isCarousel && item.copy !== 1}
					<div
						class="shrink-0 w-[266px] flex flex-col py-1"
						role="group"
						aria-roledescription="slide"
						aria-label="{item.origIndex + 1} dari {count}"
						aria-hidden={isDuplicate ? 'true' : undefined}
					>
						<WindowCard
							title="{project.title.replace(/\s+/g, '_')}.exe"
							titleBarBg="#F472B6"
							class="h-full hover:-translate-y-1.5 hover:shadow-[7px_7px_0px_#111111] transition-all"
							bodyClass="p-3.5 flex flex-col justify-between gap-3 h-full"
						>
							<!-- Preview Mockup Screen -->
							<div class="h-32 {project.thumbnailBg} rounded-xl border-2 border-[#111111] p-2.5 flex items-center justify-center relative overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] shrink-0">
								<div class="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/15 pointer-events-none"></div>
								<div class="w-full h-24 bg-[#0F172A]/85 rounded-lg border-[1.5px] border-[#111111] p-2 flex flex-col justify-between relative z-10">
									<div class="flex items-center justify-between">
										<div class="flex items-center gap-1">
											<span class="size-1.5 rounded-full bg-[#FF5F56]"></span>
											<span class="size-1.5 rounded-full bg-[#FFBD2E]"></span>
											<span class="size-1.5 rounded-full bg-[#27C93F]"></span>
										</div>
										<span class="bg-[#FFD91A] text-[#111111] font-mono font-black text-[9px] px-2 py-0.5 rounded-full border border-[#111111]">
											{project.category}
										</span>
									</div>

									<div class="my-auto flex items-center justify-center gap-2 px-1 text-center">
										<span class="text-xl shrink-0">{project.icon}</span>
										<span class="text-white font-mono font-black text-xs leading-tight line-clamp-2">
											{project.title}
										</span>
									</div>
								</div>
							</div>

							<!-- Content -->
							<div class="flex flex-col gap-1.5">
								<h3 class="font-display font-black text-base text-[#111111] leading-tight line-clamp-2">
									{project.title}
								</h3>
								<p class="text-xs text-[#111111]/85 font-medium leading-relaxed line-clamp-3">
									{project.description}
								</p>
							</div>

							<!-- Tags (Category Sky Blue + Skills Yellow) -->
							<div class="flex flex-wrap gap-1.5">
								{#each project.tags as tag, tIdx}
									<span
										class="{tIdx === 0 ? 'bg-[#BAE6FD]' : 'bg-[#FFD91A]'} text-[#111111] font-bold text-[10px] px-2.5 py-0.5 rounded-full border-[1.5px] border-[#111111] shadow-[1px_1px_0px_#111111]"
									>
										{tag}
									</span>
								{/each}
							</div>

							<!-- Pill Button -->
							<button
								type="button"
								onclick={() => handleCardClick(project)}
								class="mt-auto w-full bg-[#FFD91A] hover:bg-[#FFE047] active:translate-y-0.5 text-[#111111] font-display font-black text-xs py-2 rounded-full border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
							>
								<span>→</span>
								<span>{t.projects.ctaDetail}</span>
							</button>
						</WindowCard>
					</div>
				{/each}
			</div>
		</div>

		<!-- Carousel Dots Indicator (Shown when > 4 projects) -->
		{#if isCarousel}
			<div class="flex items-center justify-center gap-2 mt-5 mb-1 z-30 relative" role="tablist" aria-label="Navigasi proyek">
				{#each filteredProjects as project, idx}
					<button
						type="button"
						role="tab"
						aria-selected={currentIndex === idx}
						aria-label="Pilih proyek {project.title}"
						onclick={() => {
							goToIndex(idx);
							restartAutoplayDelayed(2000);
						}}
						class="transition-all duration-300 cursor-pointer {currentIndex === idx
							? 'w-7 h-2.5 rounded-full bg-[#F472B6] border-2 border-[#111111] shadow-[1.5px_1.5px_0px_#111111]'
							: 'size-2.5 rounded-full bg-[#111111]/25 hover:bg-[#111111]/55'}"
					></button>
				{/each}
			</div>
		{/if}
	</div>

	<!-- Bottom Conveyor Belt -->
	<ConveyorBelt />
</section>
