export interface PhotographyPhoto {
	id: string;
	src: string;
	alt: string;
	label: string;
	width: number;
	height: number;
	layout: 'lead' | 'wide' | 'portrait' | 'square' | 'offset' | 'small';
}

export const photoPreviews: PhotographyPhoto[] = [
	{
		id: 'timber-roofline',
		src: '/images/optimized/photo-timber.webp',
		alt: 'A person stands beside a wooden building with a tiled roof.',
		label: 'A timber threshold',
		width: 1600,
		height: 2400,
		layout: 'lead',
	},
	{
		id: 'city-after-dark',
		src: '/images/optimized/photo-night-city.webp',
		alt: 'A wide city skyline lit against the night sky.',
		label: 'The city after dark',
		width: 2200,
		height: 1102,
		layout: 'wide',
	},
	{
		id: 'seated-figure',
		src: '/images/optimized/photo-buddha.webp',
		alt: 'A seated Buddha statue framed by trees and stonework.',
		label: 'A moment of stillness',
		width: 1800,
		height: 1200,
		layout: 'portrait',
	},
	{
		id: 'water-and-bridge',
		src: '/images/optimized/photo-bridge.webp',
		alt: 'A pavilion and white arched bridge reflected in water.',
		label: 'Across the water',
		width: 1800,
		height: 1200,
		layout: 'square',
	},
	{
		id: 'among-the-leaves',
		src: '/images/optimized/photo-chameleon.webp',
		alt: 'A green chameleon rests along a branch among leaves.',
		label: 'A small, alert life',
		width: 1800,
		height: 1200,
		layout: 'offset',
	},
	{
		id: 'moon-study',
		src: '/images/optimized/photo-moon.webp',
		alt: 'The moon, seen against a dark sky.',
		label: 'A closer look',
		width: 1009,
		height: 1010,
		layout: 'small',
	},
];
