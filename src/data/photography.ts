export interface JournalPhoto {
	src: string;
	alt: string;
	label: string;
	width: number;
	height: number;
	objectPosition?: string;
}

export interface PhotographyCollection {
	id: string;
	title: string;
	description: string;
	coverImage: JournalPhoto;
	photos: JournalPhoto[];
	albumUrl: string;
	embedUrl?: string;
	layout: 'lead' | 'side' | 'middle' | 'narrow' | 'final';
}

const frame = (
	src: string,
	alt: string,
	label: string,
	width: number,
	height: number,
	objectPosition?: string,
): JournalPhoto => ({ src, alt, label, width, height, objectPosition });

const timber = frame(
	'/images/optimized/photo-timber.webp',
	'A person stands beside a wooden building with a tiled roof.',
	'A timber threshold',
	1600,
	2400,
	'50% 48%',
);
const roof = frame(
	'/images/optimized/photo-roof.webp',
	'The underside of a tiled roof rises against an open sky.',
	'Under the roofline',
	1800,
	1200,
	'52% 48%',
);
const redBuilding = frame(
	'/images/optimized/photo-red-building.webp',
	'A red-toned building framed by bare branches.',
	'Branches and brick',
	1800,
	1200,
	'50% 55%',
);
const nightCity = frame(
	'/images/optimized/photo-night-city.webp',
	'A wide city skyline lit against the night sky.',
	'City after dark',
	2200,
	1102,
	'50% 54%',
);
const nightTower = frame(
	'/images/optimized/photo-tower-night.webp',
	'An illuminated tower rises above a city at night.',
	'A bright landmark',
	1800,
	1200,
	'50% 56%',
);
const nightBridge = frame(
	'/images/optimized/photo-night-bridge.webp',
	'A lit bridge stretches over dark water at night.',
	'Light across the water',
	1800,
	1200,
	'50% 56%',
);
const pondBridge = frame(
	'/images/optimized/photo-bridge.webp',
	'A pavilion and white arched bridge reflected in water.',
	'The other side of the bridge',
	1800,
	1200,
	'50% 54%',
);
const seaSunset = frame(
	'/images/optimized/hero-sunset.webp',
	'A low sun hangs above the horizon, reflected on a calm sea.',
	'The last light on the sea',
	2400,
	1600,
	'50% 52%',
);
const aircraft = frame(
	'/images/optimized/photo-aircraft.webp',
	'A formation of aircraft leaves white trails across a clouded sky.',
	'A passing formation',
	1800,
	1200,
	'51% 48%',
);
const moon = frame(
	'/images/optimized/photo-moon.webp',
	'The moon, seen against a dark sky.',
	'A closer look at the moon',
	1009,
	1010,
);
const cloudTower = frame(
	'/images/optimized/photo-cloud-tower.webp',
	'A slender tower stands beneath heavy clouds.',
	'Weather gathering',
	1800,
	1200,
	'50% 56%',
);
const iguana = frame(
	'/images/optimized/photo-iguana.webp',
	'A green iguana seen in close-up against a dark background.',
	'A quiet observer',
	1800,
	1200,
	'45% 48%',
);
const chameleon = frame(
	'/images/optimized/photo-chameleon.webp',
	'A green chameleon rests along a branch among leaves.',
	'Between the leaves',
	1800,
	1200,
	'50% 50%',
);

export const photographyCollections: PhotographyCollection[] = [
	{
		id: 'built-light',
		title: 'A place, held',
		description: 'Doorways, rooflines and the marks people leave in a place.',
		coverImage: timber,
		photos: [timber, roof, redBuilding],
		albumUrl: '',
		layout: 'lead',
	},
	{
		id: 'after-dark',
		title: 'After the last light',
		description: 'Windows, reflections and a few bright landmarks continuing into the night.',
		coverImage: nightCity,
		photos: [nightCity, nightTower, nightBridge],
		albumUrl: '',
		layout: 'side',
	},
	{
		id: 'waterline',
		title: 'What the water keeps',
		description: 'Quiet reflections, a low sun, and the shifting line where sea meets sky.',
		coverImage: pondBridge,
		photos: [pondBridge, seaSunset],
		albumUrl: '',
		layout: 'middle',
	},
	{
		id: 'small-lives',
		title: 'Small, alert lives',
		description: 'Two close studies in stillness, texture and watchful eyes.',
		coverImage: chameleon,
		photos: [chameleon, iguana],
		albumUrl: '',
		layout: 'narrow',
	},
	{
		id: 'looking-up',
		title: 'Looking up',
		description: 'A passing formation, a distant tower, and the moon in another scale.',
		coverImage: aircraft,
		photos: [aircraft, cloudTower, moon],
		albumUrl: '',
		layout: 'final',
	},
];
