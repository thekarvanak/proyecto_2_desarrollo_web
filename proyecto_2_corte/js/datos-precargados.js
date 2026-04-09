/* ===== DATOS PRECARGADOS ===== */

const TIPOS_DOCUMENTO = ["C.C.", "C.E.", "PAS"];

const DISTRITOS_MILITARES = [
  "DM 01 - Bogotá",
  "DM 02 - Barranquilla",
  "DM 03 - Cali",
  "DM 04 - Medellín",
  "DM 05 - Bucaramanga",
  "DM 06 - Ibagué",
  "DM 07 - Villavicencio",
  "DM 08 - Manizales",
  "DM 09 - Neiva",
  "DM 10 - Pasto",
  "DM 11 - Cúcuta",
  "DM 12 - Pereira",
  "DM 13 - Cartagena",
  "DM 14 - Santa Marta",
  "DM 15 - Tunja",
  "DM 16 - Popayán",
  "DM 17 - Montería",
  "DM 18 - Armenia",
  "DM 19 - Sincelejo",
  "DM 20 - Valledupar",
  "DM 21 - Florencia",
  "DM 22 - Quibdó",
  "DM 23 - Riohacha",
  "DM 24 - Yopal",
  "DM 25 - Mocoa",
  "DM 26 - San Andrés",
  "DM 27 - Arauca",
  "DM 28 - Leticia",
  "DM 29 - Inírida",
  "DM 30 - San José del Guaviare",
  "DM 31 - Mitú",
  "DM 32 - Puerto Carreño"
];

const DEPARTAMENTOS_MUNICIPIOS = {
  "Amazonas": ["Leticia", "Puerto Nariño", "El Encanto"],
  "Antioquia": ["Medellín", "Bello", "Envigado", "Itagüí", "Rionegro", "Apartadó", "Turbo", "Caucasia"],
  "Arauca": ["Arauca", "Saravena", "Tame", "Fortul"],
  "Atlántico": ["Barranquilla", "Soledad", "Malambo", "Sabanalarga", "Puerto Colombia"],
  "Bolívar": ["Cartagena", "Magangué", "Turbaco", "El Carmen de Bolívar"],
  "Boyacá": ["Tunja", "Duitama", "Sogamoso", "Chiquinquirá", "Paipa"],
  "Caldas": ["Manizales", "Villamaría", "La Dorada", "Chinchiná"],
  "Caquetá": ["Florencia", "San Vicente del Caguán", "Puerto Rico"],
  "Casanare": ["Yopal", "Aguazul", "Villanueva", "Tauramena"],
  "Cauca": ["Popayán", "Santander de Quilichao", "Puerto Tejada", "Patía"],
  "Cesar": ["Valledupar", "Aguachica", "Codazzi", "Bosconia"],
  "Chocó": ["Quibdó", "Istmina", "Tadó", "Condoto"],
  "Córdoba": ["Montería", "Cereté", "Lorica", "Sahagún", "Tierralta"],
  "Cundinamarca": ["Bogotá D.C.", "Soacha", "Zipaquirá", "Facatativá", "Girardot", "Chía", "Fusagasugá"],
  "Guainía": ["Inírida"],
  "Guaviare": ["San José del Guaviare", "El Retorno"],
  "Huila": ["Neiva", "Pitalito", "Garzón", "La Plata"],
  "La Guajira": ["Riohacha", "Maicao", "Uribia", "Fonseca"],
  "Magdalena": ["Santa Marta", "Ciénaga", "Fundación", "Plato"],
  "Meta": ["Villavicencio", "Acacías", "Granada", "Puerto López"],
  "Nariño": ["Pasto", "Tumaco", "Ipiales", "Túquerres"],
  "Norte de Santander": ["Cúcuta", "Ocaña", "Pamplona", "Villa del Rosario"],
  "Putumayo": ["Mocoa", "Puerto Asís", "Orito", "Valle del Guamuez"],
  "Quindío": ["Armenia", "Calarcá", "Montenegro", "La Tebaida"],
  "Risaralda": ["Pereira", "Dosquebradas", "Santa Rosa de Cabal", "La Virginia"],
  "San Andrés y Providencia": ["San Andrés", "Providencia"],
  "Santander": ["Bucaramanga", "Floridablanca", "Girón", "Piedecuesta", "Barrancabermeja"],
  "Sucre": ["Sincelejo", "Corozal", "San Marcos", "Tolú"],
  "Tolima": ["Ibagué", "Espinal", "Melgar", "Honda", "Mariquita"],
  "Valle del Cauca": ["Cali", "Palmira", "Buenaventura", "Tuluá", "Buga", "Cartago", "Jamundí"],
  "Vaupés": ["Mitú"],
  "Vichada": ["Puerto Carreño", "Cumaribo"]
};

const PAISES = [
  "Colombia", "Venezuela", "Ecuador", "Perú", "Brasil", "Argentina",
  "Chile", "México", "Estados Unidos", "España", "Panamá", "Costa Rica",
  "Cuba", "República Dominicana", "Bolivia", "Paraguay", "Uruguay", "Otro"
];

const MODALIDADES_ACADEMICAS = [
  { valor: "TC", texto: "TC - Técnica" },
  { valor: "TL", texto: "TL - Tecnológica" },
  { valor: "TE", texto: "TE - Tecnológica Especializada" },
  { valor: "UN", texto: "UN - Universitaria" },
  { valor: "ES", texto: "ES - Especialización" },
  { valor: "MG", texto: "MG - Maestría o Magister" },
  { valor: "DOC", texto: "DOC - Doctorado o PHD" }
];

const NIVELES_IDIOMA = [
  { valor: "R", texto: "Regular" },
  { valor: "B", texto: "Bien" },
  { valor: "MB", texto: "Muy Bien" }
];

const ESTADOS_HV = ["Diligenciada", "Aceptada", "Rechazada"];

const TIPOS_OCUPACION = [
  "Servidor Público",
  "Empleado del Sector Privado",
  "Trabajador Independiente"
];

const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];
