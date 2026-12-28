export const EMAIL = 'hola@soyantoniosilva.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/antoniosilva096';
export const LOCATION = 'Salamanca';

export const CURRENT_EMPLOYER = 'Wenea';

export const HERO = {
	title: 'Ingeniero de software sénior,',
	specialty: 'especializado en backend',
	lead: 'Me gustan los problemas difíciles. Disfruto resolviéndolos y contando después cómo lo he hecho.',
};

export const PRACTICES = [
	{
		icon: 'domain',
		title: 'Reglas de negocio',
		text: 'En una tienda con precios dinámicos, al añadir un producto al carrito reservaba las unidades y mantenía el precio durante un tiempo.',
	},
	{
		icon: 'workflow',
		title: 'Arquitectura',
		text: 'En el planificador de hoteles empecé con un cálculo síncrono. Cuando dejó de escalar, lo trasladé a tareas en segundo plano.',
	},
	{
		icon: 'delivery',
		title: 'Entrega en producción',
		text: 'En Sosein pasé de desplegar contenedores en una máquina virtual a automatizar la entrega en Azure App Service.',
	},
	{
		icon: 'performance',
		title: 'Rendimiento',
		text: 'Antes de optimizar, reproduzco el problema y mido el coste. Después repito la misma prueba para comparar los resultados.',
	},
	{
		icon: 'communication',
		title: 'Comunicación técnica',
		text: 'Como profesor de programación, ayudé a estudiantes y desarrolladores júnior a descomponer problemas complejos en pasos concretos.',
	},
	{
		icon: 'ai',
		title: 'Ingeniería asistida por IA',
		text: 'Diseño la solución, delego parte de la implementación y las pruebas en agentes y hago una comprobación manual final.',
	},
] as const;

export const OPEN_SOURCE = {
	project: 'django-import-export · versión 5.0',
	title: 'Exportar las filas seleccionadas sin recorrer toda la tabla',
	paragraphs: [
		'django-import-export es una librería muy usada del ecosistema Django. Al exportar unas pocas filas seleccionadas desde el admin, validaba la selección contra todas las claves de la tabla: un coste O(N) para una operación sobre unas pocas filas.',
		'Abrí la issue y después la PR, que acota la validación a lo seleccionado. Se mergeó para la versión 5.0 tras cinco rondas de revisión con el maintainer.',
	],
	facts: [
		'Medidas antes y después del cambio',
		'Cambios incompatibles documentados',
		'24 combinaciones de versiones probadas',
		'Mergeada el 21 de noviembre de 2026',
	],
	links: [
		{
			label: 'Issue #2189',
			href: 'https://github.com/django-import-export/django-import-export/issues/2189',
		},
		{
			label: 'PR #2190',
			href: 'https://github.com/django-import-export/django-import-export/pull/2190',
		},
	],
	closing: 'Estoy escribiendo un artículo para el blog sobre cómo fue el proceso.',
};

export const GOALS = [
	{
		title: 'Arquitectura backend',
		text: 'Este último año he diseñado modelos para reglas de negocio complejas y llevado cambios de API a producción por etapas, manteniendo la compatibilidad. Quiero asumir la responsabilidad técnica de un área de producto y guiar su evolución a lo largo del tiempo.',
	},
	{
		title: 'Liderazgo técnico',
		text: 'Reviso código con mis compañeros, coordino cambios con frontend y he mejorado cómo preparamos los despliegues. Quiero liderar iniciativas en las que participen varios equipos, desde acordar el diseño hasta acompañar la entrega.',
	},
];

export const RECENT_EXPERIENCE = [
	{
		company: CURRENT_EMPLOYER,
		roles: [
			{
				period: 'Nov. 2025 – hoy',
				role: 'Senior Software Engineer',
				note: 'Backend de la red de carga de vehículos eléctricos de Wenea.',
			},
		],
	},
	{
		company: 'Sosein S.A.',
		otherWork: 'También desarrollé el sistema de propuestas y contratos de Sosein, la trazabilidad de la leche con sensores y un gemelo digital para Vega e Hijos y un sistema de visión artificial para CENIT.',
		roles: [
			{
				period: 'Abr. – Nov. 2025',
				role: 'Software Cloud Engineer',
				mode: 'Remoto',
				highlights: [
					'Cuando el cálculo de turnos para hoteles dejó de escalar, lo pasé a segundo plano con Celery y añadí una previsión de demanda con scikit-learn.',
					'Migré el despliegue de una máquina virtual a Azure App Service y configuré la integración y entrega continuas.',
				],
			},
			{
				period: 'Oct. 2024 – Mar. 2025',
				role: 'Junior Software Engineer',
				mode: 'Híbrido',
				highlights: [
					'Desarrollé de principio a fin el MVP del planificador de plantilla para hoteles de IMP Consultores. Partí de un proceso en Excel y lo llevé a Django.',
					'Modelé los tiempos por tarea y las restricciones de los turnos para calcular la plantilla necesaria y asignar el trabajo.',
				],
				decision: 'Dos hoteles con la misma ocupación pueden necesitar plantillas distintas. Limpiar una habitación tras la salida del huésped lleva un tiempo distinto al de una estancia que continúa. Por eso distinguí entradas, salidas y estancias en el cálculo de la carga de trabajo.',
			},
		],
	},
];

export const EARLIER_EXPERIENCE = [
	{
		period: 'Abr. – Jun. 2024',
		role: 'Business Central Developer',
		place: 'ITCON Iberia S.L., Sevilla · Prácticas',
		note: 'Prácticas en una consultora de Business Central, con extensiones en AL, adaptaciones a la normativa española y migraciones a la nube. Fue mi primera empresa por dentro, y pedí ir también a las reuniones funcionales y comerciales para entender cómo se vende y se entrega un proyecto.',
	},
	{
		period: '2020 – 2024',
		role: 'Profesor de programación',
		place: 'Por mi cuenta, Academia SGC (cofundador) y Mentoor Academy',
		note: 'Empecé con clases particulares, cofundé una academia online y acabé en Mentoor Academy enseñando Python, bases de datos, Java y diseño de backend a alumnos de más de 20 universidades y a juniors atascados en su trabajo. Explicar lo mismo cientos de veces me dio una base técnica sólida y la costumbre de hacer sencillo lo complejo.',
	},
	{
		period: 'Oct. 2021 – Sept. 2023',
		role: 'Desarrollador freelance · MVP para una startup',
		place: 'Vitaelectric, Sevilla',
		note: 'Diseñé y construí yo solo el MVP de un e-commerce con precios ajustados en tiempo real; llegó a vender y la startup cerró su ronda. Aprendí a elegir un stack y defenderlo, a entregar con plazos y presupuesto, y que el valor está en resolver el problema, no en construirlo todo desde cero.',
	},
];

export const EDUCATION = [
	{
		period: 'Jun. 2025',
		role: 'Grado en Ingeniería Informática – Tecnologías de la Información',
		place: 'Universidad de Sevilla',
		thesis: {
			url: 'https://github.com/antoniosilva096/tfg_recommender_system',
			period: 'Jun. 2025',
			role: 'TFG: plataforma de algoritmos de recomendación para e-commerce',
		},
	},
	{
		period: 'Sept. 2023 – Jun. 2024',
		role: 'Ingeniería Informática – Programa SICUE',
		place: 'Universidad Pontificia de Salamanca (UPSA)',
	},
	{
		period: 'Jun. 2025',
		role: 'Inglés B2 · Aptis',
		place: 'British Council',
	},
];

export const TECHNOLOGIES = [
	{
		group: 'Mi día a día',
		items: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'Celery', 'Redis', 'Docker', 'pytest', 'Git'],
	},
	{
		group: 'También he trabajado con',
		items: ['FastAPI', 'SQLAlchemy', 'Azure', 'pandas', 'Postman'],
	},
];

export const TECHNOLOGIES_INTRO = 'Las herramientas cambian. Estas son las que uso hoy.';

export const CONTACT_TEXT =
	'Si te apetece hablar de ingeniería, escríbeme.';
