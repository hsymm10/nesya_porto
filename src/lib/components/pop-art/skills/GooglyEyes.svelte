<script lang="ts">
	import { onMount } from 'svelte';

	let leftPupilX = $state(2);
	let leftPupilY = $state(-2);
	let rightPupilX = $state(2);
	let rightPupilY = $state(-2);

	let leftEyeEl: HTMLDivElement | null = $state(null);
	let rightEyeEl: HTMLDivElement | null = $state(null);

	function calculatePupilOffset(eyeEl: HTMLDivElement | null, clientX: number, clientY: number) {
		if (!eyeEl) return { x: 2, y: -2 };
		const rect = eyeEl.getBoundingClientRect();
		const eyeCenterX = rect.left + rect.width / 2;
		const eyeCenterY = rect.top + rect.height / 2;

		const dx = clientX - eyeCenterX;
		const dy = clientY - eyeCenterY;
		const angle = Math.atan2(dy, dx);
		const maxDistance = 4.5; // pupil constraint within eye
		const distance = Math.min(Math.hypot(dx, dy) / 18, maxDistance);

		return {
			x: Math.cos(angle) * distance,
			y: Math.sin(angle) * distance
		};
	}

	function handleMouseMove(e: MouseEvent) {
		const left = calculatePupilOffset(leftEyeEl, e.clientX, e.clientY);
		const right = calculatePupilOffset(rightEyeEl, e.clientX, e.clientY);
		leftPupilX = left.x;
		leftPupilY = left.y;
		rightPupilX = right.x;
		rightPupilY = right.y;
	}

	onMount(() => {
		window.addEventListener('mousemove', handleMouseMove);
		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
		};
	});
</script>

<div class="flex items-center -space-x-1.5 -mb-3 z-30 select-none">
	<!-- Left Eyeball -->
	<div
		bind:this={leftEyeEl}
		class="size-11 sm:size-12 rounded-full bg-white border-[3.5px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] flex items-center justify-center relative overflow-hidden"
	>
		<!-- Left Pupil (tracks cursor) -->
		<div
			class="size-5 sm:size-5.5 rounded-full bg-[#111111] absolute transition-transform duration-75"
			style="transform: translate({leftPupilX}px, {leftPupilY}px);"
		>
			<!-- Pupil Highlight Reflection Dot -->
			<div class="size-1.5 rounded-full bg-white absolute top-0.5 right-0.5"></div>
		</div>
	</div>

	<!-- Right Eyeball -->
	<div
		bind:this={rightEyeEl}
		class="size-11 sm:size-12 rounded-full bg-white border-[3.5px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] flex items-center justify-center relative overflow-hidden"
	>
		<!-- Right Pupil (tracks cursor) -->
		<div
			class="size-5 sm:size-5.5 rounded-full bg-[#111111] absolute transition-transform duration-75"
			style="transform: translate({rightPupilX}px, {rightPupilY}px);"
		>
			<!-- Pupil Highlight Reflection Dot -->
			<div class="size-1.5 rounded-full bg-white absolute top-0.5 right-0.5"></div>
		</div>
	</div>
</div>

