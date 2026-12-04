export interface DcsMetaItem {
	label: string;
	value: string;
}

export interface DcsOperationMetric {
	value: string;
	label: string;
	icon: string;
}

export interface DcsOperationCard {
	id: 'checkin' | 'boarding';
	title: string;
	metrics: DcsOperationMetric[];
	video: string;
	poster: string;
	ariaLabel: string;
}

export interface DcsComparisonCard {
	title: string;
	highlighted?: boolean;
	metrics: {
		icon: 'timer' | 'clicks' | 'passengers';
		value: string;
		label: string;
	}[];
}

export interface DcsTradeoffRow {
	dimension: string;
	fscValue: string;
	lccValue: string;
	highlight?: boolean;
}

export interface DcsAirportContext {
	code: string;
	city: string;
	image: string;
	alt: string;
	highlights: string[];
	pinTop: string;
	pinLeft: string;
}

export const dcsFlowData = {
	seo: {
		title: 'DCS Flow — Caso de estudio | Walter Martínez',
		description:
			'Caso de UX Research y Product Design en co-autoría para DCS Flow: la evolución de los flujos de check-in y embarque hacia una plataforma aeroportuaria unificada.',
	},
	hero: {
		breadcrumbCurrent: 'DCS Flow',
		eyebrow: 'Caso de estudio · KIU System Solutions',
		titleLine1: 'Operación en aeropuerto,',
		titleLine2Prefix: 'diseñada como ',
		titleHighlight: 'sistema',
		subtitle:
			'Cómo transformamos herramientas dispersas de check-in y embarque en una plataforma unificada capaz de responder a distintos escenarios operativos.',
		ctaLabel: 'Explorar el caso',
		mobileImage: 'projects/dcs-flow/dcs-hero-mobile.webp',
		desktopImage: 'projects/dcs-flow/dcs-hero-hall.webp',
		meta: [
			{ label: 'Rol', value: 'Product Designer' },
			{ label: 'Organización', value: 'KIU System Solutions' },
			{ label: 'Tipo', value: 'Enterprise · B2B' },
			{ label: 'Plataformas', value: 'Desktop & Mobile' },
		] satisfies DcsMetaItem[],
	},
	context: {
		title: '¿Qué es un DCS?',
		lead: 'Se trata del ecosistema de servicios y aplicaciones encargado de gestionar la salida de cada vuelo, con foco principal en Check-in y Embarque.',
		constraint:
			'El desarrollo de la nueva solución partía de una exigencia crítica: cumplir los ritmos de atención que demanda una aerolínea low-cost sin resignar precisión ni control operativo.',
		cards: [
			{
				id: 'checkin',
				title: 'Check-in',
				metrics: [
					{ value: '200', label: 'pasajeros', icon: 'projects/dcs-flow/icon-passengers.svg' },
					{ value: '2 a 3 h', label: 'antes de partir', icon: 'projects/dcs-flow/icon-calendar.svg' },
					{ value: '60 s', label: 'por pasajero', icon: 'projects/dcs-flow/icon-speed.svg' },
				],
				video: 'projects/dcs-flow/dcs-discovery-field.mp4',
				poster: 'projects/dcs-flow/dcs-discovery-field-poster.webp',
				ariaLabel:
					'Recreación del contexto operativo de check-in: agente en mostrador recibiendo la documentación de un pasajero.',
			},
			{
				id: 'boarding',
				title: 'Embarque',
				metrics: [
					{ value: '200', label: 'pasajeros', icon: 'projects/dcs-flow/icon-passengers.svg' },
					{ value: '30 min', label: 'de embarque', icon: 'projects/dcs-flow/icon-clock.svg' },
					{ value: '9 s', label: 'por pasajero', icon: 'projects/dcs-flow/icon-speed.svg' },
				],
				video: 'projects/dcs-flow/dcs-boarding.mp4',
				poster: 'projects/dcs-flow/dcs-boarding-poster.webp',
				ariaLabel:
					'Recreación del contexto operativo de embarque: agente escaneando un pase de abordar con código QR en puerta.',
			},
		] satisfies DcsOperationCard[],
		closingNotes: [
			'El Tiempo de Atención Media (TAM) pasó a ser el indicador central para medir la eficacia real del producto.',
			'Tomando como referencia aeronaves de 189 plazas, proyectamos la operación sobre un escenario base de 200 pasajeros por vuelo.',
		],
	},
	legacyEval: {
		bgImage: 'projects/dcs-flow/dcs-starting-airport.webp',
		titlePrefix: 'Diagnóstico:',
		titleHighlight: 'KIU Check-in',
		lead: 'Partimos de un sistema propio construido sobre tecnología legacy, moldeado por decisiones acumuladas y atado a una lógica heredada de comandos por consola.',
		windowImage: 'projects/dcs-flow/dcs-starting-window.webp',
		windowAlt:
			'Reconstrucción visual representativa de la primera versión de la interfaz de Check-in de KIU.',
		windowCaption:
			'Reconstrucción de interfaz: esquema representativo del diseño inicial de KIU Check-in.',
		processTitle: 'Una secuencia lineal y poco flexible',
		processLead:
			'La estructura paso a paso imponía interacciones obligatorias al agente, incluso frente a trámites simples que no las necesitaban.',
		flowStart: 'Buscar pasajero',
		flowEnd: 'Check-in',
		processNote:
			'Las revisiones internas dejaron en evidencia un flujo intrincado y distante de la dinámica real en mostrador, impulsando un replanteo integral del producto.',
	},
	fieldDiscovery: {
		bgImage: 'projects/dcs-flow/dcs-discovery-counters.webp',
		title: 'Observación en terreno',
		lead: 'Acompañamos la operatoria diaria de los agentes en aeropuerto para ver cómo utilizaban sus herramientas y recoger sus testimonios en el puesto de trabajo.',
		video: 'projects/dcs-flow/dcs-discovery-field.mp4',
		poster: 'projects/dcs-flow/dcs-discovery-field-poster.webp',
		videoAriaLabel:
			'Recreación del trabajo de campo en mostrador de check-in durante la atención a pasajeros.',
		agentImage: 'projects/dcs-flow/dcs-discovery-agent.webp',
		findings: [
			{ icon: 'school', title: 'Equipos jóvenes con inducción breve' },
			{ icon: 'groups', title: 'Aprendizaje cotidiano entre pares' },
			{ icon: 'schedule', title: 'Ventanas operativas muy ajustadas' },
			{ icon: 'bolt', title: 'Atención bajo presión constante' },
		] as const,
		quote:
			'“Casi todo lo terminás incorporando en el día a día, mirando y preguntando a tus compañeros.”',
		synthesisPrefix: 'Detectamos un perfil específico de',
		synthesisHighlight: 'agente low-cost (LCC)',
		synthesisSuffix: 'con exigencias operativas propias.',
	},
	quickCheckin: {
		sceneImage: 'projects/dcs-flow/dcs-quick-scene.webp',
		sceneAlt:
			'Recreación operativa en mostrador con Quick Check-in abierto en pantalla mientras el agente recibe un documento.',
		title: 'De un flujo rígido a una atención adaptable.',
		lead: 'Con Quick Check-in co-diseñamos una nueva arquitectura de interacción junto al equipo de diseño y producto: los agentes pasaron a resolver gestiones directas desde el listado, consultar datos contextuales al instante y abrir el detalle completo solo cuando el caso lo amerita.',
		cards: [
			{
				title: 'KIU Check-in v1',
				highlighted: false,
				metrics: [
					{ icon: 'timer', value: '2 a 3 min', label: 'por pasajero' },
					{ icon: 'clicks', value: '8 a 12', label: 'clics por gestión' },
					{ icon: 'passengers', value: '~20', label: 'pasajeros / hora' },
				],
			},
			{
				title: 'Quick Check-in',
				highlighted: true,
				metrics: [
					{ icon: 'timer', value: '10 a 30 s', label: 'por pasajero' },
					{ icon: 'clicks', value: '3 a 7', label: 'clics por gestión' },
					{ icon: 'passengers', value: '~120', label: 'pasajeros / hora' },
				],
			},
		] satisfies DcsComparisonCard[],
	},
	mobileChapter: {
		intro: {
			bgImage: 'projects/dcs-flow/dcs-checkin-mobile-hall.webp',
			title: 'Check-in Mobile',
			lead: 'El paso siguiente consistió en llevar la agilidad de Quick Check-in al entorno móvil para que el personal pudiera asistir pasajeros lejos del mostrador.',
			subTitle: 'Del mostrador al pasajero.',
			body: 'Salir de la terminal fija transformó el modelo de servicio: permitió abordar filas de manera proactiva, priorizar las tareas recurrentes y adaptar cada gesto al ritmo físico del aeropuerto.',
			video: 'projects/dcs-flow/dcs-checkin-mobile.mp4',
			poster: 'projects/dcs-flow/dcs-checkin-mobile-poster.webp',
			videoAriaLabel:
				'Recreación de check-in móvil en fila: agente asistiendo a un pasajero con código QR.',
		},
		research: {
			title: 'Adaptando la validación al contexto',
			lead: 'Al no contar con acceso directo a los agentes de la aerolínea cliente, ajustamos el plan de pruebas trabajando con personal de tráfico de otra compañía que compartía un punto de partida clave: nunca había operado en móvil.',
			fsc: {
				kicker: 'Muestra evaluada',
				title: 'Agente Full Service',
				video: 'projects/dcs-flow/dcs-mobile-research-fsc.mp4',
				poster: 'projects/dcs-flow/dcs-mobile-research-fsc-poster.webp',
				ariaLabel: 'Representación del puesto habitual de un agente en aerolínea Full Service.',
			},
			lcc: {
				kicker: 'Contexto objetivo LCC',
				title: 'Agente Low Cost',
				video: 'projects/dcs-flow/dcs-mobile-research-lcc.mp4',
				poster: 'projects/dcs-flow/dcs-mobile-research-lcc-poster.webp',
				ariaLabel: 'Representación de la operación dinámica de un agente en aerolínea Low Cost.',
			},
			tradeoffTitle: 'Tradeoff metodológico',
			rows: [
				{ dimension: 'experiencia', fscValue: '5 años', lccValue: '< 1 año' },
				{ dimension: 'formación', fscValue: 'especialistas', lccValue: 'inducción rápida' },
				{ dimension: 'uso móvil', fscValue: 'sin experiencia', lccValue: 'sin experiencia', highlight: true },
			] satisfies DcsTradeoffRow[],
		},
		interviews: {
			title: 'Entrevistas en profundidad',
			paragraphs: [
				'Para avanzar con la versión móvil, validamos flujos e hipótesis junto a agentes de aerolíneas tradicionales (FSC) ante la imposibilidad de convocar en esa etapa al equipo del cliente.',
				'Aunque su contexto operativo era distinto y contaban con mayor antigüedad, la equivalencia fue sólida: ningún participante había realizado procesos de check-in desde un teléfono, exactamente igual que nuestro usuario final.',
			],
			meetImage: 'projects/dcs-flow/dcs-interviews-meet.webp',
			meetAlt:
				'Recreación de entrevista remota entre una agente participante y el equipo de investigación.',
			boardImage: 'projects/dcs-flow/dcs-interviews-figjam.webp',
			boardAlt:
				'Tablero colaborativo de síntesis con hallazgos, fricciones y oportunidades detectadas.',
		},
		prototype: {
			title: 'Más veloz, claro y pensado para el agente',
			pillars: [
				{
					icon: 'smartphone',
					title: 'Movilidad',
					description: 'Llevar la atención directamente a las filas de la terminal.',
				},
				{
					icon: 'bolt',
					title: 'Agilidad',
					description: 'Dejar en primer plano las acciones de mayor frecuencia.',
				},
				{
					icon: 'psychology',
					title: 'Familiaridad',
					description: 'Acortar la curva de aprendizaje con patrones cotidianos.',
				},
			] as const,
			featuresTitle: 'Capacidades clave',
			features: [
				{ icon: 'bolt', label: 'Check-in rápido' },
				{ icon: 'groups', label: 'Check-in grupal' },
				{ icon: 'tune', label: 'Filtros dinámicos' },
			] as const,
			mock: {
				flightCode: 'VY2563',
				badge: 'Demorado',
				stdLabel: 'STD',
				stdTime: '20:55',
				progressLabel: 'Check-in',
				initialChecked: 3,
				totalPassengers: 182,
				searchPlaceholder: 'Buscar pasajero...',
				passengers: [
					{ name: 'Gómez, Lucía', seat: '14A · Sin equipaje', status: 'pending' as const },
					{ name: 'Pereyra, Tomás', seat: '08C · 1 valija', status: 'pending' as const },
					{ name: 'Ríos, Valentina', seat: '21F · Prioridad', status: 'ready' as const },
				],
			},
		},
	},
	boardingChapter: {
		intro: {
			bgImage: 'projects/dcs-flow/dcs-boarding-hall.webp',
			title: 'Evolucionando el embarque',
			lead: 'Volcamos los aprendizajes de Quick Check-in en una nueva propuesta de Boarding para ponerla a prueba con agentes en actividad y profundizar en sus rutinas.',
			subTitle: 'Escáneres y atajos de teclado',
			body: 'El módulo de embarque requería compatibilidad nativa con lectores de códigos y operación completa por teclado sin depender del mouse, garantizando agilidad e intuición en la puerta.',
			video: 'projects/dcs-flow/dcs-boarding.mp4',
			poster: 'projects/dcs-flow/dcs-boarding-poster.webp',
			videoAriaLabel:
				'Recreación operativa en puerta B24: agente escaneando pase de abordar con código QR.',
			accessTitle: 'Acercarnos a quienes operan',
			accessLead:
				'Desde UX trabajamos en equipo para articular las áreas internas y coordinar con la aerolínea el acceso directo a agentes de embarque.',
			steps: [
				{
					image: 'projects/dcs-flow/dcs-boarding-align.webp',
					text: 'Alineamos criterios entre Producto, Tecnología, Operaciones y Customer Care.',
				},
				{
					image: 'projects/dcs-flow/dcs-boarding-client.webp',
					text: 'Definimos junto a la aerolínea el alcance, los tiempos y la logística de las pruebas.',
				},
				{
					image: 'projects/dcs-flow/dcs-boarding-users.webp',
					text: 'Validamos la usabilidad del prototipo en sesiones remotas con agentes de puerta.',
				},
			],
		},
		territory: {
			title: 'Realidades diversas en todo el país',
			lead: 'Relevamos distintos aeropuertos argentinos para comprender cómo varían los tiempos de escala, el equipamiento disponible y la presión operativa en cada plaza.',
			mapImage: 'projects/dcs-flow/territorio/argentina-relieve-t.webp',
			mapAlt:
				'Mapa en relieve de Argentina señalando las cuatro estaciones relevadas: CNQ, MDZ, AEP y BRC.',
			airports: [
				{
					code: 'AEP',
					city: 'Aeroparque',
					image: 'projects/dcs-flow/territorio/agente-aep-aeroparque.webp',
					alt: 'Perfil operativo representativo frente a la puerta A7 en Aeroparque.',
					highlights: ['Turnos rotativos y multitarea', 'Escalas cercanas a 35 min por aeronave'],
					pinTop: '47%',
					pinLeft: '61%',
				},
				{
					code: 'CNQ',
					city: 'Corrientes',
					image: 'projects/dcs-flow/territorio/agente-cnq-corrientes.webp',
					alt: 'Perfil operativo representativo frente a la puerta C3 en Corrientes.',
					highlights: ['Dotación reducida por turno', 'Uso frecuente de dispositivo móvil propio'],
					pinTop: '24.5%',
					pinLeft: '58%',
				},
				{
					code: 'MDZ',
					city: 'Mendoza',
					image: 'projects/dcs-flow/territorio/agente-mdz-mendoza.webp',
					alt: 'Perfil operativo representativo en plataforma aeroportuaria de Mendoza.',
					highlights: ['Condiciones climáticas cambiantes', 'Coordinación continua con rampa'],
					pinTop: '37%',
					pinLeft: '24%',
				},
				{
					code: 'BRC',
					city: 'Bariloche',
					image: 'projects/dcs-flow/territorio/agente-brc-bariloche.webp',
					alt: 'Perfil operativo representativo en rampa de Bariloche con cordillera nevada.',
					highlights: ['Fuerte estacionalidad invernal', 'Operación con recursos acotados'],
					pinTop: '61%',
					pinLeft: '22%',
				},
			] satisfies DcsAirportContext[],
		},
		usability: {
			title: 'Pruebas de usabilidad',
			lead: 'Evaluamos la herramienta de Boarding junto al equipo observando a agentes de tráfico resolver tareas reales de embarque, acompañando y moderando sesiones para detectar fricciones concretas y oportunidades de mejora.',
			image: 'projects/dcs-flow/dcs-boarding-usability-meet.webp',
			alt: 'Recreación de sesión remota de usabilidad evaluando el flujo de embarque en pantalla.',
		},
		quickBoarding: {
			title: 'Quick Boarding',
			lead: 'Los hallazgos del discovery decantaron en mejoras específicas diseñadas en conjunto: jerarquía de información más limpia, estado del vuelo siempre visible, vocabulario operativo fiel y filtros claros para grupos.',
			impactTitle: 'Mejoras nacidas de la investigación',
			improvements: [
				{ icon: 'bolt', label: 'Embarque rápido' },
				{ icon: 'groups', label: 'Embarque grupal' },
				{ icon: 'tune', label: 'Filtros claros' },
				{ icon: 'swap', label: 'Pax en conexión' },
			] as const,
			laptopImage: 'projects/dcs-flow/dcs-quick-boarding-laptop.webp',
			laptopAlt:
				'Reconstrucción de wireframe de Quick Boarding en laptop mostrando listado, filtros y acción de embarque.',
		},
	},
	platformChapter: {
		toward: {
			title: 'Hacia una nueva plataforma',
			lead: 'La proyección internacional de KIU y la renovación de su identidad trajeron exigencias superiores en seguridad, certificación técnica y capacidad de escala.',
			leftImage: 'projects/dcs-flow/dcs-toward-ui-left.webp',
			rightImage: 'projects/dcs-flow/dcs-toward-ui-right.webp',
			video: 'projects/dcs-flow/dcs-toward-platform.mp4',
			poster: 'projects/dcs-flow/dcs-toward-platform-poster.webp',
			videoAriaLabel:
				'Presentación visual de la nueva plataforma de KIU con interfaz de producto superpuesta.',
			closing:
				'En ese escenario, el DCS se consolidó como una oportunidad estratégica: transformar nuestras herramientas en un producto apto para nuevos mercados, aerolíneas y modelos operativos.',
		},
		infra: {
			title: 'Evolución de la infraestructura',
			before: {
				title: 'Antes',
				subtitle: 'Acoplado únicamente al ecosistema KIU',
				image: 'projects/dcs-flow/dcs-infra-before.webp',
				alt: 'Diagrama previo con KIU PSS conectado de forma cerrada a Quick Check-in y Quick Boarding.',
			},
			after: {
				title: 'Después',
				subtitle: 'Producto independiente e interoperable',
				image: 'projects/dcs-flow/dcs-infra-after.webp',
				alt: 'Diagrama de DCS Flow como producto independiente conectado a Sabre PSS, KIU PSS, Amadeus PSS, Cargo, Weight & Balance, Timatic, AODB y Baggage.',
			},
		},
		convergence: {
			status: 'En desarrollo e implementación',
			title: 'Convergencia en un producto unificado',
			lead: 'Reunimos Quick Check-in y Quick Boarding bajo una misma arquitectura en DCS Flow, preparada para adaptarse a las distintas operaciones del sector aerocomercial.',
			cards: [
				{
					label: 'Quick Check-in',
					image: 'projects/dcs-flow/dcs-unify-win-checkin.webp',
					alt: 'Vistas del módulo Quick Check-in con confirmaciones de despacho.',
					icon: 'flight' as const,
				},
				{
					label: 'Quick Boarding',
					image: 'projects/dcs-flow/dcs-unify-win-boarding.webp',
					alt: 'Vistas del módulo Quick Boarding con estados de embarque.',
					icon: 'groups' as const,
				},
			],
			product: {
				label: 'DCS Flow',
				image: 'projects/dcs-flow/dcs-unify-win-flow.webp',
				alt: 'Interfaz unificada de DCS Flow con navegación lateral modular.',
			},
		},
		bases: {
			title: 'Cimientos del nuevo diseño',
			lead: 'Apoyados en la evidencia de campo, redefinimos en equipo la arquitectura de información para concentrar la experiencia en el 80/20 de las tareas cotidianas.',
			before: {
				badge: 'Antes',
				title: 'Vuelos y pasajeros en un mismo plano',
				image: 'projects/dcs-flow/dcs-bases-coupled.webp',
				alt: 'Interfaz anterior acoplada donde conviven en un mismo panel el listado de vuelos y el de pasajeros.',
				pains: [
					{ icon: 'bolt', text: 'Exceso de densidad informativa.' },
					{ icon: 'groups', text: 'Pérdida de foco al alternar entre vuelo y pasajero.' },
					{ icon: 'visibility_off', text: 'Jerarquías visuales poco nítidas.' },
				] as const,
			},
			after: {
				badge: 'Después',
				title: 'Navegación local y vistas con foco operativo',
				steps: [
					{
						number: '1',
						label: 'Seleccionar vuelo',
						image: 'projects/dcs-flow/dcs-bases-flights.webp',
						alt: 'Vista dedicada a la selección ágil de vuelo desde la navegación local.',
					},
					{
						number: '2',
						label: 'Gestionar pasajeros',
						image: 'projects/dcs-flow/dcs-bases-passengers.webp',
						alt: 'Vista enfocada en la gestión operativa de pasajeros del vuelo activo.',
					},
				],
				gains: [
					{ icon: 'search', text: 'Búsqueda enriquecida' },
					{ icon: 'bolt', text: 'Accesos rápidos' },
					{ icon: 'chart', text: 'Señales informativas' },
				] as const,
			},
		},
		synthesis: {
			status: 'En desarrollo e implementación',
			titlePrefix: 'Nuevo producto',
			productName: 'DCS Flow',
			lead: 'DCS Flow sintetiza la evolución de Quick Check-in y Quick Boarding en una sola plataforma escalable, pensada para acompañar distintas realidades aeroportuarias e integrarse de forma abierta con el resto del ecosistema.',
			image: 'projects/dcs-flow/dcs-flow-boarding.webp',
			alt: 'Pantalla de embarque de DCS Flow mostrando el vuelo FO5241 AEP–SLA con estados de pasajeros, asientos y acción de embarcar.',
		},
	},
};
