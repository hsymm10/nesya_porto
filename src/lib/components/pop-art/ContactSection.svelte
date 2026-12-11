<script lang="ts">
	import HazardStripe from '#lib/components/pop-art/common/HazardStripe.svelte';
	import ConveyorBelt from '#lib/components/pop-art/skills/ConveyorBelt.svelte';
	import WorkstationMascot from '#lib/components/pop-art/WorkstationMascot.svelte';
	import PopArtSticker from '#lib/components/pop-art/common/PopArtSticker.svelte';

	let copiedEmail = $state(false);

	function copyEmail() {
		navigator.clipboard.writeText('nesyaainiurrosi@gmail.com');
		copiedEmail = true;
		setTimeout(() => (copiedEmail = false), 2500);
	}
</script>

<section
	id="contact"
	class="relative bg-[#1D5FE8] text-white border-b-[3.5px] border-[#111111] overflow-hidden select-none"
>
	<!-- Top Caution Hazard Stripe -->
	<HazardStripe />

	<!-- Background Halftone Dot Pattern (Top Left) -->
	<div
		class="absolute top-6 left-0 w-64 h-64 pointer-events-none opacity-15"
		style="background-image: radial-gradient(white 2px, transparent 2px); background-size: 14px 14px;"
	></div>

	<!-- Top Left Cartoon Cream Cloud -->
	<div class="absolute top-10 left-6 hidden lg:flex items-center pointer-events-none opacity-90 z-0">
		<div class="w-16 h-8 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -mr-4"></div>
		<div class="w-24 h-12 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -mb-2"></div>
		<div class="w-14 h-7 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -ml-4"></div>
	</div>

	<!-- Top Right Cartoon Cream Cloud -->
	<div class="absolute top-10 right-6 hidden lg:flex items-center pointer-events-none opacity-90 z-0">
		<div class="w-14 h-7 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -mr-3"></div>
		<div class="w-20 h-10 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -mb-1"></div>
		<div class="w-16 h-8 bg-[#FFF6E0] rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] -ml-3"></div>
	</div>

	<!-- Outer Margin Pop-Art Stickers (3D Heart Left & Megaphone Right) -->
	<div class="absolute top-28 left-6 xl:left-10 hidden xl:block pointer-events-none z-10 -rotate-12" aria-hidden="true">
		<PopArtSticker variant="heart3d" class="w-13 h-12" />
	</div>
	<div class="absolute top-28 right-6 xl:right-10 hidden xl:block pointer-events-none z-10 -rotate-12" aria-hidden="true">
		<PopArtSticker variant="megaphone" class="w-16 h-14" />
	</div>

	<!-- Fluffy Cartoon Cloud (Lower Left above conveyor) -->
	<div class="absolute bottom-11 left-0 pointer-events-none z-10 hidden sm:block">
		<svg class="w-28 h-18 sm:w-36 sm:h-22" viewBox="0 0 120 70" fill="none">
			<path
				d="M 10 70 C 10 50, 30 35, 45 42 C 50 25, 75 20, 90 35 C 105 30, 120 45, 120 70 Z"
				fill="#FFF6E0"
				stroke="#111111"
				stroke-width="3"
			/>
		</svg>
	</div>

	<!-- Fluffy Cartoon Cloud with Halftone Dots (Lower Right above conveyor) -->
	<div class="absolute bottom-11 right-0 pointer-events-none z-10 hidden sm:block">
		<svg class="w-32 h-20 sm:w-40 sm:h-24" viewBox="0 0 140 80" fill="none">
			<path
				d="M 130 80 C 130 55, 110 40, 95 48 C 90 28, 65 24, 50 40 C 35 35, 15 50, 10 80 Z"
				fill="#FFF6E0"
				stroke="#111111"
				stroke-width="3"
			/>
			<circle cx="85" cy="55" r="3" fill="#111111" opacity="0.3" />
			<circle cx="95" cy="55" r="3" fill="#111111" opacity="0.3" />
			<circle cx="105" cy="55" r="3" fill="#111111" opacity="0.3" />
			<circle cx="90" cy="65" r="3" fill="#111111" opacity="0.3" />
			<circle cx="100" cy="65" r="3" fill="#111111" opacity="0.3" />
		</svg>
	</div>

	<!-- Section Container -->
	<div class="max-w-[1080px] xl:max-w-[1140px] mx-auto px-4 sm:px-6 pt-10 pb-14 relative z-20">
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
			<!-- LEFT: Retro Workstation Illustration Mascot -->
			<div class="lg:col-span-5 flex justify-center items-center">
				<WorkstationMascot />
			</div>

			<!-- CENTER & RIGHT: CTA Text & 4 Contact Cards -->
			<div class="lg:col-span-7 flex flex-col gap-5">
				<!-- Title & Description Header with Yellow Arrow -->
				<div class="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 text-center sm:text-left relative">
					<div class="flex flex-col gap-2 max-w-md">
						<!-- Big Tilted Cartoon Title -->
						<div class="inline-block transform -rotate-3 origin-bottom-left">
							<h2
								class="font-display font-black text-4xl sm:text-5xl md:text-5xl text-white tracking-tight uppercase"
								style="text-shadow: 4px 4px 0px #FFD91A, -2.5px -2.5px 0px #111111, 2.5px -2.5px 0px #111111, -2.5px 2.5px 0px #111111, 2.5px 2.5px 0px #111111;"
							>
								LET'S CONNECT!
							</h2>
						</div>

						<!-- Friendly Description -->
						<p class="text-xs sm:text-sm text-blue-100 font-medium leading-relaxed mt-1">
							Tertarik untuk berkolaborasi, berdiskusi, atau memiliki peluang proyek kreatif? Jangan ragu untuk menghubungi saya!
						</p>

						{#if copiedEmail}
							<div class="mt-2 bg-[#3DE8A8] text-[#111111] text-xs font-black px-3.5 py-1 rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111] w-fit animate-bounce">
								✓ Email berhasil disalin ke clipboard!
							</div>
						{/if}
					</div>

					<!-- Curved Cartoon Yellow Arrow Pointing to Cards -->
					<div class="hidden sm:block pointer-events-none shrink-0 self-center">
						<svg class="w-16 h-16 text-[#FFD91A]" viewBox="0 0 100 100" fill="none">
							<path
								d="M 20 20 Q 80 20 70 70"
								stroke="#FFD91A"
								stroke-width="8"
								stroke-linecap="round"
								fill="none"
							/>
							<path
								d="M 20 20 Q 80 20 70 70"
								stroke="#111111"
								stroke-width="3"
								stroke-linecap="round"
								fill="none"
							/>
							<polygon points="55,60 85,75 75,45" fill="#FFD91A" stroke="#111111" stroke-width="2.5" />
						</svg>
					</div>
				</div>

				<!-- 4 Contact Cards Grid -->
				<div class="flex flex-col gap-2.5">
					<!-- Email Card (Click to copy) -->
					<button
						onclick={copyEmail}
						class="w-full bg-[#FFF6E0] text-[#111111] border-[3px] border-[#111111] rounded-2xl p-3 sm:p-3.5 flex items-center justify-between shadow-[4px_4px_0px_#F472B6] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#F472B6] active:translate-y-0.5 active:shadow-[2px_2px_0px_#F472B6] transition-all text-left cursor-pointer group"
					>
						<div class="flex items-center gap-3 truncate">
							<span class="text-xl sm:text-2xl group-hover:scale-110 transition-transform">✉️</span>
							<div class="flex flex-col truncate">
								<span class="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Email Address</span>
								<span class="text-xs sm:text-sm font-black truncate font-mono">nesyaainiurrosi@gmail.com</span>
							</div>
						</div>
						<span class="bg-[#FFD91A] text-[#111111] border-[2px] border-[#111111] text-xs font-black px-3 py-1 rounded-xl shadow-[1.5px_1.5px_0px_#111111] shrink-0">
							SALIN 📋
						</span>
					</button>

					<!-- GitHub Link -->
					<a
						href="https://github.com/nesyaaini"
						target="_blank"
						rel="noopener noreferrer"
						class="w-full bg-[#FFF6E0] text-[#111111] border-[3px] border-[#111111] rounded-2xl p-3 sm:p-3.5 flex items-center justify-between shadow-[4px_4px_0px_#F472B6] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#F472B6] active:translate-y-0.5 active:shadow-[2px_2px_0px_#F472B6] transition-all group"
					>
						<div class="flex items-center gap-3 truncate">
							<span class="text-xl sm:text-2xl group-hover:scale-110 transition-transform">🐙</span>
							<div class="flex flex-col truncate">
								<span class="text-[10px] text-gray-500 font-bold uppercase tracking-wider">GitHub Profile</span>
								<span class="text-xs sm:text-sm font-black truncate font-mono">github.com/nesyaaini</span>
							</div>
						</div>
						<span class="bg-[#1D5FE8] text-white border-[2px] border-[#111111] text-xs font-black size-7 rounded-xl flex items-center justify-center shadow-[1.5px_1.5px_0px_#111111] shrink-0 group-hover:scale-105">
							↗
						</span>
					</a>

					<!-- LinkedIn Link -->
					<a
						href="https://linkedin.com/in/nesyaaini"
						target="_blank"
						rel="noopener noreferrer"
						class="w-full bg-[#FFF6E0] text-[#111111] border-[3px] border-[#111111] rounded-2xl p-3 sm:p-3.5 flex items-center justify-between shadow-[4px_4px_0px_#F472B6] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#F472B6] active:translate-y-0.5 active:shadow-[2px_2px_0px_#F472B6] transition-all group"
					>
						<div class="flex items-center gap-3 truncate">
							<span class="text-xl sm:text-2xl group-hover:scale-110 transition-transform">💼</span>
							<div class="flex flex-col truncate">
								<span class="text-[10px] text-gray-500 font-bold uppercase tracking-wider">LinkedIn Profile</span>
								<span class="text-xs sm:text-sm font-black truncate font-mono">linkedin.com/in/nesyaaini</span>
							</div>
						</div>
						<span class="bg-[#1D5FE8] text-white border-[2px] border-[#111111] text-xs font-black size-7 rounded-xl flex items-center justify-center shadow-[1.5px_1.5px_0px_#111111] shrink-0 group-hover:scale-105">
							↗
						</span>
					</a>

					<!-- Instagram Link -->
					<a
						href="https://instagram.com/nesya.dev"
						target="_blank"
						rel="noopener noreferrer"
						class="w-full bg-[#FFF6E0] text-[#111111] border-[3px] border-[#111111] rounded-2xl p-3 sm:p-3.5 flex items-center justify-between shadow-[4px_4px_0px_#F472B6] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#F472B6] active:translate-y-0.5 active:shadow-[2px_2px_0px_#F472B6] transition-all group"
					>
						<div class="flex items-center gap-3 truncate">
							<span class="text-xl sm:text-2xl group-hover:scale-110 transition-transform">📸</span>
							<div class="flex flex-col truncate">
								<span class="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Instagram</span>
								<span class="text-xs sm:text-sm font-black truncate font-mono">instagram.com/nesya.dev</span>
							</div>
						</div>
						<span class="bg-[#1D5FE8] text-white border-[2px] border-[#111111] text-xs font-black size-7 rounded-xl flex items-center justify-center shadow-[1.5px_1.5px_0px_#111111] shrink-0 group-hover:scale-105">
							↗
						</span>
					</a>
				</div>
			</div>
		</div>
	</div>

	<!-- Bottom Conveyor Belt -->
	<ConveyorBelt />
</section>
