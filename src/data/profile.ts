export const EMAIL = 'hola@soyantoniosilva.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/antoniosilva096';
export const LOCATION = 'Salamanca';

export const CURRENT_ROLE = 'Senior Software Engineer en Wenea';

export const HERO = {
	hello: 'Soy Antonio Silva',
	title: 'Ingeniero de software senior, especializado en backend',
	lead: [
		'Me gustan los problemas difíciles. Disfruto resolviéndolos y contando después cómo lo he hecho.',
		'Diseño modelos de dominio y contratos de API, explico los trade-offs de cada decisión técnica y me hago cargo del cambio hasta que funciona en producción.',
	],
};

export const PRACTICES_INTRO = 'Lo que aporto a un equipo de backend.';

export const PRACTICES = [
	{
		title: 'Arquitectura y modelado de dominio',
		text: 'Transformo reglas de negocio complejas en modelos de dominio mantenibles. Diseño sistemas con políticas configurables, jerarquías de reglas y resolución de conflictos, evitando que la complejidad se propague por la arquitectura.',
	},
	{
		title: 'Diseño de APIs e integraciones',
		text: 'Diseño contratos de API que evolucionan sin romper a sus consumidores. Documento decisiones arquitectónicas, evalúo alternativas y coordino cambios técnicos entre equipos y sistemas externos.',
	},
	{
		title: 'Evolución de sistemas en producción',
		text: 'Evoluciono sistemas existentes sin interrumpir su funcionamiento. Descompongo cambios complejos en entregas incrementales, utilizando feature flags y estrategias de retrocompatibilidad para minimizar el riesgo.',
	},
	{
		title: 'Rendimiento, fiabilidad y concurrencia',
		text: 'Identifico cuellos de botella y rediseño procesos para mejorar su rendimiento. Trabajo con procesamiento asíncrono, concurrencia y consistencia transaccional para preservar la integridad de los datos en producción.',
	},
	{
		title: 'Ingeniería asistida por IA',
		text: 'Integro agentes de IA en el ciclo de desarrollo mediante especificaciones técnicas, automatización y mecanismos de verificación, manteniendo el control sobre la arquitectura y la calidad del código.',
	},
	{
		title: 'Comunicación y liderazgo técnico',
		text: 'Defiendo decisiones técnicas con argumentos, comparto conocimiento y realizo revisiones de código orientadas a mejorar tanto el sistema como el equipo. Mi experiencia como docente me permite hacer comprensible lo complejo.',
	},
];


// TODO: add the measured before/after figure of the export (it is in the PR) to `facts`.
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
		text: 'Quiero responder de las decisiones técnicas y de arquitectura de servicios backend: modelado de dominio, datos, fiabilidad y contratos entre equipos.',
	},
	{
		title: 'Liderazgo técnico',
		text: 'Quiero ayudar a crecer a otros ingenieros con revisiones de código, sesiones de diseño y pair programming, y sacar adelante trabajo que cruza varios equipos.',
	},
];

// `note` is the one-line takeaway of each stage; an empty note is not rendered.
export const EXPERIENCE = [
	{
		period: 'Nov. 2025 – hoy',
		stage: 'Backend',
		role: 'Senior Software Engineer',
		place: 'Wenea',
		note: 'Backend de la red de carga de vehículos eléctricos de Wenea. Diseñé y construí el motor que calcula cada mes el coste de las cargas de las empresas en la aplicación B2B y la autorización de cargas según sus condiciones, y trabajo en pagos, la app y la fiabilidad de la plataforma. He montado un entorno de desarrollo con agentes de IA: yo diseño, los agentes implementan y verifican, y yo reviso antes de producción.',
	},
	{
		period: 'Abr. – Nov. 2025',
		stage: 'Cloud',
		role: 'Software Cloud Engineer',
		place: 'Sosein S.A. · Remoto',
		note: 'Pasé a responder también de la arquitectura y de la nube. Rehíce el planificador a asíncrono cuando dejó de escalar, le añadí previsión de demanda con machine learning y llevé los despliegues en Azure, de una máquina virtual a App Service, con su CI/CD. Además construí la trazabilidad de la leche de Vega e Hijos, con sensores y gemelo digital, y visión artificial para las granjas de CENIT.',
	},
	{
		period: 'Oct. 2024 – Mar. 2025',
		stage: 'Producto',
		role: 'Junior Software Engineer',
		place: 'Sosein S.A. · Híbrido',
		note: 'Entré para llevar de la idea al MVP el planificador de plantilla para hoteles de IMP Consultores: modelé en papel las reglas y la optimización matemática y construí yo solo el sistema. En paralelo hice el sistema interno de propuestas y contratos de Sosein.',
	},
	{
		period: 'Abr. – Jun. 2024',
		stage: 'ERP',
		role: 'Business Central Developer',
		place: 'ITCON Iberia S.L., Sevilla · Prácticas',
		note: 'Prácticas en una consultora de Business Central, con extensiones en AL, adaptaciones a la normativa española y migraciones a la nube. Fue mi primera empresa por dentro, y pedí ir también a las reuniones funcionales y comerciales para entender cómo se vende y se entrega un proyecto.',
	},
	{
		period: '2020 – 2024',
		stage: 'Docencia',
		role: 'Profesor de programación',
		place: 'Por mi cuenta, Academia SGC (cofundador) y Mentoor Academy',
		note: 'Empecé con clases particulares, cofundé una academia online y acabé en Mentoor Academy enseñando Python, bases de datos, Java y diseño de backend a alumnos de más de 20 universidades y a juniors atascados en su trabajo. Explicar lo mismo cientos de veces me dio una base técnica sólida y la costumbre de hacer sencillo lo complejo.',
	},
	{
		period: 'Oct. 2021 – Sept. 2023',
		stage: 'Emprender',
		role: 'Desarrollador freelance · MVP para una startup',
		place: 'Vitaelectric, Sevilla',
		note: 'Diseñé y construí yo solo el MVP de un e-commerce con precios ajustados en tiempo real; llegó a vender y la startup cerró su ronda. Aprendí a elegir un stack y defenderlo, a entregar con plazos y presupuesto, y que el valor está en resolver el problema, no en construirlo todo desde cero.',
	},
];

export const EDUCATION = [
	{
		period: 'Sept. 2016 – Jun. 2025',
		role: 'Grado en Ingeniería Informática – Tecnologías de la Información',
		place: 'Universidad de Sevilla',
	},
	{
		period: 'Jun. 2025',
		role: 'TFG: plataforma de algoritmos de recomendación para e-commerce',
		place: 'Universidad de Sevilla',
	},
	{
		period: 'Jun. 2025',
		role: 'Inglés B2 · Aptis',
		place: 'British Council',
	},
	{
		period: 'Sept. 2023 – Jun. 2024',
		role: 'Ingeniería Informática – Programa SICUE',
		place: 'Universidad Pontificia de Salamanca (UPSA)',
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
	'Si tu equipo trabaja en problemas de backend difíciles y te apetece hablar de ingeniería, escríbeme.';
