import type { Locale } from './locale.js';
import type { ProjectData } from '#lib/components/pop-art/ProjectModal.svelte';
import type { CertificateData } from '#lib/components/pop-art/CertificateModal.svelte';

export interface SkillGroup {
	title: string;
	iconType: 'web' | 'logic' | 'team' | 'design';
	tags: string[];
}

export interface TranslationContent {
	nav: {
		home: string;
		about: string;
		skills: string;
		experience: string;
		projects: string;
		achievements: string;
		contact: string;
		letsTalk: string;
		contactTitle: string;
	};
	hero: {
		cvBadge: string;
		description: string;
		statusLabel: string;
		statusValue: string;
		locationLabel: string;
		ctaProjects: string;
		ctaContact: string;
	};
	about: {
		titleLeft: string;
		titleRight: string;
		subtitle: string;
		greeting: string;
		p1Start: string;
		p1Highlight1: string;
		p1Mid: string;
		p1Highlight2: string;
		p1End: string;
		p2Start: string;
		p2Highlight: string;
		p2End: string;
		readyStatus: string;
		funFactsLabel: string;
		facts: string[];
		factoryActive: string;
	};
	skills: {
		title: string;
		subtitle: string;
		items: SkillGroup[];
	};
	eduExp: {
		titleLeft: string;
		titleRight: string;
		workStudy: string;
		subtitle: string;
		major: string;
		eduDesc: string;
		exp1Title: string;
		exp1Date: string;
		exp1Desc: string;
		exp2Title: string;
		exp2Date: string;
		exp2Desc: string;
	};
	projects: {
		titleLeft: string;
		titleRight: string;
		subtitle: string;
		filterAll: string;
		filterQA: string;
		filterConcept: string;
		filterWeb: string;
		ctaDetail: string;
		items: ProjectData[];
	};
	projectModal: {
		keyFeatures: string;
		techStack: string;
		close: string;
		readyExplore: string;
	};
	achievements: {
		titleLeft: string;
		titleRight: string;
		subtitle: string;
		clickDetail: string;
		items: CertificateData[];
	};
	certModal: {
		docTitle: string;
		closeWindow: string;
	};
	contact: {
		titleLeft: string;
		titleRight: string;
		subtitle: string;
		copiedMsg: string;
		emailLabel: string;
		copyBtn: string;
		githubLabel: string;
		linkedinLabel: string;
		instagramLabel: string;
	};
	footer: {
		builtWith: string;
		factoryOnline: string;
	};
}

export const translations: Record<Locale, TranslationContent> = {
	id: {
		nav: {
			home: 'BERANDA',
			about: 'TENTANG',
			skills: 'KEAHLIAN',
			experience: 'PENGALAMAN',
			projects: 'PROYEK',
			achievements: 'PENCAPAIAN',
			contact: 'KONTAK',
			letsTalk: 'HUBUNGI',
			contactTitle: 'Hubungi Nesya'
		},
		hero: {
			cvBadge: 'Curriculum Vitae',
			description:
				'Siswi SMK jurusan Rekayasa Perangkat Lunak (RPL) dengan pengalaman dalam pengembangan aplikasi web, perancangan alur sistem, serta Quality Assurance untuk menjaga keandalan perangkat lunak, dilengkapi ketertarikan pada perancangan UI/UX. Berkomitmen menghasilkan produk digital yang terstruktur, teruji, dan mudah digunakan.',
			statusLabel: 'Status:',
			statusValue: 'Student RPL',
			locationLabel: 'Location:',
			ctaProjects: 'LIHAT PROYEK',
			ctaContact: 'HUBUNGI SAYA'
		},
		about: {
			titleLeft: 'TENTANG',
			titleRight: 'SAYA',
			subtitle: 'Kenali Saya Lebih Dekat!',
			greeting: 'Halo! Saya Nesya',
			p1Start: 'Saya adalah siswi SMK jurusan',
			p1Highlight1: 'Rekayasa Perangkat Lunak (RPL)',
			p1Mid: 'yang menekuni pengembangan aplikasi web, pengujian kualitas perangkat lunak, serta perancangan',
			p1Highlight2: 'UI/UX',
			p1End: '. Saya senang mempelajari hal baru dan membangun proyek digital yang fungsional serta teruji.',
			p2Start:
				'Saya memiliki ketertarikan pada pengembangan website, penjaminan kualitas sistem, dan pembuatan aplikasi yang bermanfaat bagi pengguna, didukung pemahaman desain antarmuka',
			p2Highlight: 'UI/UX',
			p2End: 'agar produk lebih nyaman digunakan.',
			readyStatus: 'Siap belajar & berkembang',
			funFactsLabel: 'Fun Facts',
			facts: [
				'Gemar mengembangkan web dan mengeksplorasi teknologi baru',
				'Senang berkolaborasi dalam tim dan menyusun alur kerja proyek',
				'Antusias memecahkan kendala teknis dan menguji kualitas sistem',
				'Memiliki minat pada perancangan antarmuka UI/UX yang rapi'
			],
			factoryActive: 'CREATIVE FACTORY: ACTIVE'
		},
		skills: {
			title: 'KEAHLIAN',
			subtitle: 'Keahlian & Andalan Saya!',
			items: [
				{
					title: 'Pengembangan Web',
					iconType: 'web',
					tags: ['Laravel', 'SvelteKit', 'PHP', 'Tailwind CSS']
				},
				{
					title: 'Pengujian & Pemecahan Masalah',
					iconType: 'logic',
					tags: ['Manual Testing', 'Test Case & Bug Report', 'Logika Pemrograman', 'Debugging', 'Optimasi']
				},
				{
					title: 'Soft Skills',
					iconType: 'team',
					tags: ['Komunikasi', 'Kerja Sama Tim', 'Manajemen Waktu']
				},
				{
					title: 'Perancangan UI/UX',
					iconType: 'design',
					tags: ['Figma', 'Design System', 'Prototyping']
				}
			]
		},
		eduExp: {
			titleLeft: 'PENDIDIKAN &',
			titleRight: 'PENGALAMAN',
			workStudy: 'KERJA & BELAJAR',
			subtitle: 'Perjalanan Belajar & Kerja Saya!',
			major: 'Rekayasa Perangkat Lunak (RPL)',
			eduDesc:
				'Menempuh pendidikan kejuruan di bidang Rekayasa Perangkat Lunak dengan fokus pada pengembangan aplikasi web, perancangan alur sistem, basis data, dan pengujian kualitas perangkat lunak, serta dilengkapi pemahaman perancangan UI/UX.',
			exp1Title: 'Praktik Kerja Lapangan (PKL) — Quality Assurance (QA)',
			exp1Date: 'Sep – Des 2026',
			exp1Desc:
				'Melaksanakan pengujian fungsionalitas aplikasi berbasis web secara manual, menyusun skenario pengujian (test case), mendokumentasikan laporan bug, serta melakukan pengujian ulang (retesting) guna menjaga kualitas sistem sebelum rilis.',
			exp2Title: 'Kelas Industri — Konseptor',
			exp2Date: '2025 – 2026',
			exp2Desc:
				'Berperan sebagai konseptor dalam perancangan konsep sistem dan alur aplikasi berbasis web (termasuk Sistem E-Presensi Sekolah dan Learning Management System) bersama tim.'
		},
		projects: {
			titleLeft: 'PROYEK',
			titleRight: 'UNGGULAN',
			subtitle: 'Kumpulan Karya Terbaik Saya!',
			filterAll: 'Semua',
			filterQA: 'QA',
			filterConcept: 'Konseptor',
			filterWeb: 'Web Dev',
			ctaDetail: 'LIHAT DETAIL',
			items: [
				{
					title: 'Web Lobika',
					category: 'QA',
					icon: '🧪',
					description: 'Pengujian fungsionalitas & kualitas sistem aplikasi web Lobika.',
					fullDescription:
						'Melaksanakan pengujian Quality Assurance (QA) secara menyeluruh pada aplikasi web Lobika, mulai dari penyusunan test case, pengujian manual, pencatatan bug report, hingga retesting sebelum rilis.',
					tags: ['QA', 'Manual Testing', 'Test Case', 'Bug Report'],
					features: [
						'Penyusunan skenario pengujian (Test Case)',
						'Pengujian fungsionalitas & validasi form',
						'Dokumentasi laporan bug terstruktur',
						'Retesting & verifikasi perbaikan bug'
					],
					bannerType: 'qa',
					thumbnailBg: 'bg-[#1E1B4B]'
				},
				{
					title: 'Web Ancol Mansion & Ampro',
					category: 'QA',
					icon: '🏢',
					description: 'Pengujian Quality Assurance aplikasi web Ancol Mansion dan Ampro.',
					fullDescription:
						'Melakukan pengujian kualitas perangkat lunak secara manual pada sistem web Ancol Mansion dan Ampro untuk memastikan seluruh alur pengguna, tampilan antarmuka, dan fitur berjalan stabil.',
					tags: ['QA', 'Manual Testing', 'Retesting', 'Bug Report'],
					features: [
						'Pengujian end-to-end alur utama aplikasi',
						'Pengecekan kesesuaian UI/UX & responsivitas',
						'Pelacakan dan dokumentasi temuan bug',
						'Verifikasi kualitas sebelum tahap rilis'
					],
					bannerType: 'qa',
					thumbnailBg: 'bg-[#312E81]'
				},
				{
					title: 'Sistem E-Presensi',
					category: 'Konseptor',
					icon: '📲',
					description: 'Perancangan konsep sistem dan alur aplikasi E-Presensi Sekolah.',
					fullDescription:
						'Berperan sebagai konseptor dalam merancang alur kerja sistem, kebutuhan fitur, struktur pengguna, serta konsep antarmuka untuk Sistem E-Presensi Sekolah pada program Kelas Industri.',
					tags: ['Konseptor', 'System Flow', 'UI/UX', 'Web App'],
					features: [
						'Perancangan alur absensi & validasi pengguna',
						'Pemetaan hak akses siswa, guru, dan admin',
						'Penyusunan konsep fitur rekapitulasi kehadiran',
						'Kolaborasi penyelarasan konsep dengan tim developer'
					],
					bannerType: 'konseptor',
					thumbnailBg: 'bg-[#064E3B]'
				},
				{
					title: 'Learning Management System (LMS)',
					category: 'Konseptor',
					icon: '🎓',
					description: 'Perancangan konsep dan alur sistem aplikasi pembelajaran (LMS).',
					fullDescription:
						'Merancang konsep sistem dan alur interaksi Learning Management System (LMS) bersama tim Kelas Industri agar proses pengelolaan materi, tugas, dan evaluasi belajar berjalan terstruktur.',
					tags: ['Konseptor', 'System Flow', 'LMS', 'UI/UX'],
					features: [
						'Perancangan alur kelas, materi, dan penugasan',
						'Struktur navigasi untuk pengajar dan peserta didik',
						'Pemetaan alur penilaian & laporan progres',
						'Dokumentasi konsep sistem untuk pengembangan'
					],
					bannerType: 'konseptor',
					thumbnailBg: 'bg-[#0F766E]'
				},
				{
					title: 'Web Kedai Mamaw',
					category: 'Web Dev',
					icon: '🍜',
					description: 'Website profil usaha kuliner dan katalog menu Kedai Mamaw.',
					fullDescription:
						'Pengembangan website Kedai Mamaw untuk menampilkan daftar menu, informasi promo, dan profil usaha kuliner dengan tampilan menarik serta navigasi yang mudah digunakan pengunjung.',
					tags: ['Web Dev', 'Laravel', 'Tailwind CSS', 'Responsive'],
					features: [
						'Katalog menu makanan & minuman interaktif',
						'Tampilan responsif untuk mobile dan desktop',
						'Informasi lokasi dan pemesanan cepat',
						'Antarmuka bersih dan ramah pengguna'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#991B1B]'
				},
				{
					title: 'Web Indah Bakery',
					category: 'Web Dev',
					icon: '🥐',
					description: 'Website etalase produk roti dan informasi pemesanan Indah Bakery.',
					fullDescription:
						'Aplikasi web untuk toko roti Indah Bakery yang menyajikan katalog produk roti dan kue, detail kategori produk, serta kemudahan akses informasi pemesanan bagi pelanggan.',
					tags: ['Web Dev', 'PHP', 'Tailwind CSS', 'Catalog'],
					features: [
						'Galeri produk roti & kue berdasarkan kategori',
						'Halaman detail produk dan harga',
						'Desain visual hangat sesuai identitas toko roti',
						'Navigasi cepat dan ringan'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#92400E]'
				},
				{
					title: 'Web Sepeda',
					category: 'Web Dev',
					icon: '🚲',
					description: 'Website katalog dan informasi produk sepeda modern.',
					fullDescription:
						'Pengembangan website bertema katalog sepeda untuk menampilkan spesifikasi produk, kategori sepeda, serta informasi layanan toko secara terstruktur dan responsif.',
					tags: ['Web Dev', 'Laravel', 'Tailwind CSS', 'UI/UX'],
					features: [
						'Katalog sepeda dengan detail spesifikasi',
						'Filter kategori & tampilan kartu produk rapi',
						'Desain responsif di berbagai ukuran layar',
						'Struktur halaman informatif dan mudah dijelajahi'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#1E3A8A]'
				},
				{
					title: 'Web Toko Kopi',
					category: 'Web Dev',
					icon: '☕',
					description: 'Website coffee shop dengan showcase menu dan suasana kedai.',
					fullDescription:
						'Website untuk Toko Kopi yang dirancang dengan nuansa visual modern untuk menampilkan menu minuman kopi, cerita kedai, serta informasi jam operasional dan lokasi.',
					tags: ['Web Dev', 'SvelteKit', 'Tailwind CSS', 'UI/UX'],
					features: [
						'Showcase menu kopi & minuman signature',
						'Layout estetis dengan tata letak modern',
						'Responsif dan cepat diakses di perangkat mobile',
						'Informasi lokasi & kontak kedai'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#451A03]'
				},
				{
					title: 'Web Kasir Makanan',
					category: 'Web Dev',
					icon: '🧾',
					description: 'Aplikasi kasir (POS) berbasis web untuk transaksi usaha kuliner.',
					fullDescription:
						'Aplikasi kasir makanan berbasis web yang membantu pencatatan pesanan, perhitungan total pembayaran otomatis, manajemen menu, dan rekap transaksi harian secara praktis.',
					tags: ['Web Dev', 'PHP', 'MySQL', 'POS System'],
					features: [
						'Input pesanan & kalkulasi total otomatis',
						'Manajemen data menu dan harga',
						'Pencatatan riwayat transaksi penjualan',
						'Antarmuka kasir yang ringkas dan cepat'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#065F46]'
				},
				{
					title: 'Web Bookstore',
					category: 'Web Dev',
					icon: '📚',
					description: 'Website toko buku dengan katalog koleksi dan detail buku.',
					fullDescription:
						'Aplikasi web toko buku (Bookstore) untuk mengelola dan menampilkan daftar buku, kategori bacaan, detail sinopsis, serta fitur pencarian buku bagi pengunjung.',
					tags: ['Web Dev', 'Laravel', 'MySQL', 'CRUD'],
					features: [
						'Katalog buku lengkap dengan pencarian cepat',
						'Halaman detail buku, penulis, dan harga',
						'Pengelolaan data buku terstruktur',
						'Tampilan bersih dan nyaman dibaca'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#3730A3]'
				},
				{
					title: 'Web Barbershop',
					category: 'Web Dev',
					icon: '💈',
					description: 'Website layanan barbershop, daftar paket cukur, dan reservasi.',
					fullDescription:
						'Website profil dan layanan Barbershop yang menampilkan daftar layanan potong rambut, harga paket perawatan, galeri gaya rambut, dan informasi jadwal reservasi.',
					tags: ['Web Dev', 'Tailwind CSS', 'UI/UX', 'Responsive'],
					features: [
						'Daftar layanan & tarif paket barbershop',
						'Informasi jadwal dan kontak reservasi',
						'Tampilan maskulin, rapi, dan responsif',
						'Alur navigasi sederhana untuk pelanggan'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#18181B]'
				}
			]
		},
		projectModal: {
			keyFeatures: 'FITUR UTAMA',
			techStack: 'Tech Stack',
			close: 'Tutup',
			readyExplore: '⚡ Siap Eksplor'
		},
		achievements: {
			titleLeft: 'PENCAPAIAN',
			titleRight: 'SERTIFIKAT',
			subtitle: 'Jejak Pencapaian Belajar Saya!',
			clickDetail: 'KLIK DETAIL',
			items: [
				{
					title: 'Pelatihan Kampung Inggris Pare',
					issuer: 'Kampung Inggris Pare',
					date: '2025',
					description:
						'Program intensif peningkatan kecakapan berbahasa Inggris meliputi speaking, active listening, grammar for communication, dan presentasi publik.',
					icon: '🏅',
					badgeColor: '#FFD928'
				},
				{
					title: 'Sertifikat Frontend Developer',
					issuer: 'Coding Academy',
					date: 'Februari 2026',
					description:
						'Sertifikasi kompetensi rekayasa antarmuka web modern mencakup SvelteKit, arsitektur komponen, Tailwind CSS v4, integrasi RESTful API, dan optimasi performa.',
					icon: '📜',
					badgeColor: '#38BDF8'
				},
				{
					title: 'Koordinator Kegiatan GSSI',
					issuer: 'Gerakan Siswa Siswi Indonesia',
					date: 'Maret 2026',
					description:
						'Apresiasi kepemimpinan dan manajemen organisasi dalam memimpin, mengoordinasikan, dan menyukseskan rangkaian program kerja berskala pelajar se-Jabodetabek.',
					icon: '🏆',
					badgeColor: '#FFD928'
				}
			]
		},
		certModal: {
			docTitle: 'Sertifikat.doc',
			closeWindow: 'Tutup Jendela'
		},
		contact: {
			titleLeft: 'MARI',
			titleRight: 'TERHUBUNG!',
			subtitle:
				'Tertarik untuk berkolaborasi, berdiskusi, atau memiliki peluang proyek kreatif? Jangan ragu untuk menghubungi saya! ✨',
			copiedMsg: '✓ Email berhasil disalin ke clipboard!',
			emailLabel: 'EMAIL ADDRESS',
			copyBtn: 'SALIN',
			githubLabel: 'GITHUB PROFILE',
			linkedinLabel: 'LINKEDIN PROFILE',
			instagramLabel: 'INSTAGRAM'
		},
		footer: {
			builtWith: 'Nesya Ainurrosi. Built with 💗, Code, and Creativity.',
			factoryOnline: 'CREATIVE FACTORY: ONLINE'
		}
	},

	en: {
		nav: {
			home: 'HOME',
			about: 'ABOUT',
			skills: 'SKILLS',
			experience: 'EXPERIENCE',
			projects: 'PROJECTS',
			achievements: 'ACHIEVEMENTS',
			contact: 'CONTACT',
			letsTalk: "LET'S TALK",
			contactTitle: 'Contact Nesya'
		},
		hero: {
			cvBadge: 'Curriculum Vitae',
			description:
				'Vocational High School student majoring in Software Engineering (RPL) with hands-on experience in web application development, system flow design, and Quality Assurance to ensure software reliability, paired with a strong interest in UI/UX design. Committed to delivering structured, well-tested, and user-friendly digital products.',
			statusLabel: 'Status:',
			statusValue: 'RPL Student',
			locationLabel: 'Location:',
			ctaProjects: 'VIEW PROJECTS',
			ctaContact: 'CONTACT ME'
		},
		about: {
			titleLeft: 'ABOUT',
			titleRight: 'ME',
			subtitle: 'Get to Know Me Closer!',
			greeting: "Hi! I'm Nesya",
			p1Start: 'I am a vocational high school student majoring in',
			p1Highlight1: 'Software Engineering (RPL)',
			p1Mid: 'who focuses on web application development, software quality testing, and',
			p1Highlight2: 'UI/UX',
			p1End: 'design. I love learning new things and building functional, well-tested digital projects.',
			p2Start:
				'I am passionate about web development, system quality assurance, and creating useful applications for users, supported by a solid understanding of',
			p2Highlight: 'UI/UX',
			p2End: 'interface design so products feel intuitive and comfortable to use.',
			readyStatus: 'Ready to learn & grow',
			funFactsLabel: 'Fun Facts',
			facts: [
				'Passionate about web development and exploring new technologies',
				'Enjoys collaborating in teams and structuring project workflows',
				'Enthusiastic about solving technical issues and testing system quality',
				'Interested in crafting clean and thoughtful UI/UX interfaces'
			],
			factoryActive: 'CREATIVE FACTORY: ACTIVE'
		},
		skills: {
			title: 'SKILLS',
			subtitle: 'My Toolkit & Superpowers!',
			items: [
				{
					title: 'Web Development',
					iconType: 'web',
					tags: ['Laravel', 'SvelteKit', 'PHP', 'Tailwind CSS']
				},
				{
					title: 'Testing & Problem Solving',
					iconType: 'logic',
					tags: ['Manual Testing', 'Test Case & Bug Report', 'Programming Logic', 'Debugging', 'Optimization']
				},
				{
					title: 'Soft Skills',
					iconType: 'team',
					tags: ['Communication', 'Teamwork', 'Time Management']
				},
				{
					title: 'UI/UX Design',
					iconType: 'design',
					tags: ['Figma', 'Design System', 'Prototyping']
				}
			]
		},
		eduExp: {
			titleLeft: 'EDUCATION &',
			titleRight: 'EXPERIENCE',
			workStudy: 'WORK & STUDY',
			subtitle: 'My Learning & Work Journey!',
			major: 'Software Engineering (RPL)',
			eduDesc:
				'Pursuing vocational education in Software Engineering with a focus on web application development, system flow design, databases, and software quality assurance, complemented by UI/UX design fundamentals.',
			exp1Title: 'Internship (PKL) — Quality Assurance (QA)',
			exp1Date: 'Sep – Dec 2026',
			exp1Desc:
				'Performed manual functional testing on web applications, wrote detailed test cases, documented structured bug reports, and executed retesting to maintain system quality before release.',
			exp2Title: 'Industry Class — System Conceptor',
			exp2Date: '2025 – 2026',
			exp2Desc:
				'Served as a system conceptor designing application concepts and user flows for web-based systems (including School E-Attendance and Learning Management System) alongside the team.'
		},
		projects: {
			titleLeft: 'FEATURED',
			titleRight: 'PROJECTS',
			subtitle: 'A Collection of My Best Works!',
			filterAll: 'All',
			filterQA: 'QA',
			filterConcept: 'Conceptor',
			filterWeb: 'Web Dev',
			ctaDetail: 'VIEW DETAILS',
			items: [
				{
					title: 'Web Lobika',
					category: 'QA',
					icon: '🧪',
					description: 'Functional & quality assurance testing for the Lobika web application.',
					fullDescription:
						'Executed end-to-end Quality Assurance (QA) testing for the Lobika web application, from test case authoring and manual testing to structured bug reporting and pre-release retesting.',
					tags: ['QA', 'Manual Testing', 'Test Case', 'Bug Report'],
					features: [
						'Test scenario & test case authoring',
						'Functional & form validation testing',
						'Structured bug report documentation',
						'Retesting & bug fix verification'
					],
					bannerType: 'qa',
					thumbnailBg: 'bg-[#1E1B4B]'
				},
				{
					title: 'Web Ancol Mansion & Ampro',
					category: 'QA',
					icon: '🏢',
					description: 'Quality Assurance testing for Ancol Mansion and Ampro web apps.',
					fullDescription:
						'Conducted manual software quality testing on the Ancol Mansion and Ampro web systems to ensure all user flows, UI layouts, and core features operate reliably.',
					tags: ['QA', 'Manual Testing', 'Retesting', 'Bug Report'],
					features: [
						'End-to-end testing of core user flows',
						'UI/UX consistency & responsiveness checks',
						'Bug tracking and detailed documentation',
						'Pre-release quality verification'
					],
					bannerType: 'qa',
					thumbnailBg: 'bg-[#312E81]'
				},
				{
					title: 'E-Attendance System',
					category: 'Konseptor',
					icon: '📲',
					description: 'System concept and flow design for the School E-Attendance app.',
					fullDescription:
						'Acted as a system conceptor designing workflows, feature requirements, user roles, and interface concepts for the School E-Attendance System in the Industry Class program.',
					tags: ['Conceptor', 'System Flow', 'UI/UX', 'Web App'],
					features: [
						'Attendance workflow & user validation design',
						'Role permission mapping for students, teachers, and admins',
						'Attendance summary & reporting concept',
						'Cross-team alignment with developers'
					],
					bannerType: 'konseptor',
					thumbnailBg: 'bg-[#064E3B]'
				},
				{
					title: 'Learning Management System (LMS)',
					category: 'Konseptor',
					icon: '🎓',
					description: 'System concept and interaction flow design for an LMS web app.',
					fullDescription:
						'Designed the system concept and interaction flows for a Learning Management System (LMS) with the Industry Class team so course materials, assignments, and evaluations run smoothly.',
					tags: ['Conceptor', 'System Flow', 'LMS', 'UI/UX'],
					features: [
						'Class, material, and assignment flow design',
						'Navigation structure for teachers and students',
						'Grading & progress tracking flow mapping',
						'System concept documentation for development'
					],
					bannerType: 'konseptor',
					thumbnailBg: 'bg-[#0F766E]'
				},
				{
					title: 'Web Kedai Mamaw',
					category: 'Web Dev',
					icon: '🍜',
					description: 'Culinary business profile and menu catalog website for Kedai Mamaw.',
					fullDescription:
						'Developed the Kedai Mamaw website to showcase food & beverage menus, promotions, and business profile with an engaging layout and intuitive navigation.',
					tags: ['Web Dev', 'Laravel', 'Tailwind CSS', 'Responsive'],
					features: [
						'Interactive food & drink menu catalog',
						'Responsive layout for mobile and desktop',
						'Location info and quick ordering links',
						'Clean and user-friendly interface'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#991B1B]'
				},
				{
					title: 'Web Indah Bakery',
					category: 'Web Dev',
					icon: '🥐',
					description: 'Bakery product showcase and ordering info website for Indah Bakery.',
					fullDescription:
						'Web application for Indah Bakery presenting bread and pastry catalogs, category details, and easy ordering information for customers.',
					tags: ['Web Dev', 'PHP', 'Tailwind CSS', 'Catalog'],
					features: [
						'Categorized bread & pastry product gallery',
						'Product detail and pricing pages',
						'Warm visual design matching the bakery brand',
						'Fast and lightweight navigation'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#92400E]'
				},
				{
					title: 'Web Sepeda',
					category: 'Web Dev',
					icon: '🚲',
					description: 'Modern bicycle catalog and product information website.',
					fullDescription:
						'Built a bicycle catalog website presenting product specifications, bike categories, and store service information in a structured, responsive layout.',
					tags: ['Web Dev', 'Laravel', 'Tailwind CSS', 'UI/UX'],
					features: [
						'Bicycle catalog with detailed specifications',
						'Category filtering & clean product cards',
						'Responsive design across screen sizes',
						'Informative and easy-to-browse page structure'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#1E3A8A]'
				},
				{
					title: 'Web Toko Kopi',
					category: 'Web Dev',
					icon: '☕',
					description: 'Coffee shop website featuring signature drinks and store story.',
					fullDescription:
						'Designed a modern coffee shop website for Toko Kopi highlighting signature beverages, brand story, opening hours, and location details.',
					tags: ['Web Dev', 'SvelteKit', 'Tailwind CSS', 'UI/UX'],
					features: [
						'Signature coffee & beverage menu showcase',
						'Modern aesthetic layout & typography',
						'Fast and responsive on mobile devices',
						'Store location & contact information'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#451A03]'
				},
				{
					title: 'Web Kasir Makanan',
					category: 'Web Dev',
					icon: '🧾',
					description: 'Web-based Point of Sale (POS) app for culinary businesses.',
					fullDescription:
						'Web-based food cashier (POS) application that streamlines order entry, automatic total calculation, menu management, and daily transaction recaps.',
					tags: ['Web Dev', 'PHP', 'MySQL', 'POS System'],
					features: [
						'Order entry & automatic total calculation',
						'Menu and pricing management',
						'Sales transaction history tracking',
						'Fast and compact cashier interface'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#065F46]'
				},
				{
					title: 'Web Bookstore',
					category: 'Web Dev',
					icon: '📚',
					description: 'Bookstore web app with collection catalog and book details.',
					fullDescription:
						'Bookstore web application for managing and displaying book listings, reading categories, synopses, and quick book search for visitors.',
					tags: ['Web Dev', 'Laravel', 'MySQL', 'CRUD'],
					features: [
						'Full book catalog with fast search',
						'Book detail, author, and pricing pages',
						'Structured book data management',
						'Clean and comfortable reading layout'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#3730A3]'
				},
				{
					title: 'Web Barbershop',
					category: 'Web Dev',
					icon: '💈',
					description: 'Barbershop service website with haircut packages and booking info.',
					fullDescription:
						'Barbershop profile and service website showcasing haircut services, grooming packages, hairstyle gallery, and reservation schedules.',
					tags: ['Web Dev', 'Tailwind CSS', 'UI/UX', 'Responsive'],
					features: [
						'Barbershop service & package pricing list',
						'Schedule and reservation contact info',
						'Clean, sharp, and responsive layout',
						'Simple navigation flow for customers'
					],
					bannerType: 'web',
					thumbnailBg: 'bg-[#18181B]'
				}
			]
		},
		projectModal: {
			keyFeatures: 'KEY FEATURES',
			techStack: 'Tech Stack',
			close: 'Close',
			readyExplore: '⚡ Ready to Explore'
		},
		achievements: {
			titleLeft: 'ACHIEVEMENTS',
			titleRight: 'CERTIFICATES',
			subtitle: 'Milestones That Mark My Learning Journey!',
			clickDetail: 'VIEW DETAILS',
			items: [
				{
					title: 'Kampung Inggris Pare Training',
					issuer: 'Kampung Inggris Pare',
					date: '2025',
					description:
						'Intensive English proficiency program covering speaking, active listening, grammar for communication, and public presentation.',
					icon: '🏅',
					badgeColor: '#FFD928'
				},
				{
					title: 'Frontend Developer Certificate',
					issuer: 'Coding Academy',
					date: 'February 2026',
					description:
						'Competency certification in modern web interface engineering covering SvelteKit, component architecture, Tailwind CSS v4, RESTful API integration, and performance optimization.',
					icon: '📜',
					badgeColor: '#38BDF8'
				},
				{
					title: 'GSSI Event Coordinator',
					issuer: 'Gerakan Siswa Siswi Indonesia',
					date: 'March 2026',
					description:
						'Leadership and organizational management recognition for leading, coordinating, and executing student-scale work programs across Greater Jakarta.',
					icon: '🏆',
					badgeColor: '#FFD928'
				}
			]
		},
		certModal: {
			docTitle: 'Certificate.doc',
			closeWindow: 'Close Window'
		},
		contact: {
			titleLeft: "LET'S",
			titleRight: 'CONNECT!',
			subtitle:
				'Interested in collaborating, discussing ideas, or have a creative project opportunity? Feel free to reach out! ✨',
			copiedMsg: '✓ Email copied to clipboard!',
			emailLabel: 'EMAIL ADDRESS',
			copyBtn: 'COPY',
			githubLabel: 'GITHUB PROFILE',
			linkedinLabel: 'LINKEDIN PROFILE',
			instagramLabel: 'INSTAGRAM'
		},
		footer: {
			builtWith: 'Nesya Ainurrosi. Built with 💗, Code, and Creativity.',
			factoryOnline: 'CREATIVE FACTORY: ONLINE'
		}
	}
};

