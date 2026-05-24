<script lang="ts">
	import Header from '$lib/components/landing/Header.svelte';
	import Hero from '$lib/components/landing/Hero.svelte';
	import Services from '$lib/components/landing/Services.svelte';
	import About from '$lib/components/landing/About.svelte';
	import Contact from '$lib/components/landing/Contact.svelte';
	import Footer from '$lib/components/landing/Footer.svelte';

	const { data } = $props();

	let heroCtaVisible = $state(true);

	// Extract contact details
	const phoneNumber = $derived(data.landingPage?.contactSection?.contactSectionPhoneNumber);
	const locationAddress = $derived(data.landingPage?.contactSection?.contactSectionLocation);
	const instagramUrl = $derived(
		data.landingPage?.footerSection?.footerSectionSocialNetworks?.find((n) =>
			n.LinkLabel.toLowerCase().includes('instagram')
		)?.LinkUrl ||
			data.landingPage?.footerSection?.footerSectionSocialNetworks?.[0]?.LinkUrl ||
			'https://www.instagram.com/somosfugamx/'
	);

	function handleCtaClick() {
		const cleanNumber = phoneNumber?.replace(/\D/g, '') || '5546091930';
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
			{phoneNumber}
			{instagramUrl}
			{locationAddress}
		/>
		<Services data={data.landingPage?.serviceSection} />
		<About data={data.landingPage?.aboutSection} />
		<Contact data={data.landingPage?.contactSection} onCtaClick={handleCtaClick} />
	</main>
	<Footer data={data.landingPage?.footerSection} />
</div>

