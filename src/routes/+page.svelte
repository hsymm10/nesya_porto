<script lang="ts">
	import { onMount } from 'svelte';
	import { locale, initLocale } from '#lib/i18n/locale.js';
	import { translations } from '#lib/i18n/translations.js';
	import Navbar from '#lib/components/pop-art/Navbar.svelte';
	import HeroSection from '#lib/components/pop-art/HeroSection.svelte';
	import AboutSection from '#lib/components/pop-art/AboutSection.svelte';
	import SkillsSection from '#lib/components/pop-art/SkillsSection.svelte';
	import EducationExperienceSection from '#lib/components/pop-art/EducationExperienceSection.svelte';
	import ProjectsSection from '#lib/components/pop-art/ProjectsSection.svelte';
	import AchievementsSection from '#lib/components/pop-art/AchievementsSection.svelte';
	import ContactSection from '#lib/components/pop-art/ContactSection.svelte';
	import Footer from '#lib/components/pop-art/Footer.svelte';
	import NesyaAiChat from '#lib/components/pop-art/NesyaAiChat.svelte';
	import ProjectModal, { type ProjectData } from '#lib/components/pop-art/ProjectModal.svelte';
	import CertificateModal, { type CertificateData } from '#lib/components/pop-art/CertificateModal.svelte';

	onMount(() => {
		initLocale();
	});

	let t = $derived(translations[$locale]);
	let projects = $derived(t.projects.items);
	let certificates = $derived(t.achievements.items);

	let selectedProjectIdx = $state<number | null>(null);
	let isProjectModalOpen = $state(false);
	let selectedProject = $derived(
		selectedProjectIdx !== null ? (projects[selectedProjectIdx] ?? null) : null
	);

	function openProjectModal(p: ProjectData) {
		const idx = projects.findIndex((item) => item.title === p.title);
		selectedProjectIdx = idx >= 0 ? idx : 0;
		isProjectModalOpen = true;
	}

	function closeProjectModal() {
		isProjectModalOpen = false;
	}

	let selectedCertIdx = $state<number | null>(null);
	let isCertModalOpen = $state(false);
	let selectedCert = $derived(
		selectedCertIdx !== null ? (certificates[selectedCertIdx] ?? null) : null
	);

	function openCertModal(c: CertificateData) {
		const idx = certificates.findIndex((item) => item.title === c.title);
		selectedCertIdx = idx >= 0 ? idx : 0;
		isCertModalOpen = true;
	}

	function closeCertModal() {
		isCertModalOpen = false;
	}
</script>

<div class="min-h-screen bg-[#FFF6E5] font-sans antialiased text-[#111111] selection:bg-[#FFD928] selection:text-[#111111]">
	<Navbar />
	<HeroSection />
	<AboutSection />
	<SkillsSection />
	<EducationExperienceSection />
	<ProjectsSection {projects} onSelectProject={openProjectModal} />
	<AchievementsSection {certificates} onSelectCert={openCertModal} />
	<ContactSection />
	<Footer />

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

	<NesyaAiChat />
</div>
