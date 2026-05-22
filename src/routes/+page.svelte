<script lang="ts">
	import Header from '$lib/components/landing/Header.svelte';
	import Hero from '$lib/components/landing/Hero.svelte';
	import Services from '$lib/components/landing/Services.svelte';
	import About from '$lib/components/landing/About.svelte';
	import Contact from '$lib/components/landing/Contact.svelte';
	import Footer from '$lib/components/landing/Footer.svelte';

	const { data } = $props();

	let heroCtaVisible = $state(true);

	function handleCtaClick() {
		const phoneNumber = data.landingPage?.contactSection?.contactSectionPhoneNumber || '5546091930';
		const cleanNumber = phoneNumber.replace(/\D/g, '');
		const formattedNumber = cleanNumber.startsWith('52') ? cleanNumber : `52${cleanNumber}`;
		const whatsappUrl = `https://wa.me/${formattedNumber}?text=Hola,%20me%20gustaría%20obtener%20más%20información%20sobre%20FUGA.`;
		window.open(whatsappUrl, '_blank');
	}
</script>

<div class="min-h-screen bg-black text-white">
	<Header
		showCta={!heroCtaVisible}
		onCtaClick={handleCtaClick}
		blogUrl={data.blogUrl}
		ctaLabel={data.landingPage?.callToActionLabel}
	/>
	<main>
		<Hero
			bind:ctaVisible={heroCtaVisible}
			onCtaClick={handleCtaClick}
			title={data.landingPage?.mainTitle}
			description={data.landingPage?.mainDescription}
			ctaLabel={data.landingPage?.callToActionLabel}
			heroImage={data.landingPage?.heroImage}
		/>
		<Services data={data.landingPage?.serviceSection} />
		<About data={data.landingPage?.aboutSection} />
		<Contact data={data.landingPage?.contactSection} onCtaClick={handleCtaClick} />
	</main>
	<Footer data={data.landingPage?.footerSection} />
</div>

