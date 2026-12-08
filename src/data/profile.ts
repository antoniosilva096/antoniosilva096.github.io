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
		title: 'Modelado de dominio',
		text: 'Convierto reglas de negocio complejas en modelos de dominio claros, que el resto del sistema puede usar sin conocer cada detalle.',
	},
	{
		title: 'Contratos de API entre equipos',
		text: 'Diseño APIs pensando en los equipos que las consumen. Antes de implementar, dejo por escrito las decisiones y sus trade-offs.',
	},
	{
		title: 'Entregas pequeñas y rollout seguro',
		text: 'Parto los cambios grandes en entregas pequeñas que se pueden revisar con calma y desplegar sin cortar el servicio.',
	},
	{
		title: 'Fiabilidad y concurrencia',
		text: 'Diseño pensando en lo que pasa en producción: concurrencia, tiempos de respuesta y fallos. Mido antes de optimizar.',
	},
	{
		title: 'Revisar, explicar y mejorar el proceso',
		text: 'Reviso código, explico el porqué de cada decisión y mejoro las herramientas y el proceso del equipo. Antes de todo esto fui profesor de programación.',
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
		note: 'Backend de la plataforma de una red de carga de vehículos eléctricos: modelo de dominio, contratos de API para otros equipos y cambios en producción sin cortar el servicio.',
	},
	{
		period: 'Oct. 2024 – Nov. 2025',
		stage: 'Cloud',
		role: 'Software Cloud Engineer',
		place: 'Sosein S.A. · Remoto',
		note: 'Cloud en Azure, CI/CD y automatización. Aquí aprendí lo que cuesta desplegar y operar el software una vez escrito.',
	},
	{
		period: 'Abr. – Jun. 2024',
		stage: 'ERP',
		role: 'Business Central Developer',
		place: 'ITCON Iberia, Sevilla · Prácticas',
		note: 'Prácticas de desarrollo sobre Business Central, el ERP de Microsoft.',
	},
	{
		period: 'Oct. 2022 – Abr. 2024',
		stage: 'Docencia',
		role: 'Profesor de programación',
		place: 'Mentoor Academy',
		note: 'Año y medio enseñando a programar. Explicar algo a quien empieza obliga a entenderlo de verdad.',
	},
	{
		period: 'Oct. 2021 – Sept. 2023',
		stage: 'Web y sistemas',
		role: 'Desarrollador web & sysadmin (freelance)',
		place: 'Suministros Vita, Sevilla',
		note: 'Hacía la web y mantenía los sistemas. Fue la primera vez que respondía yo solo de algo en producción.',
	},
];

export const EDUCATION = [
	{
		period: 'Sept. 2016 – Jun. 2025',
		role: 'Grado en Ingeniería Informática – Tecnologías de la Información',
		place: 'Universidad de Sevilla',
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
