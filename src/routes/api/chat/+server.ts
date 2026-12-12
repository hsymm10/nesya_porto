import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

interface ChatMessage {
	role: 'user' | 'assistant';
	content: string;
}

const PORTFOLIO_CONTEXT = `
Nama: Nesya Ainurrosi (NESYA.DEV)
Peran: QA (Quality Assurance) & Web Developer, tertarik pada UI/UX Design
Sekolah: SMK Negeri 71 Jakarta — Jurusan Rekayasa Perangkat Lunak (RPL), 2024 – 2027
Lokasi: Jakarta, Indonesia
Email: nesyaainiurrosi@gmail.com
GitHub: https://github.com/nesyaaini
LinkedIn: https://linkedin.com/in/nesyaaini
Instagram: https://instagram.com/nesya.dev

Keahlian:
- Pengembangan Web: Laravel, SvelteKit, PHP, Tailwind CSS
- Pengujian & Pemecahan Masalah: Manual Testing, Test Case & Bug Report, Logika Pemrograman, Debugging, Optimasi
- Perancangan UI/UX: Figma, Design System, Prototyping
- Soft Skills: Komunikasi, Kerja Sama Tim, Manajemen Waktu

Pengalaman:
1. Praktik Kerja Lapangan (PKL) — Quality Assurance (QA) di PT Suiten Inovasi Sukses (Sep – Des 2026): pengujian fungsionalitas web secara manual, menyusun test case, dokumentasi bug report, dan retesting.
2. Kelas Industri — Konseptor di PT Transpac Makmur Sejahtera (2025 – 2026): merancang konsep sistem dan alur aplikasi web (Sistem E-Presensi Sekolah dan Learning Management System).

Proyek Unggulan (11 Proyek):
- QA: Web Lobika, Web Ancol Mansion & Ampro
- Konseptor: Sistem E-Presensi, Learning Management System (LMS)
- Web Dev: Web Kedai Mamaw (Laravel), Web Indah Bakery (PHP), Web Sepeda (Laravel), Web Toko Kopi (SvelteKit), Web Kasir Makanan (PHP & MySQL), Web Bookstore (Laravel & MySQL), Web Barbershop (Tailwind CSS)

Pencapaian & Sertifikat:
1. Pelatihan Kampung Inggris Pare (2025)
2. Sertifikat Frontend Developer — Coding Academy (Februari 2026)
3. Koordinator Kegiatan GSSI — Gerakan Siswa Siswi Indonesia (Maret 2026)
`;

function buildLocalFallback(userMsg: string, lang: 'id' | 'en'): string {
	const q = userMsg.toLowerCase();
	if (lang === 'en') {
		if (q.includes('project') || q.includes('work')) {
			return 'Nesya has worked on 11 featured projects across QA (Web Lobika, Web Ancol Mansion & Ampro), System Concepting (E-Attendance, LMS), and Web Development (Kedai Mamaw, Indah Bakery, Web Sepeda, Toko Kopi, Food POS, Bookstore, Barbershop).\n\n(Note: Add GEMINI_API_KEY in .env to enable full Gemini AI responses.)';
		}
		if (q.includes('skill') || q.includes('tech') || q.includes('stack')) {
			return 'Nesya specializes in Web Development (Laravel, SvelteKit, PHP, Tailwind CSS), QA & Problem Solving (Manual Testing, Test Case & Bug Report, Debugging), UI/UX Design (Figma, Design System, Prototyping), and Soft Skills.\n\n(Note: Add GEMINI_API_KEY in .env to enable full Gemini AI responses.)';
		}
		if (q.includes('contact') || q.includes('email') || q.includes('hire')) {
			return 'You can reach Nesya via email at nesyaainiurrosi@gmail.com, GitHub (github.com/nesyaaini), LinkedIn (linkedin.com/in/nesyaaini), or Instagram (@nesya.dev).\n\n(Note: Add GEMINI_API_KEY in .env to enable full Gemini AI responses.)';
		}
		return "Hi! I'm Nesya AI. Nesya Ainurrosi is a Software Engineering (RPL) student at SMKN 71 Jakarta focusing on QA & Web Development. Ask me about her skills, 11 projects, experience, or contact info!\n\n(Note: Add GEMINI_API_KEY in .env to connect live to Google Gemini.)";
	}

	if (q.includes('proyek') || q.includes('project') || q.includes('karya')) {
		return 'Nesya memiliki 11 proyek unggulan di bidang QA (Web Lobika, Web Ancol Mansion & Ampro), Konseptor (Sistem E-Presensi, LMS), dan Web Dev (Web Kedai Mamaw, Indah Bakery, Sepeda, Toko Kopi, Kasir Makanan, Bookstore, Barbershop).\n\n(Catatan: Isi GEMINI_API_KEY di file .env untuk mengaktifkan jawaban penuh dari Google Gemini.)';
	}
	if (q.includes('skill') || q.includes('keahlian') || q.includes('bisa')) {
		return 'Nesya menguasai Pengembangan Web (Laravel, SvelteKit, PHP, Tailwind CSS), Pengujian QA & Pemecahan Masalah (Manual Testing, Test Case & Bug Report, Debugging), Perancangan UI/UX (Figma, Design System, Prototyping), serta Soft Skills.\n\n(Catatan: Isi GEMINI_API_KEY di file .env untuk mengaktifkan jawaban penuh dari Google Gemini.)';
	}
	if (q.includes('kontak') || q.includes('hubungi') || q.includes('email')) {
		return 'Anda dapat menghubungi Nesya melalui email nesyaainiurrosi@gmail.com, GitHub (github.com/nesyaaini), LinkedIn (linkedin.com/in/nesyaaini), atau Instagram (@nesya.dev).\n\n(Catatan: Isi GEMINI_API_KEY di file .env untuk mengaktifkan jawaban penuh dari Google Gemini.)';
	}
	return 'Halo! Saya Nesya AI. Nesya Ainurrosi adalah siswi SMKN 71 Jakarta jurusan RPL yang berfokus pada Quality Assurance (QA) & Web Development. Silakan tanya tentang keahlian, pengalaman, 11 proyek, atau kontak Nesya!\n\n(Catatan: Tambahkan GEMINI_API_KEY di file .env untuk menghubungkan ke Google Gemini.)';
}

export const POST: RequestHandler = async ({ request }) => {
	try {
		const body = (await request.json()) as {
			messages?: ChatMessage[];
			locale?: 'id' | 'en';
		};
		const lang = body.locale === 'en' ? 'en' : 'id';
		const messages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
		const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')?.content?.trim() ?? '';

		if (!lastUserMessage) {
			return json(
				{ error: lang === 'en' ? 'Message cannot be empty.' : 'Pesan tidak boleh kosong.' },
				{ status: 400 }
			);
		}

		const apiKey = process.env.GEMINI_API_KEY?.trim();
		if (!apiKey) {
			return json({
				reply: buildLocalFallback(lastUserMessage, lang),
				configured: false
			});
		}

		const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
		const systemPrompt =
			lang === 'en'
				? `You are "Nesya AI", a friendly, concise, and helpful portfolio assistant for Nesya Ainurrosi (NESYA.DEV). Answer in natural English based strictly on the portfolio facts below. Keep answers concise (2-4 sentences unless asked for a list).\n\n${PORTFOLIO_CONTEXT}`
				: `Kamu adalah "Nesya AI", asisten portofolio yang ramah, ringkas, dan membantu untuk Nesya Ainurrosi (NESYA.DEV). Jawab dalam Bahasa Indonesia yang natural berdasarkan data portofolio di bawah ini. Buat jawaban ringkas (2-4 kalimat kecuali diminta daftar).\n\n${PORTFOLIO_CONTEXT}`;

		const contents = messages.map((m) => ({
			role: m.role === 'assistant' ? 'model' : 'user',
			parts: [{ text: String(m.content).slice(0, 2000) }]
		}));

		const geminiRes = await fetch(
			`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
			{
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					system_instruction: { parts: [{ text: systemPrompt }] },
					contents,
					generationConfig: {
						temperature: 0.7,
						maxOutputTokens: 512
					}
				})
			}
		);

		if (!geminiRes.ok) {
			const errText = await geminiRes.text();
			console.error('Gemini API error:', geminiRes.status, errText);
			return json(
				{
					reply:
						lang === 'en'
							? 'Sorry, Nesya AI could not reach Gemini right now. Please check your GEMINI_API_KEY or try again shortly.'
							: 'Maaf, Nesya AI sedang tidak dapat terhubung ke Gemini. Pastikan GEMINI_API_KEY valid atau coba lagi sebentar lagi.',
					configured: true
				},
				{ status: 502 }
			);
		}

		const data = await geminiRes.json();
		const reply =
			data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
			buildLocalFallback(lastUserMessage, lang);

		return json({ reply, configured: true });
	} catch (err) {
		console.error('Chat route error:', err);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};
