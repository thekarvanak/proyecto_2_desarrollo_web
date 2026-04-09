/* ===== ALMACENAMIENTO EN MEMORIA ===== */

const Storage = {
  hojaActual: {
    datosPersonales: null,
    formacionAcademica: null,
    experienciaLaboral: null,
    tiempoExperiencia: null,
    certificacion: null,
    estado: "Diligenciada"
  },

  hojasDeVida: [
    {
      id: 1,
      datosPersonales: {
        primerApellido: "García", segundoApellido: "López", nombres: "Carlos Andrés",
        tipoDocumento: "C.C.", numeroDocumento: "1023456789", sexo: "M",
        nacionalidad: "Colombiano", pais: "Colombia",
        libretaMilitarClase: "Primera", libretaMilitarNumero: "123456", distritoMilitar: "DM 01 - Bogotá",
        fechaNacDia: "15", fechaNacMes: "3", fechaNacAnio: "1990",
        lugarNacPais: "Colombia", lugarNacDepto: "Cundinamarca", lugarNacMunicipio: "Bogotá D.C.",
        direccion: "Calle 100 # 15-20", corrPais: "Colombia", corrDepto: "Cundinamarca",
        corrMunicipio: "Bogotá D.C.", telefono: "3001234567", email: "carlos.garcia@email.com"
      },
      formacionAcademica: {
        gradoAprobado: "11", nivel: "Media", tituloBasica: "Bachiller Académico",
        fechaGradoMes: "12", fechaGradoAnio: "2007",
        estudiosSuperiores: [
          { modalidad: "UN", semestres: "10", graduado: "Si", titulo: "Ingeniería de Sistemas", mesTerm: "6", anioTerm: "2013", tarjetaProf: "12345" }
        ],
        idiomas: [
          { idioma: "Inglés", habla: "B", lee: "MB", escribe: "B" }
        ]
      },
      experienciaLaboral: [
        {
          empresa: "Tech Solutions SAS", tipo: "Privada", pais: "Colombia", depto: "Cundinamarca",
          municipio: "Bogotá D.C.", emailEntidad: "rrhh@techsol.com", telefonos: "6012345678",
          fechaIngDia: "1", fechaIngMes: "3", fechaIngAnio: "2015",
          fechaRetDia: "", fechaRetMes: "", fechaRetAnio: "",
          cargo: "Desarrollador Senior", dependencia: "Tecnología", direccion: "Av. El Dorado 68C-61",
          esActual: true
        },
        {
          empresa: "Datos Corp", tipo: "Privada", pais: "Colombia", depto: "Cundinamarca",
          municipio: "Bogotá D.C.", emailEntidad: "info@datoscorp.com", telefonos: "6019876543",
          fechaIngDia: "15", fechaIngMes: "1", fechaIngAnio: "2013",
          fechaRetDia: "28", fechaRetMes: "2", fechaRetAnio: "2015",
          cargo: "Desarrollador Junior", dependencia: "Sistemas", direccion: "Cra 7 # 32-16",
          esActual: false
        }
      ],
      tiempoExperiencia: [
        { ocupacion: "Empleado del Sector Privado", anios: "12", meses: "2" }
      ],
      certificacion: { inhabilidad: true, veracidad: true, fecha: "2025-11-10" },
      estado: "Diligenciada"
    },
    {
      id: 2,
      datosPersonales: {
        primerApellido: "Martínez", segundoApellido: "Rodríguez", nombres: "Ana María",
        tipoDocumento: "C.C.", numeroDocumento: "1098765432", sexo: "F",
        nacionalidad: "Colombiano", pais: "Colombia",
        libretaMilitarClase: "", libretaMilitarNumero: "", distritoMilitar: "",
        fechaNacDia: "22", fechaNacMes: "8", fechaNacAnio: "1995",
        lugarNacPais: "Colombia", lugarNacDepto: "Antioquia", lugarNacMunicipio: "Medellín",
        direccion: "Carrera 48 # 10-30", corrPais: "Colombia", corrDepto: "Antioquia",
        corrMunicipio: "Medellín", telefono: "3109876543", email: "ana.martinez@email.com"
      },
      formacionAcademica: {
        gradoAprobado: "11", nivel: "Media", tituloBasica: "Bachiller Académico",
        fechaGradoMes: "12", fechaGradoAnio: "2012",
        estudiosSuperiores: [
          { modalidad: "UN", semestres: "10", graduado: "Si", titulo: "Administración de Empresas", mesTerm: "12", anioTerm: "2017", tarjetaProf: "" },
          { modalidad: "ES", semestres: "2", graduado: "Si", titulo: "Gerencia de Proyectos", mesTerm: "6", anioTerm: "2019", tarjetaProf: "" }
        ],
        idiomas: [
          { idioma: "Inglés", habla: "MB", lee: "MB", escribe: "MB" },
          { idioma: "Francés", habla: "R", lee: "B", escribe: "R" }
        ]
      },
      experienciaLaboral: [
        {
          empresa: "Grupo Empresarial ABC", tipo: "Privada", pais: "Colombia", depto: "Antioquia",
          municipio: "Medellín", emailEntidad: "contacto@grupoacb.com", telefonos: "6041234567",
          fechaIngDia: "10", fechaIngMes: "1", fechaIngAnio: "2020",
          fechaRetDia: "", fechaRetMes: "", fechaRetAnio: "",
          cargo: "Gerente de Proyectos", dependencia: "Planeación", direccion: "Calle 50 # 40-10",
          esActual: true
        }
      ],
      tiempoExperiencia: [
        { ocupacion: "Empleado del Sector Privado", anios: "5", meses: "11" }
      ],
      certificacion: { inhabilidad: true, veracidad: true, fecha: "2025-11-12" },
      estado: "Aceptada"
    },
    {
      id: 3,
      datosPersonales: {
        primerApellido: "Pérez", segundoApellido: "Gómez", nombres: "Juan David",
        tipoDocumento: "C.C.", numeroDocumento: "1012345678", sexo: "M",
        nacionalidad: "Colombiano", pais: "Colombia",
        libretaMilitarClase: "Segunda", libretaMilitarNumero: "654321", distritoMilitar: "DM 05 - Bucaramanga",
        fechaNacDia: "5", fechaNacMes: "11", fechaNacAnio: "1988",
        lugarNacPais: "Colombia", lugarNacDepto: "Santander", lugarNacMunicipio: "Bucaramanga",
        direccion: "Calle 36 # 22-15", corrPais: "Colombia", corrDepto: "Santander",
        corrMunicipio: "Bucaramanga", telefono: "3201234567", email: "juan.perez@email.com"
      },
      formacionAcademica: {
        gradoAprobado: "11", nivel: "Media", tituloBasica: "Bachiller Técnico",
        fechaGradoMes: "12", fechaGradoAnio: "2005",
        estudiosSuperiores: [
          { modalidad: "TL", semestres: "6", graduado: "Si", titulo: "Tecnología en Contabilidad", mesTerm: "6", anioTerm: "2009", tarjetaProf: "" }
        ],
        idiomas: []
      },
      experienciaLaboral: [
        {
          empresa: "Alcaldía de Bucaramanga", tipo: "Pública", pais: "Colombia", depto: "Santander",
          municipio: "Bucaramanga", emailEntidad: "contacto@bucaramanga.gov.co", telefonos: "6076543210",
          fechaIngDia: "1", fechaIngMes: "7", fechaIngAnio: "2010",
          fechaRetDia: "30", fechaRetMes: "12", fechaRetAnio: "2020",
          cargo: "Auxiliar Contable", dependencia: "Hacienda", direccion: "Calle 35 # 10-45",
          esActual: false
        }
      ],
      tiempoExperiencia: [
        { ocupacion: "Servidor Público", anios: "10", meses: "6" }
      ],
      certificacion: { inhabilidad: true, veracidad: true, fecha: "2025-10-20" },
      estado: "Rechazada"
    }
  ],

  nextId: 4,

  guardarSeccion(seccion, datos) {
    this.hojaActual[seccion] = datos;
  },

  obtenerSeccion(seccion) {
    return this.hojaActual[seccion];
  },

  enviarHojaDeVida() {
    const hoja = {
      id: this.nextId++,
      datosPersonales: { ...this.hojaActual.datosPersonales },
      formacionAcademica: JSON.parse(JSON.stringify(this.hojaActual.formacionAcademica)),
      experienciaLaboral: JSON.parse(JSON.stringify(this.hojaActual.experienciaLaboral)),
      tiempoExperiencia: JSON.parse(JSON.stringify(this.hojaActual.tiempoExperiencia)),
      certificacion: { ...this.hojaActual.certificacion },
      estado: "Diligenciada"
    };
    this.hojasDeVida.push(hoja);
    this.limpiarHojaActual();
    return hoja.id;
  },

  limpiarHojaActual() {
    this.hojaActual = {
      datosPersonales: null,
      formacionAcademica: null,
      experienciaLaboral: null,
      tiempoExperiencia: null,
      certificacion: null,
      estado: "Diligenciada"
    };
  },

  obtenerHojasPorEstado(estado) {
    if (!estado || estado === "Todas") return this.hojasDeVida;
    return this.hojasDeVida.filter(h => h.estado === estado);
  },

  obtenerHojaPorId(id) {
    return this.hojasDeVida.find(h => h.id === id);
  },

  cambiarEstado(id, nuevoEstado) {
    const hoja = this.obtenerHojaPorId(id);
    if (hoja) {
      hoja.estado = nuevoEstado;
      return true;
    }
    return false;
  },

  obtenerUltimaHojaUsuario() {
    if (this.hojasDeVida.length === 0) return null;
    return this.hojasDeVida[this.hojasDeVida.length - 1];
  }
};
