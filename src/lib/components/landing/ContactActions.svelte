<script lang="ts">
	let {
		phoneNumber = '5546091930',
		instagramUrl = 'https://www.instagram.com/somosfugamx/',
		locationAddress = 'Luz Saviñon 603bis, Del Valle, Benito Juarez, CDMX'
	} = $props<{
		phoneNumber?: string | null;
		instagramUrl?: string | null;
		locationAddress?: string | null;
	}>();

	// Format numbers and links
	const cleanNumber = $derived(phoneNumber?.replace(/\D/g, '') || '5546091930');
	const formattedWhatsappNumber = $derived(cleanNumber.startsWith('52') ? cleanNumber : `52${cleanNumber}`);
	const whatsappUrl = $derived(
		`https://wa.me/${formattedWhatsappNumber}?text=Hola,%20me%20gustaría%20obtener%20más%20información%20sobre%20FUGA.`
	);
	const phoneUrl = $derived(`tel:${cleanNumber}`);
	const mapsUrl = $derived(
		`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
			locationAddress || 'FUGA Core Luz Saviñon 603bis Del Valle CDMX'
		)}`
	);

	// Display formatted phone number
	const displayPhone = $derived(
		phoneNumber ? phoneNumber.replace(/(\d{2})(\d{4})(\d{4})/, '$1 $2 $3') : '55 4609 1930'
	);
</script>

<div
	class="mt-8 flex flex-row justify-center gap-4 px-4 w-full max-w-3xl md:grid md:grid-cols-4 md:gap-6"
	data-testid="contact-actions"
>
	<!-- WhatsApp -->
	<a
		href={whatsappUrl}
		target="_blank"
		rel="noopener noreferrer"
		class="group flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-white hover:border-white hover:text-black hover:shadow-white/5 md:h-auto md:w-auto md:flex-col md:rounded-2xl md:p-5"
		data-testid="cta-whatsapp"
	>
		<div
			class="rounded-full bg-white/0 p-0 text-gray-300 transition-all duration-300 group-hover:text-black md:mb-3 md:rounded-xl md:bg-white/5 md:p-3"
		>
			<svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.863-9.858.002-2.634-1.02-5.11-2.881-6.974-1.86-1.863-4.334-2.886-6.97-2.887-5.442 0-9.87 4.42-9.874 9.86-.001 1.762.463 3.484 1.344 5.013l-.974 3.565 3.662-.96zm11.367-6.406c-.31-.156-1.834-.905-2.119-1.01-.285-.104-.493-.156-.7.156-.207.312-.802 1.01-.984 1.218-.18.21-.362.235-.672.079-.31-.156-1.31-.483-2.496-1.54-1.01-.9-1.694-2.012-1.89-2.324-.196-.312-.02-.48.136-.635.14-.14.31-.362.466-.543.156-.18.207-.312.31-.52.104-.208.052-.39-.026-.546-.078-.156-.7-1.688-.958-2.312-.25-.603-.504-.522-.689-.533-.18-.01-.387-.012-.594-.012s-.54.078-.825.39c-.285.312-1.09 1.066-1.09 2.6 0 1.534 1.114 3.018 1.27 3.226.155.208 2.192 3.348 5.31 4.697.74.32 1.319.512 1.77.656.745.236 1.423.203 1.957.124.597-.087 1.834-.75 2.093-1.438.259-.688.259-1.277.18-1.4-.078-.125-.285-.205-.596-.361z"
				/>
			</svg>
		</div>
		<span class="hidden text-sm font-bold text-white transition-colors group-hover:text-black tracking-wide md:block">WhatsApp</span>
		<span
			class="hidden mt-1 text-center text-xs font-medium text-gray-400 transition-colors group-hover:text-black/60 md:block"
		>
			Escríbenos
		</span>
	</a>

	<!-- Phone Call -->
	<a
		href={phoneUrl}
		class="group flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-white hover:border-white hover:text-black hover:shadow-white/5 md:h-auto md:w-auto md:flex-col md:rounded-2xl md:p-5"
		data-testid="cta-phone"
	>
		<div
			class="rounded-full bg-white/0 p-0 text-gray-300 transition-all duration-300 group-hover:text-black md:mb-3 md:rounded-xl md:bg-white/5 md:p-3"
		>
			<svg
				class="h-6 w-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-hidden="true"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2.2"
					d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
				/>
			</svg>
		</div>
		<span class="hidden text-sm font-bold text-white transition-colors group-hover:text-black tracking-wide md:block">Llamar</span>
		<span
			class="hidden mt-1 text-center text-xs font-medium text-gray-400 transition-colors group-hover:text-black/60 md:block"
		>
			{displayPhone}
		</span>
	</a>

	<!-- Location / Maps -->
	<a
		href={mapsUrl}
		target="_blank"
		rel="noopener noreferrer"
		class="group flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-white hover:border-white hover:text-black hover:shadow-white/5 md:h-auto md:w-auto md:flex-col md:rounded-2xl md:p-5"
		data-testid="cta-maps"
	>
		<div
			class="rounded-full bg-white/0 p-0 text-gray-300 transition-all duration-300 group-hover:text-black md:mb-3 md:rounded-xl md:bg-white/5 md:p-3"
		>
			<svg
				class="h-6 w-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-hidden="true"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2.2"
					d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
				/>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2.2"
					d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
				/>
			</svg>
		</div>
		<span class="hidden text-sm font-bold text-white transition-colors group-hover:text-black tracking-wide md:block">Ubicación</span>
		<span
			class="hidden mt-1 max-w-full truncate px-1 text-center text-xs font-medium text-gray-400 transition-colors group-hover:text-black/60 md:block"
		>
			Luz Saviñón 603
		</span>
	</a>

	<!-- Instagram -->
	<a
		href={instagramUrl}
		target="_blank"
		rel="noopener noreferrer"
		class="group flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-white hover:border-white hover:text-black hover:shadow-white/5 md:h-auto md:w-auto md:flex-col md:rounded-2xl md:p-5"
		data-testid="cta-instagram"
	>
		<div
			class="rounded-full bg-white/0 p-0 text-gray-300 transition-all duration-300 group-hover:text-black md:mb-3 md:rounded-xl md:bg-white/5 md:p-3"
		>
			<svg
				class="h-6 w-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				stroke-width="2.2"
				aria-hidden="true"
			>
				<rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
				<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
				<line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
			</svg>
		</div>
		<span class="hidden text-sm font-bold text-white transition-colors group-hover:text-black tracking-wide md:block">Instagram</span>
		<span
			class="hidden mt-1 text-center text-xs font-medium text-gray-400 transition-colors group-hover:text-black/60 md:block"
		>
			@somosfugamx
		</span>
	</a>
</div>
