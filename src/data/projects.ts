export interface ProjectMetric {
	value: string;
	label: string;
}

export type ProjectStatus = 'published' | 'coming-soon';

export type ProjectVariant = 'featured' | 'horizontal' | 'standard';

export interface Project {
	id: string;
	slug: string;
	title: string;
	category: string;
	filterCategory: string;
	description: string;
	metrics: ProjectMetric[];
	tags?: string[];
	expandable?: boolean;
	backgroundImage: string;
	backgroundPosition?: string;
	status: ProjectStatus;
	statusLabel: string;
	href?: string;
	featured?: boolean;
}

export const projects: Project[] = [
	{
		id: 'dcs-flow-title',
		slug: 'dcs-flow',
		title: 'DCS Flow',
		category: 'Enterprise · Operación Aeroportuaria',
		filterCategory: 'Travel Tech',
		description:
			'Evolución de herramientas legacy de check-in y embarque hacia una plataforma unificada, co-diseñada a partir de investigación en campo y validación con agentes reales.',
		metrics: [
			{ value: '10–30 s', label: 'Check-in por pasajero' },
			{ value: '6×', label: 'Capacidad por hora' },
		],
		tags: ['Product Design', 'UX Research', 'Architecture'],
		backgroundImage: 'projects/dcs-flow/dcs-hero-hall.webp',
		backgroundPosition: 'center center',
		status: 'published',
		statusLabel: 'Caso publicado',
		href: 'proyectos/dcs-flow',
		featured: true,
	},
	{
		id: 'kiu-booking-title',
		slug: 'kiu-booking-ecommerce',
		title: 'KIU Booking & E-commerce',
		category: 'B2B/B2C · Travel Tech & IA',
		filterCategory: 'Travel Tech',
		description:
			'Reducción de fricción en flujos transaccionales globales mediante analítica comportamental y síntesis con IA.',
		metrics: [
			{ value: '−34%', label: 'Rage clicks' },
			{ value: '+18%', label: 'Conversión' },
		],
		backgroundImage: 'images/booking-bg.webp',
		backgroundPosition: 'right center',
		status: 'coming-soon',
		statusLabel: 'Caso en preparación',
	},
	{
		id: 'aa2000-title',
		slug: 'aa2000-fast-pass-delivery-point',
		title: 'AA2000: Fast Pass & Delivery Point',
		category: 'Phygital · Field Research',
		filterCategory: 'Research',
		description:
			'Co-creación de productos digitales híbridos para terminales aeroportuarias mediante observación en campo y pruebas de usabilidad.',
		metrics: [
			{ value: '−62%', label: 'Tiempo de fila' },
			{ value: '+41%', label: 'Uso del servicio' },
		],
		tags: ['Product Design', 'Service Design', 'Research'],
		expandable: true,
		backgroundImage: 'images/aa2000-bg.webp',
		backgroundPosition: 'right center',
		status: 'coming-soon',
		statusLabel: 'Caso en preparación',
	},
	{
		id: 'kiu-design-system-title',
		slug: 'kiu-design-system-multi-vertical',
		title: 'KIU Design System Multi-Vertical',
		category: 'Design Ops · Escalabilidad',
		filterCategory: 'Design Systems',
		description:
			'Arquitectura de componentes y jerarquía visual unificada para verticales de Booking, Payments y Cargo en células ágiles.',
		metrics: [
			{ value: '−48%', label: 'Tiempo de diseño' },
			{ value: '+3×', label: 'Entrega de features' },
		],
		backgroundImage: 'images/design-system-bg.webp',
		backgroundPosition: 'right center',
		status: 'coming-soon',
		statusLabel: 'Caso en preparación',
	},
];

export const projectCategories: string[] = [
	'Todos',
	...new Set(projects.map((project) => project.filterCategory)),
];
