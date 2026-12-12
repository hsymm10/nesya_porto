<script lang="ts">
	import { locale } from '#lib/i18n/locale.js';

	interface ChatMessage {
		role: 'user' | 'assistant';
		content: string;
	}

	let isOpen = $state(false);
	let input = $state('');
	let isLoading = $state(false);
	let messagesEl: HTMLDivElement | null = $state(null);

	let messages = $state<ChatMessage[]>([]);

	let ui = $derived(
		$locale === 'en'
			? {
					badge: 'NESYA AI',
					title: 'nesya_ai.exe',
					subtitle: 'Ask anything about Nesya!',
					welcome:
						"Hi! I'm Nesya AI ⚡ Ask me about Nesya's skills, QA & Web Dev projects, experience, or how to get in touch!",
					placeholder: 'Ask about Nesya...',
					send: 'SEND',
					thinking: 'Thinking...',
					openLabel: 'Open Nesya AI Assistant',
					closeLabel: 'Close Nesya AI',
					prompts: ['Who is Nesya?', 'Featured projects?', 'Skills & tech stack?', 'How to contact?']
				}
			: {
					badge: 'NESYA AI',
					title: 'nesya_ai.exe',
					subtitle: 'Tanya apa saja tentang Nesya!',
					welcome:
						'Halo! Saya Nesya AI ⚡ Tanyakan apa saja tentang keahlian, 11 proyek, pengalaman PKL, atau cara menghubungi Nesya!',
					placeholder: 'Tanya tentang Nesya...',
					send: 'KIRIM',
					thinking: 'Sedang berpikir...',
					openLabel: 'Buka Asisten Nesya AI',
					closeLabel: 'Tutup Nesya AI',
					prompts: ['Siapa Nesya?', 'Proyek apa saja?', 'Keahlian & skill?', 'Cara hubungi Nesya?']
				}
	);

	function scrollToBottom() {
		requestAnimationFrame(() => {
			if (messagesEl) {
				messagesEl.scrollTop = messagesEl.scrollHeight;
			}
		});
	}

	async function sendMessage(text?: string) {
		const content = (text ?? input).trim();
		if (!content || isLoading) return;

		if (!text) input = '';
		const nextMessages: ChatMessage[] = [...messages, { role: 'user', content }];
		messages = nextMessages;
		scrollToBottom();
		isLoading = true;

		try {
			const res = await fetch('/api/chat', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					messages: nextMessages,
					locale: $locale
				})
			});
			const data = await res.json();
			const reply =
				data.reply ||
				($locale === 'en'
					? 'Sorry, something went wrong. Please try again.'
					: 'Maaf, terjadi kendala. Silakan coba lagi.');
			messages = [...nextMessages, { role: 'assistant', content: reply }];
		} catch (_) {
			messages = [
				...nextMessages,
				{
					role: 'assistant',
					content:
						$locale === 'en'
							? 'Network error while reaching Nesya AI.'
							: 'Gagal terhubung ke server Nesya AI.'
				}
			];
		} finally {
			isLoading = false;
			scrollToBottom();
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			sendMessage();
		}
	}
</script>

<!-- Floating Pop-Art AI Assistant -->
<div class="fixed bottom-5 right-5 z-[90] flex flex-col items-end gap-3 select-none">
	{#if isOpen}
		<!-- Chat Window -->
		<div
			class="w-[calc(100vw-2.5rem)] sm:w-[370px] bg-[#FFF6E0] text-[#111111] rounded-2xl border-[3.5px] border-[#111111] shadow-[6px_6px_0px_#111111] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150"
			role="dialog"
			aria-label={ui.badge}
		>
			<!-- Pink Retro Window Header -->
			<div class="bg-[#F472B6] border-b-[3px] border-[#111111] px-3.5 py-2.5 flex items-center justify-between">
				<div class="flex items-center gap-1.5">
					<span class="size-2.5 rounded-full border border-[#111111] bg-[#FF5F56]"></span>
					<span class="size-2.5 rounded-full border border-[#111111] bg-[#FFBD2E]"></span>
					<span class="size-2.5 rounded-full border border-[#111111] bg-[#27C93F]"></span>
				</div>
				<div class="flex items-center gap-1.5 font-mono font-black text-xs text-[#111111]">
					<span>🤖</span>
					<span>{ui.title}</span>
				</div>
				<button
					type="button"
					onclick={() => (isOpen = false)}
					aria-label={ui.closeLabel}
					class="size-6 rounded-md bg-[#FFF6E0] border-2 border-[#111111] flex items-center justify-center text-xs font-black shadow-[1.5px_1.5px_0px_#111111] hover:bg-[#FF5F56] hover:text-white transition-colors cursor-pointer"
				>
					✕
				</button>
			</div>

			<!-- Status Banner -->
			<div class="bg-[#FFD91A] border-b-[2.5px] border-[#111111] px-3.5 py-1.5 flex items-center justify-between text-[11px] font-black">
				<span class="flex items-center gap-1.5">
					<span class="size-2 rounded-full bg-[#3DE8A8] border border-[#111111] animate-pulse"></span>
					<span>{ui.subtitle}</span>
				</span>
				<span class="bg-[#1D5FE8] text-white px-2 py-0.5 rounded-full border border-[#111111] text-[9px] tracking-wider">
					GEMINI
				</span>
			</div>

			<!-- Messages Area -->
			<div
				bind:this={messagesEl}
				data-lenis-prevent
				class="h-72 overflow-y-auto p-3.5 flex flex-col gap-2.5 select-text"
			>
				<!-- Welcome Bubble -->
				<div class="bg-white border-2 border-[#111111] rounded-2xl rounded-tl-xs p-3 text-xs font-semibold leading-relaxed shadow-[2px_2px_0px_#111111] max-w-[90%]">
					{ui.welcome}
				</div>

				<!-- Quick Prompt Chips (Shown before first message) -->
				{#if messages.length === 0}
					<div class="flex flex-wrap gap-1.5 mt-1">
						{#each ui.prompts as prompt}
							<button
								type="button"
								onclick={() => sendMessage(prompt)}
								class="bg-[#FFD91A] hover:bg-[#FFE047] text-[#111111] border-2 border-[#111111] rounded-full px-3 py-1 text-[11px] font-black shadow-[1.5px_1.5px_0px_#111111] transition-transform hover:-translate-y-0.5 cursor-pointer"
							>
								{prompt}
							</button>
						{/each}
					</div>
				{/if}

				{#each messages as msg}
					<div
						class="max-w-[88%] rounded-2xl border-2 border-[#111111] px-3 py-2 text-xs font-semibold leading-relaxed whitespace-pre-line shadow-[2px_2px_0px_#111111] {msg.role === 'user'
							? 'self-end bg-[#1D5FE8] text-white rounded-tr-xs'
							: 'self-start bg-white text-[#111111] rounded-tl-xs'}"
					>
						{msg.content}
					</div>
				{/each}

				{#if isLoading}
					<div class="self-start bg-white border-2 border-[#111111] rounded-2xl rounded-tl-xs px-3 py-2 text-xs font-bold text-[#111111]/70 shadow-[2px_2px_0px_#111111] animate-pulse">
						{ui.thinking}
					</div>
				{/if}
			</div>

			<!-- Input Bar -->
			<form
				onsubmit={(e) => {
					e.preventDefault();
					sendMessage();
				}}
				class="p-2.5 bg-[#FFF6E0] border-t-[2.5px] border-[#111111] flex items-center gap-2"
			>
				<input
					type="text"
					bind:value={input}
					onkeydown={handleKeydown}
					placeholder={ui.placeholder}
					class="flex-1 bg-white text-[#111111] placeholder:text-[#111111]/45 border-2 border-[#111111] rounded-full px-3.5 py-1.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#1D5FE8]"
				/>
				<button
					type="submit"
					disabled={isLoading || !input.trim()}
					class="bg-[#FFD91A] hover:bg-[#FFE047] disabled:opacity-50 text-[#111111] border-2 border-[#111111] rounded-full px-3.5 py-1.5 text-[11px] font-black shadow-[2px_2px_0px_#111111] active:translate-y-0.5 transition-all cursor-pointer disabled:cursor-not-allowed"
				>
					{ui.send}
				</button>
			</form>
		</div>
	{/if}

	<!-- Floating Launcher Button -->
	<button
		type="button"
		onclick={() => (isOpen = !isOpen)}
		aria-label={isOpen ? ui.closeLabel : ui.openLabel}
		class="bg-[#FFD91A] hover:bg-[#FFE047] text-[#111111] border-[3px] border-[#111111] rounded-full px-4 py-2.5 shadow-[4px_4px_0px_#111111] hover:-translate-y-1 hover:shadow-[5px_5px_0px_#111111] active:translate-y-0.5 active:shadow-[2px_2px_0px_#111111] transition-all flex items-center gap-2 cursor-pointer"
	>
		<span class="size-7 rounded-full bg-[#F472B6] border-2 border-[#111111] flex items-center justify-center text-sm">
			{isOpen ? '✕' : '🤖'}
		</span>
		<span class="font-display font-black text-xs sm:text-sm tracking-wider uppercase">
			{ui.badge}
		</span>
	</button>
</div>

