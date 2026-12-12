<script lang="ts">
	import ConveyorBelt from '#lib/components/pop-art/skills/ConveyorBelt.svelte';
	import { locale } from '#lib/i18n/locale.js';
	import { translations } from '#lib/i18n/translations.js';

	let t = $derived(translations[$locale]);

	let eyeRef: HTMLDivElement | null = $state(null);
	let pupilX = $state(0);
	let pupilY = $state(0);

	function handleMouseMove(e: MouseEvent) {
		if (!eyeRef) return;
		const rect = eyeRef.getBoundingClientRect();
		const eyeCenterX = rect.left + rect.width / 2;
		const eyeCenterY = rect.top + rect.height / 2;
		const dx = e.clientX - eyeCenterX;
		const dy = e.clientY - eyeCenterY;
		const angle = Math.atan2(dy, dx);
		const dist = Math.min(5, Math.hypot(dx, dy) / 25);
		pupilX = Math.cos(angle) * dist;
		pupilY = Math.sin(angle) * dist;
	}
</script>

<svelte:window onmousemove={handleMouseMove} />

<section
	id="about"
	class="bg-[#FFD928] relative overflow-x-clip border-b-[3.5px] border-[#111111] pt-0 pb-0 select-none"
>
	<!-- ==================== 1. TOP SINGLE THIN HAZARD STRIPE ==================== -->
	<div class="w-full h-3.5 sm:h-4 bg-[#FFD928] border-b-[3px] border-[#111111] overflow-hidden relative z-20">
		<div
			class="w-full h-full"
			style="background: repeating-linear-gradient(-45deg, #FFD928, #FFD928 10px, #111111 10px, #111111 20px);"
		></div>
	</div>

	<!-- ==================== 2. BACKGROUND HALFTONE DOTS (SMOOTH RADIAL FADE) ==================== -->
	<!-- Upper-Left Halftone with Smooth Radial Fade Mask -->
	<div
		class="absolute top-0 left-0 w-80 sm:w-96 h-72 sm:h-88 pointer-events-none z-0 opacity-25"
		style="background-image: radial-gradient(#111111 22%, transparent 22%); background-size: 15px 15px; mask-image: radial-gradient(ellipse at top left, black 25%, transparent 75%); -webkit-mask-image: radial-gradient(ellipse at top left, black 25%, transparent 75%);"
		aria-hidden="true"
	></div>

	<!-- Lower-Right Halftone with Smooth Radial Fade Mask -->
	<div
		class="absolute bottom-12 right-0 w-80 sm:w-96 h-72 sm:h-88 pointer-events-none z-0 opacity-20"
		style="background-image: radial-gradient(#111111 20%, transparent 20%); background-size: 16px 16px; mask-image: radial-gradient(ellipse at bottom right, black 25%, transparent 75%); -webkit-mask-image: radial-gradient(ellipse at bottom right, black 25%, transparent 75%);"
		aria-hidden="true"
	></div>

	<!-- Background Outline Stars (Filled Yellow with Black Outline) -->
	<div class="absolute top-20 left-[21%] hidden md:block pointer-events-none z-10" aria-hidden="true">
		<svg class="size-7 text-[#111111] fill-[#FFD928] drop-shadow-[2px_2px_0px_#111111]" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
			<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
		</svg>
	</div>
	<div class="absolute top-22 right-[20%] hidden md:block pointer-events-none z-10" aria-hidden="true">
		<svg class="size-7 text-[#111111] fill-[#FFD928] drop-shadow-[2px_2px_0px_#111111]" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
			<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
		</svg>
	</div>

	<!-- Top-Left Pink Halftone Wave (from bagian2.webp) -->
	<div class="absolute top-3 left-0 w-36 sm:w-48 lg:w-60 pointer-events-none z-10 select-none" aria-hidden="true">
		<img src="/images/about/v2/top_left_wave.png" alt="" class="w-full h-auto object-contain" />
	</div>

	<!-- Top-Right Cream Cloud (from bagian2.webp) -->
	<div class="absolute top-8 right-6 lg:right-12 w-24 sm:w-32 lg:w-40 hidden md:block pointer-events-none z-10 select-none" aria-hidden="true">
		<img src="/images/about/v2/top_right_cloud.png" alt="" class="w-full h-auto object-contain" />
	</div>

	<!-- Bottom-Right Pink Halftone Wave (from bagian2.webp — sits IN FRONT of right_machine base) -->
	<div class="absolute bottom-11 right-0 w-40 sm:w-52 lg:w-64 hidden md:block pointer-events-none z-20 select-none" aria-hidden="true">
		<img src="/images/about/v2/bottom_right_wave.png" alt="" class="w-full h-auto object-contain" />
	</div>

	<!-- Left Factory Machine (from bagian2.webp) -->
	<div class="absolute left-2 xl:left-4 bottom-12 w-[105px] min-[1360px]:w-[130px] 2xl:w-[160px] hidden xl:block pointer-events-none z-10 select-none" aria-hidden="true">
		<img src="/images/about/v2/left_machine.png" alt="" class="w-full h-auto object-contain object-left-bottom" />
	</div>

	<!-- Right Factory Machine (from bagian2.webp — sits behind bottom_right_wave like mockup) -->
	<div class="absolute right-0 xl:right-2 bottom-16 xl:bottom-20 w-[115px] min-[1360px]:w-[140px] 2xl:w-[165px] hidden xl:block pointer-events-none z-10 select-none" aria-hidden="true">
		<img src="/images/about/v2/right_machine.png" alt="" class="w-full h-auto object-contain object-right-bottom" />
	</div>

	<!-- ==================== 3. MAIN SECTION CONTAINER ==================== -->
	<div class="max-w-[980px] min-[1360px]:max-w-[1040px] 2xl:max-w-[1060px] mx-auto px-4 sm:px-6 relative z-20 pt-8 pb-14 sm:pb-16">
		<!-- ==================== SECTION HEADING ==================== -->
		<div class="flex flex-col items-center mb-9 sm:mb-10 relative">
			<!-- Cartoon Googly Eyes with Cursor Tracking (Positioned nicely above bubble) -->
			<div bind:this={eyeRef} class="flex items-center -space-x-1 -mb-3 z-30">
				<!-- Left Eye -->
				<div class="size-11 sm:size-12 rounded-full bg-white border-[3.5px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] flex items-center justify-center relative overflow-hidden">
					<div
						class="size-5 sm:size-5.5 rounded-full bg-[#111111] absolute transition-transform duration-75 ease-out"
						style="transform: translate({pupilX}px, {pupilY}px);"
					>
						<div class="size-1.5 rounded-full bg-white absolute top-0.5 right-0.5"></div>
					</div>
				</div>
				<!-- Right Eye -->
				<div class="size-11 sm:size-12 rounded-full bg-white border-[3.5px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] flex items-center justify-center relative overflow-hidden">
					<div
						class="size-5 sm:size-5.5 rounded-full bg-[#111111] absolute transition-transform duration-75 ease-out"
						style="transform: translate({pupilX}px, {pupilY}px);"
					>
						<div class="size-1.5 rounded-full bg-white absolute top-0.5 right-0.5"></div>
					</div>
				</div>
			</div>

			<!-- Speech Bubble + Pink Action Burst Lines -->
			<div class="relative flex items-center justify-center">
				<!-- Left Comic Action Burst Lines (Pink #F472B6 with black outline) -->
				<div class="absolute -left-12 sm:-left-14 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-10 h-10 overflow-visible" viewBox="0 0 40 40">
						<line x1="36" y1="20" x2="6" y2="7" stroke="#111111" stroke-width="6.5" stroke-linecap="round" />
						<line x1="36" y1="20" x2="6" y2="7" stroke="#F472B6" stroke-width="3.5" stroke-linecap="round" />
						<line x1="38" y1="20" x2="4" y2="20" stroke="#111111" stroke-width="6.5" stroke-linecap="round" />
						<line x1="38" y1="20" x2="4" y2="20" stroke="#F472B6" stroke-width="3.5" stroke-linecap="round" />
						<line x1="36" y1="20" x2="6" y2="33" stroke="#111111" stroke-width="6.5" stroke-linecap="round" />
						<line x1="36" y1="20" x2="6" y2="33" stroke="#F472B6" stroke-width="3.5" stroke-linecap="round" />
					</svg>
				</div>

				<!-- Pink Speech Bubble Container (-rotate-2) -->
				<div class="relative bg-[#F472B6] px-8 sm:px-12 py-2.5 sm:py-3 rounded-[22px] border-[3.5px] border-[#111111] shadow-[5px_5px_0px_#111111] -rotate-2 z-20">
					<!-- Speech Bubble Tail SVG at Bottom-Left -->
					<svg class="absolute -bottom-3.5 left-6 w-6 h-4 overflow-visible pointer-events-none" viewBox="0 0 24 16" aria-hidden="true">
						<polygon points="0,0 20,0 6,15" fill="#F472B6" stroke="#111111" stroke-width="3.5" stroke-linejoin="round" />
					</svg>

					<!-- Subtle White Sparkles inside bubble -->
					<div class="absolute top-1.5 left-3 text-white text-[10px] font-black pointer-events-none select-none" aria-hidden="true">
						✦
					</div>
					<div class="absolute bottom-1.5 right-3 text-white text-xs font-black pointer-events-none select-none" aria-hidden="true">
						✦
					</div>

					<h2
						class="font-display font-black italic text-2xl sm:text-3xl tracking-wider uppercase m-0 leading-tight flex items-center gap-2"
						style="-webkit-text-stroke: 1.5px #111111; text-shadow: 2.5px 2.5px 0px #111111;"
					>
						<span class="text-white">{t.about.titleLeft}</span>
						<span class="text-[#FFD928]">{t.about.titleRight}</span>
					</h2>
				</div>

				<!-- Right Comic Action Burst Lines (Pink #F472B6 with black outline) -->
				<div class="absolute -right-12 sm:-right-14 top-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
					<svg class="w-10 h-10 overflow-visible" viewBox="0 0 40 40">
						<line x1="4" y1="20" x2="34" y2="7" stroke="#111111" stroke-width="6.5" stroke-linecap="round" />
						<line x1="4" y1="20" x2="34" y2="7" stroke="#F472B6" stroke-width="3.5" stroke-linecap="round" />
						<line x1="2" y1="20" x2="36" y2="20" stroke="#111111" stroke-width="6.5" stroke-linecap="round" />
						<line x1="2" y1="20" x2="36" y2="20" stroke="#F472B6" stroke-width="3.5" stroke-linecap="round" />
						<line x1="4" y1="20" x2="34" y2="33" stroke="#111111" stroke-width="6.5" stroke-linecap="round" />
						<line x1="4" y1="20" x2="34" y2="33" stroke="#F472B6" stroke-width="3.5" stroke-linecap="round" />
					</svg>
				</div>
			</div>

			<!-- Cream Subtitle Capsule Pill (rotate-1) — spaced below bubble tail so it never overlaps -->
			<div class="relative mt-3 sm:mt-3.5 z-30">
				<div class="bg-[#FFF6E5] text-[#111111] px-5 py-1 rounded-full border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] text-xs sm:text-sm font-black tracking-tight flex items-center gap-1.5 rotate-1">
					<span>{t.about.subtitle}</span>
					<span class="text-sm">💡</span>
				</div>
			</div>
		</div>

		<!-- ==================== 4. TWO-PANEL COMPOSITION ==================== -->
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-stretch">
			<!-- ==================== LEFT PANEL: Profile Window (profile_nesya.exe, ~60% width) ==================== -->
			<div class="lg:col-span-7 xl:col-span-7 flex flex-col relative h-full transition-transform duration-300 hover:-translate-y-0.5">
				<!-- Pink Layered Shadow Card behind (Offset retro stack) -->
				<div class="absolute -bottom-2 -right-2 inset-0 bg-[#F472B6] border-[3.5px] border-[#111111] rounded-[24px] shadow-[6px_6px_0px_#111111]"></div>

				<!-- Main Window Card in Cream (#FFF6E5) -->
				<div class="relative bg-[#FFF6E5] rounded-[24px] border-[3.5px] border-[#111111] overflow-hidden flex flex-col h-full z-10">
					<!-- Titlebar (Pop Pink #F472B6) -->
					<div class="bg-[#F472B6] px-4 py-2 border-b-[3.5px] border-[#111111] flex items-center justify-between select-none">
						<!-- Left Colored Window Controls -->
						<div class="flex items-center gap-2">
							<span class="size-3 rounded-full bg-[#FF5F56] border-2 border-[#111111] inline-block"></span>
							<span class="size-3 rounded-full bg-[#FFBD2E] border-2 border-[#111111] inline-block"></span>
							<span class="size-3 rounded-full bg-[#27C93F] border-2 border-[#111111] inline-block"></span>
						</div>

						<!-- Window Title -->
						<div class="font-mono font-black text-xs sm:text-sm text-[#111111] tracking-wide">
							profile_nesya.exe
						</div>

						<!-- Right Window Controls -->
						<div class="flex items-center gap-2 font-mono font-black text-xs text-[#111111]">
							<span class="font-bold select-none cursor-default">_</span>
							<span class="size-2.5 border-2 border-[#111111] inline-block"></span>
							<span class="font-bold select-none cursor-default">✕</span>
						</div>
					</div>

					<!-- Window Body (Cream Background #FFF6E5) -->
					<div class="p-4 sm:p-5 flex-1 flex flex-col justify-between">
						<!-- Character + Introduction Row -->
						<div class="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 flex-1">
							<!-- Character Illustration (from bagian2.webp, vertically centered) -->
							<div class="w-[185px] sm:w-[205px] md:w-[225px] shrink-0 flex flex-col items-center justify-center relative self-center">
								<img
									src="/images/about/v2/character.png"
									alt="Nesya Character Illustration"
									class="w-full h-auto object-contain"
								/>
							</div>

							<!-- Introduction Text -->
							<div class="flex-1 flex flex-col gap-3 text-left">
								<!-- Greeting Pill Badge -->
								<div>
									<div class="bg-[#FFD928] text-[#111111] px-4 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] inline-flex items-center gap-1.5 font-display font-black text-xs sm:text-sm">
										<span>{t.about.greeting}</span>
										<span class="drop-shadow-[1px_1px_0px_#111111]">👋</span>
									</div>
								</div>

								<!-- Paragraph 1 with Clean Inline Highlight -->
								<p class="text-xs sm:text-[13px] font-semibold leading-[1.85] text-[#111111] m-0">
									{t.about.p1Start}
									<mark class="bg-[#FFD928] text-[#111111] px-1.5 py-0.5 rounded-[5px] font-black inline box-decoration-clone">
										{t.about.p1Highlight1}
									</mark>
									{t.about.p1Mid}
									<mark class="bg-[#F472B6]/85 text-[#111111] px-1.5 py-0.5 rounded-[5px] font-black inline box-decoration-clone">
										{t.about.p1Highlight2}
									</mark>{t.about.p1End}
								</p>

								<!-- Paragraph 2 with Clean Inline Highlight -->
								<p class="text-xs sm:text-[13px] font-semibold leading-[1.85] text-[#111111] m-0">
									{t.about.p2Start}
									<mark class="bg-[#F472B6]/85 text-[#111111] px-1.5 py-0.5 rounded-[5px] font-black inline box-decoration-clone">
										{t.about.p2Highlight}
									</mark>
									{t.about.p2End}
								</p>
							</div>
						</div>

						<!-- Window Bottom Row: Status Indicator & Clean Rocket -->
						<div class="border-t-2 border-[#111111]/15 mt-4 pt-3 flex items-center justify-between">
							<!-- Green Status Pill -->
							<div class="bg-white/90 border-2 border-[#111111] rounded-full px-3.5 py-1 flex items-center gap-2 shadow-[2px_2px_0px_#111111]">
								<span class="size-2.5 rounded-full bg-[#43D9A0] border border-[#111111] inline-block animate-pulse"></span>
								<span class="text-xs font-black text-[#111111]">{t.about.readyStatus}</span>
							</div>

							<!-- Cartoon Rocket Illustration (from bagian2.webp) -->
							<div class="w-16 sm:w-20 shrink-0 relative flex items-center justify-end">
								<img
									src="/images/about/v2/rocket.png"
									alt="Rocket Launch"
									class="w-full h-auto object-contain"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- ==================== RIGHT PANEL: Clipboard Fun Facts (~40% width) ==================== -->
			<div class="lg:col-span-5 xl:col-span-5 flex flex-col relative h-full mt-10 lg:mt-0 transition-transform duration-300 hover:-translate-y-0.5">
				<!-- Pink Layered Shadow Card behind (Offset retro stack) -->
				<div class="absolute -bottom-2 -right-2 inset-0 bg-[#F472B6] border-[3.5px] border-[#111111] rounded-[24px] shadow-[6px_6px_0px_#111111]"></div>

				<!-- Blue Clipboard Clip at Top Center (Pure Vector SVG, No White Backing) -->
				<div class="absolute -top-5 left-1/2 -translate-x-1/2 z-30 pointer-events-none drop-shadow-[2.5px_2.5px_0px_#111111]" aria-hidden="true">
					<svg class="w-16 h-10 overflow-visible" viewBox="0 0 64 40">
						<!-- Silver wire loop at top -->
						<path d="M 22 18 L 22 6 C 22 2, 42 2, 42 6 L 42 18" fill="none" stroke="#64748B" stroke-width="3" stroke-linecap="round" />
						<!-- Blue Clip body -->
						<rect x="6" y="14" width="52" height="22" rx="6" fill="#1D5FE8" stroke="#111111" stroke-width="3" />
						<!-- Highlight stripe -->
						<rect x="10" y="18" width="44" height="5" rx="2" fill="#3B82F6" />
						<!-- Rivets -->
						<circle cx="16" cy="27" r="2.5" fill="#E2E8F0" stroke="#111111" stroke-width="1.5" />
						<circle cx="48" cy="27" r="2.5" fill="#E2E8F0" stroke="#111111" stroke-width="1.5" />
					</svg>
				</div>

				<!-- Main Clipboard Card in Cream (#FFF6E5) -->
				<div class="relative bg-[#FFF6E5] rounded-[24px] border-[3.5px] border-[#111111] p-5 pt-8 flex flex-col justify-between h-full z-10">
					<div class="flex-1 flex flex-col justify-between">
						<!-- Pink Fun Facts Label + SVG Comic Sparks -->
						<div class="flex items-center gap-2 mb-3">
							<div class="bg-[#F472B6] text-[#111111] font-display font-black text-xs sm:text-sm px-3.5 py-1 rounded-xl border-2 border-[#111111] shadow-[2px_2px_0px_#111111] inline-block">
								{t.about.funFactsLabel}
							</div>
							<!-- SVG Comic sparks beside label -->
							<div class="pointer-events-none select-none" aria-hidden="true">
								<svg class="w-5 h-3.5 text-[#111111]" viewBox="0 0 20 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
									<line x1="4" y1="12" x2="2" y2="2" />
									<line x1="10" y1="12" x2="10" y2="1" />
									<line x1="16" y1="12" x2="18" y2="2" />
								</svg>
							</div>
						</div>

						<!-- 4 Fun Facts with Icon Badges from bagian2.webp -->
						<ul class="flex-1 flex flex-col justify-center my-2 m-0 p-0 list-none gap-3">
							{#each [
								{ icon: '/images/about/v2/icon_web.png', text: t.about.facts[0] },
								{ icon: '/images/about/v2/icon_team.png', text: t.about.facts[1] },
								{ icon: '/images/about/v2/icon_qa.png', text: t.about.facts[2] },
								{ icon: '/images/about/v2/icon_uiux.png', text: t.about.facts[3] }
							] as fact}
								<li class="flex items-center gap-3 bg-white/80 border-2 border-[#111111]/15 rounded-xl px-3.5 py-2.5 shadow-[1.5px_1.5px_0px_rgba(17,17,17,0.08)]">
									<span class="shrink-0 w-9 h-8 flex items-center justify-center">
										<img src={fact.icon} alt="" class="w-full h-full object-contain" />
									</span>
									<span class="text-xs sm:text-[13px] font-bold text-[#111111] leading-snug">
										{fact.text}
									</span>
								</li>
							{/each}
						</ul>
					</div>

					<!-- Bottom Row: SVG Action sparks on left + Blue Active Pill Button -->
					<div class="border-t-2 border-[#111111]/15 mt-4 pt-3 flex items-center justify-between gap-2">
						<!-- SVG Action sparks below clipboard bottom-left -->
						<div class="pointer-events-none select-none shrink-0" aria-hidden="true">
							<svg class="w-5 h-3.5 text-[#111111]/60" viewBox="0 0 20 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
								<line x1="4" y1="12" x2="2" y2="2" />
								<line x1="10" y1="12" x2="10" y2="1" />
								<line x1="16" y1="12" x2="18" y2="2" />
							</svg>
						</div>

						<!-- Blue Active Pill Button (matches mockup) -->
						<div class="bg-[#1D5FE8] text-white text-[11px] sm:text-xs font-black px-4 sm:px-5 py-1.5 rounded-full border-2 border-[#111111] shadow-[2.5px_2.5px_0px_#111111] inline-flex items-center gap-1.5 select-none whitespace-nowrap">
							<span class="text-[#FFD928] text-xs leading-none">⚡</span>
							<span class="tracking-wide">CREATIVE FACTORY: ACTIVE</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- ==================== 5. BOTTOM INDUSTRIAL CONVEYOR BELT ==================== -->
	<div class="w-full relative z-20 pointer-events-none">
		<ConveyorBelt />
	</div>
</section>