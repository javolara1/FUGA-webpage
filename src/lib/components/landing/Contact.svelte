<script lang="ts">
	import Button from '$lib/components/common/Button.svelte';
	import type { ContactSection } from '$lib/types';

	let {
		data,
		onCtaClick = () => {}
	}: {
		data?: ContactSection | null;
		onCtaClick?: () => void;
	} = $props();

	// Parse location into lines for display
	const locationLines = $derived(data?.contactSectionLocation?.split('\n') ?? []);
</script>

{#if data?.visible}
	<section
		id="contact"
		class="bg-black py-12 text-white sm:py-16 lg:py-20"
		data-testid="contact-section"
	>
		<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
			<div class="mb-12 text-center">
				<h2 class="mt-8 mb-8 text-3xl font-bold sm:text-3xl md:text-4xl">
					{data.contactSectionTitle}
				</h2>
				<p class="mx-auto text-base text-gray-300 sm:text-lg">
					{data.contactSectionDescription}
				</p>
			</div>

			<!-- Contact Information - Three Column Layout -->
			<div class="grid grid-cols-1 gap-8 sm:grid-cols-3">
				<!-- Location -->
				{#if data.contactSectionLocation}
					<a
						href="https://www.google.com/maps/search/?api=1&query={encodeURIComponent(
							data.contactSectionLocation
						)}"
						target="_blank"
						rel="noopener noreferrer"
						class="group flex flex-col items-center p-6 text-center transition-all duration-300 rounded-2xl border border-white/5 bg-white/0 hover:bg-white/5 hover:border-white/20"
					>
						<div
							class="mb-4 rounded-lg bg-gray-800 p-3 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black"
						>
							<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
								></path>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
								></path>
							</svg>
						</div>
						<h4 class="mb-1 text-lg font-bold text-white transition-colors">Ubicación</h4>
						{#each locationLines as line, index (index)}
							<p
								class={index === 0
									? 'text-gray-300 transition-colors group-hover:text-white'
									: 'text-gray-400 transition-colors group-hover:text-gray-300'}
							>
								{line}
							</p>
						{/each}
					</a>
				{/if}

				<!-- Phone -->
				{#if data.contactSectionPhoneNumber}
					<a
						href="tel:{data.contactSectionPhoneNumber.replace(/\D/g, '')}"
						class="group flex flex-col items-center p-6 text-center transition-all duration-300 rounded-2xl border border-white/5 bg-white/0 hover:bg-white/5 hover:border-white/20"
					>
						<div
							class="mb-4 rounded-lg bg-gray-800 p-3 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black"
						>
							<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
								></path>
							</svg>
						</div>
						<h4 class="mb-1 text-lg font-bold text-white transition-colors">Teléfono</h4>
						<p class="text-gray-300 transition-colors group-hover:text-white">
							{data.contactSectionPhoneNumber}
						</p>
					</a>
				{/if}

				<!-- Email -->
				{#if data.contactSectionEmail}
					<a
						href="mailto:{data.contactSectionEmail}"
						class="group flex flex-col items-center p-6 text-center transition-all duration-300 rounded-2xl border border-white/5 bg-white/0 hover:bg-white/5 hover:border-white/20"
					>
						<div
							class="mb-4 rounded-lg bg-gray-800 p-3 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black"
						>
							<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
								></path>
							</svg>
						</div>
						<h4 class="mb-1 text-lg font-bold text-white transition-colors">Correo Electrónico</h4>
						<p class="text-gray-300 transition-colors group-hover:text-white">
							{data.contactSectionEmail}
						</p>
					</a>
				{/if}
			</div>

			{#if data.contactSectionLastMessage}
				<p class="mt-12 text-center text-lg text-gray-300 italic">
					{data.contactSectionLastMessage}
				</p>
			{/if}

			<!-- CTA Button -->
			{#if data.contactSectionActionButton}
				<div class="mt-10 flex justify-center">
					<Button variant="primary" size="lg" onclick={onCtaClick}>
						{data.contactSectionActionButton}
					</Button>
				</div>
			{/if}
		</div>
	</section>
{/if}
