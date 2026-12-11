<script lang="ts">
	import { onMount } from 'svelte';
	import Navbar from '#lib/components/pop-art/Navbar.svelte';
	import HeroSection from '#lib/components/pop-art/HeroSection.svelte';
	import AboutSection from '#lib/components/pop-art/AboutSection.svelte';
	import SkillsSection from '#lib/components/pop-art/SkillsSection.svelte';
	import EducationExperienceSection from '#lib/components/pop-art/EducationExperienceSection.svelte';
	import ProjectsSection from '#lib/components/pop-art/ProjectsSection.svelte';
	import AchievementsSection from '#lib/components/pop-art/AchievementsSection.svelte';
	import ContactSection from '#lib/components/pop-art/ContactSection.svelte';
	import Footer from '#lib/components/pop-art/Footer.svelte';
	import ProjectModal, { type ProjectData } from '#lib/components/pop-art/ProjectModal.svelte';
	import CertificateModal, { type CertificateData } from '#lib/components/pop-art/CertificateModal.svelte';

	// Email copy state
	let copiedEmail = $state(false);
	function copyEmail() {
		navigator.clipboard.writeText('nesyaainiurrosi@gmail.com');
		copiedEmail = true;
		setTimeout(() => (copiedEmail = false), 2500);
	}

	// Projects Data & Modal State
	const projects: ProjectData[] = [
		{
			title: 'UIC Press',
			description: 'Platform penerbitan digital Universitas Ibnu Chaldun.',
			fullDescription:
				'Platform penerbitan digital dan karya ilmiah untuk Universitas Ibnu Chaldun. Memfasilitasi penerbitan naskah dosen dan mahasiswa, katalog buku ber-ISBN, integrasi repository, dan sistem review editorial terstruktur.',
			tags: ['Laravel', 'MySQL', 'Tailwind CSS', 'PHP'],
			features: [
				'Manajemen Naskah & Proses Peer-Review',
				'Katalog Buku Digital Terindex ISBN',
				'Sistem Akun Multi-Role (Penulis, Editor, Reviewer)',
				'Pencarian Cepat & Pengunduhan Dokumen PDF'
			],
			bannerType: 'uic',
			thumbnailBg: 'bg-[#1E1B4B]',
			link: '#'
		},
		{
			title: 'E-Presensi Sekolah',
			description: 'Sistem presensi digital berbasis QR Code.',
			fullDescription:
				'Aplikasi presensi modern untuk lingkungan sekolah dengan otentikasi QR code dinamis dan validasi radius geolokasi. Memastikan absensi hadir tepat waktu dan meminimalisir kecurangan.',
			tags: ['Laravel', 'Nuxt', 'MySQL', 'REST API'],
			features: [
				'Dynamic QR Code Generator setiap 30 detik',
				'Validasi Geolocation Geofencing Sekolah',
				'Dashboard Admin & Rekapitulasi Presensi Otomatis',
				'Laporan Kehadiran Bulanan Format Excel/PDF'
			],
			bannerType: 'presensi',
			thumbnailBg: 'bg-[#064E3B]',
			link: '#'
		},
		{
			title: 'LinkKu',
			description: 'Layanan shortlink dengan manajemen link dan RBAC.',
			fullDescription:
				'Layanan perpendek tautan (URL Shortener) berfitur lengkap yang memungkinkan pengguna membuat tautan bermerek (branded domain), proteksi password pada link, serta analitik klik pengunjung terperinci.',
			tags: ['Laravel', 'PostgreSQL', 'Tailwind CSS'],
			features: [
				'Custom Slug & QR Code Generator Instan',
				'Proteksi Password & Masa Kadaluarsa Tautan',
				'Role-Based Access Control (RBAC)',
				'Grafik Analitik Pengunjung Real-Time'
			],
			bannerType: 'linkku',
			thumbnailBg: 'bg-[#312E81]',
			link: '#'
		},
		{
			title: 'Fitlog',
			description: 'Fitness tracker untuk mencatat aktivitas, latihan, dan progres.',
			fullDescription:
				'Aplikasi web pelacak kebugaran harian dengan antarmuka playful retro untuk mencatat repetisi workout, riwayat latihan beban, estimasi pembakaran kalori, dan visualisasi progres fisik mingguan.',
			tags: ['SvelteKit', 'Tailwind CSS', 'TypeScript'],
			features: [
				'Pencatatan Rutinitas Latihan Harian & Log Set',
				'Kalkulator Estimasi Kalori & Stopwatch Interaktif',
				'Grafik Perkembangan Beban & Konsistensi Latihan',
				'Penyimpanan Lokal Responsif & Cepat'
			],
			bannerType: 'fitlog',
			thumbnailBg: 'bg-[#38BDF8]',
			link: '#'
		}
	];

	let selectedProject = $state<ProjectData | null>(null);
	let isProjectModalOpen = $state(false);

	function openProjectModal(p: ProjectData) {
		selectedProject = p;
		isProjectModalOpen = true;
	}

	function closeProjectModal() {
		isProjectModalOpen = false;
	}

	// Certificates Data & Modal State
	const certificates: CertificateData[] = [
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
	];

	let selectedCert = $state<CertificateData | null>(null);
	let isCertModalOpen = $state(false);

	function openCertModal(c: CertificateData) {
		selectedCert = c;
		isCertModalOpen = true;
	}

	function closeCertModal() {
		isCertModalOpen = false;
	}
</script>

<div class="min-h-screen bg-[#FFF6E5] font-sans antialiased text-[#111111] selection:bg-[#FFD928] selection:text-[#111111]">
	<!-- ==================== A. NAVBAR (BRIGHT YELLOW #FFD928) ==================== -->
	<Navbar />

	<!-- ==================== B. HERO SECTION (ELECTRIC BLUE #1D5FE8 - POP ART CREATIVE FACTORY) ==================== -->
	<HeroSection />

	<!-- ==================== C. ABOUT SECTION (BRIGHT YELLOW #FFD928 - POP ART CREATIVE FACTORY) ==================== -->
	<AboutSection />

	<!-- ==================== D. SKILLS SECTION (POP PINK #F472B6 - POP ART CREATIVE FACTORY) ==================== -->
	<SkillsSection />

	<!-- ==================== E. EDUCATION & EXPERIENCE (MINT GREEN #3DE8A8 - POP ART CREATIVE FACTORY) ==================== -->
	<EducationExperienceSection />

	<!-- ==================== F. FEATURED PROJECTS (BRIGHT YELLOW #FFD91A - POP ART CREATIVE FACTORY) ==================== -->
	<ProjectsSection {projects} onSelectProject={openProjectModal} />

	<!-- ==================== G. ACHIEVEMENTS & CERTIFICATES (POP PINK #F472B6 - POP ART CREATIVE FACTORY) ==================== -->
	<AchievementsSection {certificates} onSelectCert={openCertModal} />

	<!-- ==================== H. CONTACT SECTION (ELECTRIC BLUE #1D5FE8 - POP ART CREATIVE FACTORY) ==================== -->
	<ContactSection />

	<!-- ==================== I. FOOTER (DEEP NAVY #0B1F7A - POP ART CREATIVE FACTORY) ==================== -->
	<Footer />

	<!-- Modals -->
	<ProjectModal
		project={selectedProject}
		isOpen={isProjectModalOpen}
		onClose={closeProjectModal}
	/>

	<CertificateModal
		item={selectedCert}
		isOpen={isCertModalOpen}
		onClose={closeCertModal}
	/>
</div>
