import { render, screen } from '@testing-library/svelte';
import { describe, expect, test } from 'vitest';
import '@testing-library/jest-dom/vitest';

import Hero from './Hero.svelte';

const defaultProps = {
	title: 'Comunidad Deportiva Multidisciplinaria',
	description:
		'FUGA es una comunidad para los amantes y apasionados del deporte, combinamos ciencia, experiencia y herramientas de desarrollo humano para crear tu mejor versión.',
	ctaLabel: 'Comienza a Entrenar Hoy'
};

describe('Hero.svelte', () => {
	test('should render hero section with correct data-testid', () => {
		render(Hero, { props: defaultProps });

		const heroSection = screen.getByTestId('hero-section');
		expect(heroSection).toBeInTheDocument();
		expect(heroSection).toHaveClass('bg-black', 'text-white');
	});

	test('should render main heading', () => {
		render(Hero, { props: defaultProps });

		const mainHeading = screen.getByTestId('hero-heading');
		expect(mainHeading).toBeInTheDocument();
		expect(mainHeading).toHaveTextContent('Comunidad Deportiva Multidisciplinaria');
	});

	test('should render hero description', () => {
		render(Hero, { props: defaultProps });

		const description = screen.getByTestId('hero-description');
		expect(description).toBeInTheDocument();
		expect(description).toHaveTextContent('FUGA es una comunidad');
		expect(description).toHaveTextContent('desarrollo humano');
	});

	test('should render contact action buttons', () => {
		render(Hero, {
			props: {
				...defaultProps,
				phoneNumber: '5546091930',
				instagramUrl: 'https://instagram.com/somosfugamx',
				locationAddress: 'Luz Saviñon 603bis'
			}
		});

		const whatsappCta = screen.getByTestId('cta-whatsapp');
		const phoneCta = screen.getByTestId('cta-phone');
		const mapsCta = screen.getByTestId('cta-maps');
		const instagramCta = screen.getByTestId('cta-instagram');

		expect(whatsappCta).toBeInTheDocument();
		expect(phoneCta).toBeInTheDocument();
		expect(mapsCta).toBeInTheDocument();
		expect(instagramCta).toBeInTheDocument();

		expect(whatsappCta).toHaveAttribute(
			'href',
			'https://wa.me/525546091930?text=Hola,%20me%20gustaría%20obtener%20más%20información%20sobre%20FUGA.'
		);
		expect(phoneCta).toHaveAttribute('href', 'tel:5546091930');
		expect(mapsCta).toHaveAttribute(
			'href',
			'https://www.google.com/maps/search/?api=1&query=Luz%20Savi%C3%B1on%20603bis'
		);
		expect(instagramCta).toHaveAttribute('href', 'https://instagram.com/somosfugamx');
	});

	test('should render background container', () => {
		render(Hero, { props: defaultProps });

		const background = screen.getByTestId('hero-background');
		expect(background).toBeInTheDocument();
	});
});
