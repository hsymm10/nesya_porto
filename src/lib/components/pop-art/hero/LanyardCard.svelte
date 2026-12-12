<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { developerConfig } from '#lib/config/developer.js';

	// ==================== PHYSICS & INTERACTION STATE ====================
	// 3D Card Rotation around Y axis (degrees)
	let rotY = $state(0);
	let targetRotY = $state(0);
	let vRotY = $state(0);

	// Pendulum Position & Tilt (px & deg)
	let posX = $state(0);
	let posY = $state(0);
	let rotZ = $state(0);
	let vX = $state(0);
	let vY = $state(0);

	// Interaction Tracking
	let isDragging = $state(false);
	let hasInteracted = $state(false);
	let pointerStartX = 0;
	let pointerStartY = 0;
	let lastPointerX = 0;
	let lastPointerTime = 0;
	let dragPointerId = -1;

	// Prefers reduced motion
	let prefersReducedMotion = $state(false);

	// Active animation frame
	let rafId = 0;
	let lastTime = 0;

	// Is back face showing? (when rotY normalized modulo 360 is in 90..270 deg)
	let isBackShowing = $derived.by(() => {
		const norm = ((rotY % 360) + 360) % 360;
		return norm > 90 && norm < 270;
	});

	// Dynamic SVG Strap Path
	let strapPath = $derived.by(() => {
		const topX = 175;
		const topY = 0;
		const botX = 175 + posX;
		const botY = 74 + posY;
		const halfW = 22;

		const radZ = (rotZ * Math.PI) / 180;
		const cosZ = Math.cos(radZ);
		const sinZ = Math.sin(radZ);

		const ltX = topX - halfW;
		const ltY = topY;
		const rtX = topX + halfW;
		const rtY = topY;

		const lbX = botX - halfW * cosZ;
		const lbY = botY - halfW * sinZ;
		const rbX = botX + halfW * cosZ;
		const rbY = botY + halfW * sinZ;

		const dy = Math.max(20, botY - topY);
		const cp1Y = topY + dy * 0.4;
		const cp2Y = topY + dy * 0.75;
		const cp1X = topX;
		const cp2X = topX + (botX - topX) * 0.8;

		return `M ${ltX} ${ltY} C ${cp1X - halfW} ${cp1Y}, ${cp2X - halfW * cosZ} ${cp2Y}, ${lbX} ${lbY} L ${rbX} ${rbY} C ${cp2X + halfW * cosZ} ${cp2Y}, ${cp1X + halfW} ${cp1Y}, ${rtX} ${rtY} Z`;
	});

	let stitchPath = $derived.by(() => {
		const topX = 175;
		const botX = 175 + posX;
		const botY = 74 + posY;
		const dy = Math.max(20, botY);
		return `M ${topX} 0 C ${topX} ${dy * 0.4}, ${topX + (botX - topX) * 0.8} ${dy * 0.75}, ${botX} ${botY}`;
	});

	// Physics Tick Loop (Single source of truth via requestAnimationFrame)
	function tick(now: number) {
		if (!lastTime) lastTime = now;
		const dt = Math.min(0.04, Math.max(0.005, (now - lastTime) / 1000));
		lastTime = now;

		if (!isDragging) {
			const posStiffness = prefersReducedMotion ? 220 : 155;
			const posDamping = prefersReducedMotion ? 28 : 9.8;
			const rotStiffness = prefersReducedMotion ? 190 : 140;
			const rotDamping = prefersReducedMotion ? 25 : 10.5;

			// Position X & Y Spring with Damped Harmonic Motion
			const diffX = 0 - posX;
			vX += diffX * posStiffness * dt;
			vX *= Math.exp(-posDamping * dt);
			posX += vX * dt;

			const diffY = 0 - posY;
			vY += diffY * posStiffness * dt;
			vY *= Math.exp(-posDamping * dt);
			posY += vY * dt;

			// Pendulum tilt angle Z
			rotZ = (posX / 100) * 14;

			// Rotation Y Spring to targetRotY (snaps to closest face with bounce)
			const diffRot = targetRotY - rotY;
			vRotY += diffRot * rotStiffness * dt;
			vRotY *= Math.exp(-rotDamping * dt);
			rotY += vRotY * dt;

			// Subtle Idle Swing when close to resting state
			const isNearRest =
				Math.abs(diffX) < 0.25 &&
				Math.abs(vX) < 0.25 &&
				Math.abs(diffY) < 0.25 &&
				Math.abs(vY) < 0.25 &&
				Math.abs(diffRot) < 0.25 &&
				Math.abs(vRotY) < 0.25;

			if (isNearRest && !prefersReducedMotion) {
				const idlePhase = now * 0.0016;
				posX = Math.sin(idlePhase) * 3.5;
				rotZ = Math.sin(idlePhase) * 1.4;
			}
		}

		rafId = requestAnimationFrame(tick);
	}

	function startLoop() {
		if (rafId) return;
		lastTime = performance.now();
		rafId = requestAnimationFrame(tick);
	}

	function stopLoop() {
		if (rafId) {
			cancelAnimationFrame(rafId);
			rafId = 0;
		}
	}

	// ==================== POINTER EVENTS (DRAG & CLICK) ====================
	function handlePointerDown(e: PointerEvent) {
		if (e.button !== 0) return;
		isDragging = true;
		hasInteracted = true;
		dragPointerId = e.pointerId;
		pointerStartX = e.clientX;
		pointerStartY = e.clientY;
		lastPointerX = e.clientX;
		lastPointerTime = performance.now();
		vRotY = 0;
		vX = 0;
		vY = 0;

		(e.currentTarget as HTMLElement)?.setPointerCapture?.(e.pointerId);
	}

	function handlePointerMove(e: PointerEvent) {
		if (!isDragging || e.pointerId !== dragPointerId) return;
		const now = performance.now();
		const dt = Math.max(0.001, (now - lastPointerTime) / 1000);
		const deltaX = e.clientX - lastPointerX;

		// Rotate 3D continuously around Y
		rotY += deltaX * 0.8;
		vRotY = (deltaX * 0.8) / dt;

		// Translate posX & posY with physical resistance limits
		const dragTotalX = e.clientX - pointerStartX;
		const dragTotalY = e.clientY - pointerStartY;
		posX = Math.max(-110, Math.min(110, dragTotalX * 0.55));
		posY = Math.max(0, Math.min(70, dragTotalY * 0.35));
		rotZ = (posX / 110) * 15;

		lastPointerX = e.clientX;
		lastPointerTime = now;
	}

	function handlePointerUp(e: PointerEvent) {
		if (!isDragging || e.pointerId !== dragPointerId) return;
		isDragging = false;
		(e.currentTarget as HTMLElement)?.releasePointerCapture?.(e.pointerId);

		const totalMove = Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY);

		// A. PURE CLICK (move < 7px) -> Flip to opposite side
		if (totalMove < 7) {
			flipCard();
			return;
		}

		// B. DRAG RELEASE -> continue with inertia, then snap to nearest 180° with overshoot
		vRotY = Math.max(-1100, Math.min(1100, vRotY));
		const projectedRotY = rotY + vRotY * 0.12;
		const nearestIndex = Math.round(projectedRotY / 180);
		targetRotY = nearestIndex * 180;
	}

	function flipCard() {
		hasInteracted = true;
		const currentIndex = Math.round(rotY / 180);
		targetRotY = (currentIndex + 1) * 180;
		vRotY = 320;
	}

	function handleKeyDown(e: KeyboardEvent) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			flipCard();
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			hasInteracted = true;
			targetRotY = (Math.round(rotY / 180) + 1) * 180;
			vRotY = 280;
		} else if (e.key === 'ArrowLeft') {
			e.preventDefault();
			hasInteracted = true;
			targetRotY = (Math.round(rotY / 180) - 1) * 180;
			vRotY = -280;
		}
	}

	onMount(() => {
		prefersReducedMotion =
			window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
		startLoop();
	});

	onDestroy(() => {
		stopLoop();
	});
</script>

<div class="lanyard-wrapper flex flex-col items-center select-none relative z-30 w-full overflow-visible">
	<!-- ==================== 3D INTERACTIVE STAGE ==================== -->
	<div
		class="relative w-[350px] h-[570px] sm:h-[590px] flex justify-center touch-none cursor-grab active:cursor-grabbing focus:outline-hidden"
		onpointerdown={handlePointerDown}
		onpointermove={handlePointerMove}
		onpointerup={handlePointerUp}
		onpointercancel={handlePointerUp}
		onkeydown={handleKeyDown}
		role="button"
		tabindex="0"
		aria-label="Balik kartu ID Nesya Ainurrosi"
		aria-pressed={isBackShowing}
		style="touch-action: pan-y;"
	>
		<!-- ==================== 1. DYNAMIC SVG LANYARD STRAP ==================== -->
		<svg
			class="absolute top-0 left-0 w-full h-[120px] pointer-events-none z-10 overflow-visible"
			viewBox="0 0 350 120"
		>
			<!-- Pink Ribbon Strap with Thick Black Outline -->
			<path
				d={strapPath}
				fill="#F472B6"
				stroke="#111111"
				stroke-width="3.5"
				stroke-linejoin="round"
			/>
			<!-- Fabric Stitch Line -->
			<path
				d={stitchPath}
				stroke="rgba(255, 255, 255, 0.55)"
				stroke-width="2"
				stroke-dasharray="6 4"
				fill="none"
			/>
		</svg>

		<!-- ==================== 2. CARD ASSEMBLY (CLAMP + RING + 3D CARD) ==================== -->
		<div
			class="card-assembly absolute left-0 top-[70px] w-full flex flex-col items-center pointer-events-none"
			style="
				transform: translate3d({posX}px, {posY}px, 0px) rotateZ({rotZ}deg) rotateY({rotY}deg);
				transform-origin: 175px 4px;
				will-change: transform;
				transform-style: preserve-3d;
			"
		>
			<!-- Silver Metal Clamp Hardware -->
			<div class="w-12 sm:w-14 h-4.5 bg-[#E2E8F0] border-[2.5px] border-[#111111] rounded-xs shadow-[2px_2px_0px_#111111] flex items-center justify-around px-1 z-30 select-none">
				<span class="size-1 rounded-full bg-[#111111]"></span>
				<span class="size-1 rounded-full bg-[#111111]"></span>
			</div>

			<!-- Metal Loop / Ring Hook threading into ID slot -->
			<div class="w-6 h-6 border-[3px] border-[#111111] rounded-full bg-[#94A3B8]/20 -mt-2.5 z-20 shadow-[1px_1px_0px_#111111] select-none"></div>

			<!-- 3D Card Scene -->
			<div
				class="card-3d-scene w-[310px] sm:w-[340px] md:w-[350px] h-[480px] sm:h-[500px] relative -mt-3.5"
				style="transform-style: preserve-3d;"
			>
				<!-- ==================== 1. FRONT FACE (SISI DEPAN: FOTO & DATA) ==================== -->
				<div
					class="card-face card-front absolute inset-0 bg-[#FFF6E5] rounded-[22px] border-[3.5px] border-[#111111] shadow-[8px_8px_0px_#111111] overflow-hidden flex flex-col justify-between"
					aria-hidden={isBackShowing}
					style="backface-visibility: hidden; -webkit-backface-visibility: hidden; transform: rotateY(0deg) translateZ(1px);"
				>
					<!-- Background Grid Pattern -->
					<div
						class="absolute inset-0 pointer-events-none opacity-25"
						style="background-image: linear-gradient(#111111 1px, transparent 1px), linear-gradient(90deg, #111111 1px, transparent 1px); background-size: 20px 20px;"
					></div>

					<!-- Top Area: Slot Punch Hole + Electric Blue Header Band -->
					<div class="relative z-10">
						<!-- Lanyard Punch Hole -->
						<div class="w-14 h-3.5 bg-[#111111] rounded-full mx-auto my-2 border border-white/50"></div>

						<!-- Electric Blue Header Band -->
						<div class="bg-[#1D5FE8] border-y-[2.5px] border-[#111111] px-4 py-2 flex items-center justify-between">
							<div class="flex items-center gap-1.5 text-white font-mono font-black text-sm tracking-wider">
								<span>&lt;/&gt;</span>
								<span>NESYA.DEV</span>
							</div>
							<div class="bg-[#FFD91A] text-[#111111] px-2.5 py-0.5 rounded-md border-2 border-[#111111] shadow-[1px_1px_0px_#111111] font-mono font-black text-[11px]">
								{developerConfig.year}
							</div>
						</div>
					</div>

					<!-- Middle Area: Photo Portrait in Pink Frame with Badges -->
					<div class="relative z-10 px-5 flex flex-col items-center gap-3">
						<!-- Pink Photo Frame with Badges -->
						<div class="w-full bg-[#F472B6] rounded-2xl border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] p-3 flex flex-col items-center relative">
							<!-- Badges on top corners of frame -->
							<div class="w-full flex items-center justify-between mb-2">
								<span class="bg-[#FFD91A] text-[#111111] border-[1.5px] border-[#111111] rounded-md px-2 py-0.5 text-[10px] font-mono font-black shadow-[1px_1px_0px_#111111]">
									WEB
								</span>
								<span class="bg-[#3DE8A8] text-[#111111] border-[1.5px] border-[#111111] rounded-md px-2 py-0.5 text-[10px] font-mono font-black shadow-[1px_1px_0px_#111111]">
									QA
								</span>
							</div>

							<!-- Nesya Profile Portrait Photo -->
							<div class="size-32 sm:size-36 rounded-xl border-[2.5px] border-[#111111] overflow-hidden bg-white shadow-[2px_2px_0px_#111111]">
								<img
									src="/images/nesya_avatar.png"
									alt="Foto Profil Nesya Ainurrosi"
									class="w-full h-full object-cover object-center"
									loading="eager"
								/>
							</div>

							<!-- Small Yellow Cursor Accent at bottom-right of pink frame -->
							<svg class="absolute bottom-2 right-3 w-6 h-6 drop-shadow-[1.5px_1.5px_0px_#111111] pointer-events-none" viewBox="0 0 24 24" fill="none">
								<polygon points="4,3 20,10 13,13 17,19 14,21 10,15 5,19" fill="#FFD91A" stroke="#111111" stroke-width="2" stroke-linejoin="round" />
							</svg>
						</div>

						<!-- Name & Role -->
						<div class="flex flex-col items-center text-center">
							<h3 class="font-display font-black text-xl text-[#111111] uppercase tracking-wide leading-none">
								{developerConfig.name}
							</h3>
							<div class="mt-1.5 bg-[#DBEAFE] border border-[#1D5FE8]/40 rounded-full px-3 py-0.5 font-display font-black text-[11px] text-[#1D5FE8] uppercase tracking-wider">
								&lt;/&gt; WEB DEVELOPER
							</div>
						</div>

						<!-- Barcode Row -->
						<div class="w-full flex items-center justify-between gap-2 px-1">
							<!-- Barcode graphic lines -->
							<div class="flex items-center gap-1 h-7 bg-white/80 px-2 py-1 rounded border border-[#111111]">
								<div class="w-1 h-full bg-[#111111]"></div>
								<div class="w-0.5 h-full bg-[#111111]"></div>
								<div class="w-1.5 h-full bg-[#111111]"></div>
								<div class="w-0.5 h-full bg-[#111111]"></div>
								<div class="w-1 h-full bg-[#111111]"></div>
								<div class="w-2 h-full bg-[#111111]"></div>
								<div class="w-0.5 h-full bg-[#111111]"></div>
								<div class="w-1.5 h-full bg-[#111111]"></div>
								<div class="w-1 h-full bg-[#111111]"></div>
							</div>

							<!-- RPL Badge -->
							<span class="bg-[#3DE8A8] text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 rounded-md font-mono font-black text-xs shadow-[1.5px_1.5px_0px_#111111]">
								RPL
							</span>

							<!-- ID Serial -->
							<span class="font-mono font-bold text-[10px] text-gray-700 tracking-wider">
								ID // {developerConfig.idNumber}
							</span>
						</div>
					</div>

					<!-- Bottom Area: Portfolio Status Dark Bar -->
					<div class="relative z-10 bg-[#0B1F7A] border-t-[2.5px] border-[#111111] py-2 px-4 flex items-center justify-between text-white font-mono font-black text-[11px] tracking-wider">
						<span class="text-blue-100">PORTFOLIO ONLINE // READY</span>
						<span class="size-2 rounded-full bg-[#3DE8A8] animate-pulse"></span>
					</div>
				</div>

				<!-- ==================== 2. BACK FACE (SISI BELAKANG: CONFIG CODE) ==================== -->
				<div
					class="card-face card-back absolute inset-0 bg-[#1D5FE8] rounded-[22px] border-[3.5px] border-[#111111] shadow-[8px_8px_0px_#111111] overflow-hidden flex flex-col justify-between"
					aria-hidden={!isBackShowing}
					style="backface-visibility: hidden; -webkit-backface-visibility: hidden; transform: rotateY(180deg) translateZ(1px);"
				>
					<!-- Subtle Grid Pattern for Blueprint/Config Feel -->
					<div
						class="absolute inset-0 pointer-events-none opacity-20"
						style="background-image: linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px); background-size: 20px 20px;"
					></div>

					<!-- Top Area: Slot Punch Hole + Yellow ACCESS PASS // BACK Banner -->
					<div class="relative z-10">
						<!-- Punch Hole -->
						<div class="w-14 h-3.5 bg-[#111111] rounded-full mx-auto my-2 border border-white/40"></div>

						<!-- Yellow ACCESS PASS Banner Strip -->
						<div class="bg-[#FFD91A] border-y-[2.5px] border-[#111111] px-4 py-2 flex items-center justify-center">
							<span class="font-mono font-black text-xs text-[#111111] tracking-widest uppercase">
								ACCESS PASS // BACK
							</span>
						</div>
					</div>

					<!-- Middle Area: Mini Retro Code Editor Window -->
					<div class="relative z-10 px-4 flex flex-col gap-3">
						<!-- Retro Window Editor Container -->
						<div class="bg-[#FFF6E0] rounded-xl border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] overflow-hidden">
							<!-- Pink Window Title Bar -->
							<div class="bg-[#F472B6] border-b-[2.5px] border-[#111111] px-3 py-1.5 flex items-center justify-between">
								<!-- 3 Traffic Dots -->
								<div class="flex items-center gap-1.5">
									<span class="size-2 rounded-full bg-[#FF5F56] border border-[#111111]"></span>
									<span class="size-2 rounded-full bg-[#FFBD2E] border border-[#111111]"></span>
									<span class="size-2 rounded-full bg-[#27C93F] border border-[#111111]"></span>
								</div>
								<!-- File Name -->
								<span class="font-mono font-black text-xs text-[#111111]">
									developer.config.ts
								</span>
								<!-- Control Buttons -->
								<div class="flex items-center gap-1 text-[10px] font-mono font-black text-[#111111]">
									<span>_</span>
									<span>□</span>
								</div>
							</div>

							<!-- Code Body with Syntax Highlighting -->
							<div class="p-3 font-mono text-[11px] sm:text-[11.5px] leading-relaxed text-[#111111] text-left">
								<div>
									<span class="text-purple-700 font-bold">const</span>
									<span class="text-gray-900 font-bold"> developer</span> = &#123;
								</div>
								<div class="pl-4">
									<span class="text-[#D946EF] font-bold">name</span>:
									<span class="text-[#1D5FE8] font-black"> '{developerConfig.codeConfig.name}'</span>,
								</div>
								<div class="pl-4">
									<span class="text-[#D946EF] font-bold">role</span>:
									<span class="text-[#1D5FE8] font-black"> '{developerConfig.codeConfig.role}'</span>,
								</div>
								<div class="pl-4">
									<span class="text-[#D946EF] font-bold">school</span>:
									<span class="text-[#1D5FE8] font-black"> '{developerConfig.codeConfig.school}'</span>,
								</div>
								<div class="pl-4">
									<span class="text-[#D946EF] font-bold">palette</span>:
									<span class="text-[#1D5FE8] font-black"> '{developerConfig.codeConfig.palette}'</span>,
								</div>
								<div>&#125;;</div>
							</div>
						</div>

						<!-- Large Barcode in Cream Pill -->
						<div class="w-full bg-[#FFF6E0] rounded-xl border-[2.5px] border-[#111111] p-2 flex items-center justify-center shadow-[3px_3px_0px_#111111]">
							<!-- Barcode SVG Graphic -->
							<div class="w-full flex items-center justify-around h-12 px-2 overflow-hidden">
								{#each [2, 1, 3, 1, 4, 1, 2, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 3, 2, 4, 1, 2, 3, 1] as barWidth}
									<div class="h-full bg-[#111111]" style="width: {barWidth * 2.5}px;"></div>
									<div class="w-1 h-full bg-transparent"></div>
								{/each}
							</div>
						</div>
					</div>

					<!-- Bottom Area: Footer Bar -->
					<div class="relative z-10 bg-[#0B1F7A] border-t-[2.5px] border-[#111111] py-2 px-4 flex items-center justify-between text-[#3DE8A8] font-mono font-black text-xs tracking-wider">
						<span>CREATE • BUILD • INNOVATE</span>
						<span class="size-2 rounded-full bg-[#FFD91A]"></span>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	.card-face {
		backface-visibility: hidden;
		-webkit-backface-visibility: hidden;
	}
</style>
