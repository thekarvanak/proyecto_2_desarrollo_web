/* ===== DATOS PERSONALES — Lógica y Validación ===== */

document.addEventListener("DOMContentLoaded", function () {
  cargarSelects();
  cargarDatosGuardados();
  configurarEventos();
});

function cargarSelects() {
  // Tipo Documento
  const tipoDoc = document.getElementById("tipoDocumento");
  TIPOS_DOCUMENTO.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t; opt.textContent = t;
    tipoDoc.appendChild(opt);
  });

  // Distritos Militares
  const dm = document.getElementById("distritoMilitar");
  DISTRITOS_MILITARES.forEach(d => {
    const opt = document.createElement("option");
    opt.value = d; opt.textContent = d;
    dm.appendChild(opt);
  });

  // Meses
  const mesSel = document.getElementById("fechaNacMes");
  MESES.forEach((m, i) => {
    const opt = document.createElement("option");
    opt.value = (i + 1).toString(); opt.textContent = m;
    mesSel.appendChild(opt);
  });

  // Países nacimiento
  cargarPaises("lugarNacPais");
  cargarPaises("corrPais");
  cargarPaises("paisNacionalidad");

  // Departamentos nacimiento
  cargarDepartamentos("lugarNacDepto");
  cargarDepartamentos("corrDepto");
}

function cargarPaises(selectId) {
  const sel = document.getElementById(selectId);
  PAISES.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p; opt.textContent = p;
    sel.appendChild(opt);
  });
}

function cargarDepartamentos(selectId) {
  const sel = document.getElementById(selectId);
  Object.keys(DEPARTAMENTOS_MUNICIPIOS).sort().forEach(d => {
    const opt = document.createElement("option");
    opt.value = d; opt.textContent = d;
    sel.appendChild(opt);
  });
}

function cargarMunicipios(deptoSelectId, munSelectId) {
  const depto = document.getElementById(deptoSelectId).value;
  const munSel = document.getElementById(munSelectId);
  munSel.innerHTML = '<option value="">Seleccione...</option>';
  if (depto && DEPARTAMENTOS_MUNICIPIOS[depto]) {
    DEPARTAMENTOS_MUNICIPIOS[depto].forEach(m => {
      const opt = document.createElement("option");
      opt.value = m; opt.textContent = m;
      munSel.appendChild(opt);
    });
  }
}

function configurarEventos() {
  document.getElementById("lugarNacDepto").addEventListener("change", function () {
    cargarMunicipios("lugarNacDepto", "lugarNacMunicipio");
  });

  document.getElementById("corrDepto").addEventListener("change", function () {
    cargarMunicipios("corrDepto", "corrMunicipio");
  });

  // Mostrar/ocultar país si extranjero
  document.querySelectorAll('input[name="nacionalidad"]').forEach(r => {
    r.addEventListener("change", function () {
      document.getElementById("paisNacGroup").style.display =
        this.value === "Extranjero" ? "block" : "none";
    });
  });
}

function obtenerDatosFormulario() {
  return {
    primerApellido: document.getElementById("primerApellido").value.trim(),
    segundoApellido: document.getElementById("segundoApellido").value.trim(),
    nombres: document.getElementById("nombres").value.trim(),
    tipoDocumento: document.getElementById("tipoDocumento").value,
    numeroDocumento: document.getElementById("numeroDocumento").value.trim(),
    sexo: (document.querySelector('input[name="sexo"]:checked') || {}).value || "",
    nacionalidad: (document.querySelector('input[name="nacionalidad"]:checked') || {}).value || "",
    pais: document.getElementById("paisNacionalidad").value,
    libretaMilitarClase: (document.querySelector('input[name="libretaClase"]:checked') || {}).value || "",
    libretaMilitarNumero: document.getElementById("libretaNumero").value.trim(),
    distritoMilitar: document.getElementById("distritoMilitar").value,
    fechaNacDia: document.getElementById("fechaNacDia").value.trim(),
    fechaNacMes: document.getElementById("fechaNacMes").value,
    fechaNacAnio: document.getElementById("fechaNacAnio").value.trim(),
    lugarNacPais: document.getElementById("lugarNacPais").value,
    lugarNacDepto: document.getElementById("lugarNacDepto").value,
    lugarNacMunicipio: document.getElementById("lugarNacMunicipio").value,
    direccion: document.getElementById("direccion").value.trim(),
    corrPais: document.getElementById("corrPais").value,
    corrDepto: document.getElementById("corrDepto").value,
    corrMunicipio: document.getElementById("corrMunicipio").value,
    telefono: document.getElementById("telefono").value.trim(),
    email: document.getElementById("email").value.trim()
  };
}

function validarFormulario() {
  Validaciones.limpiarTodosErrores();
  const d = obtenerDatosFormulario();
  let valido = true;

  const obligatorios = [
    ["primerApellido", "El primer apellido es obligatorio"],
    ["nombres", "Los nombres son obligatorios"],
    ["tipoDocumento", "Seleccione el tipo de documento"],
    ["numeroDocumento", "El número de documento es obligatorio"],
    ["fechaNacDia", "Ingrese el día de nacimiento"],
    ["fechaNacMes", "Seleccione el mes de nacimiento"],
    ["fechaNacAnio", "Ingrese el año de nacimiento"],
    ["lugarNacPais", "Seleccione el país de nacimiento"],
    ["lugarNacDepto", "Seleccione el departamento de nacimiento"],
    ["lugarNacMunicipio", "Seleccione el municipio de nacimiento"],
    ["direccion", "La dirección es obligatoria"],
    ["corrPais", "Seleccione el país de correspondencia"],
    ["corrDepto", "Seleccione el departamento de correspondencia"],
    ["corrMunicipio", "Seleccione el municipio de correspondencia"],
    ["telefono", "El teléfono es obligatorio"],
    ["email", "El email es obligatorio"]
  ];

  obligatorios.forEach(([campo, msg]) => {
    if (Validaciones.esVacio(d[campo])) {
      Validaciones.mostrarError(campo, msg);
      valido = false;
    }
  });

  // Validar longitud máxima de campos de texto
  ["primerApellido", "segundoApellido", "nombres", "numeroDocumento", "libretaNumero", "direccion", "telefono", "email"].forEach(function(campo) {
    if (Validaciones.excedeLongitud(d[campo])) {
      Validaciones.mostrarError(campo, "Máximo " + Validaciones.MAX_LONGITUD_TEXTO + " caracteres");
      valido = false;
    }
  });

  // Sexo (radio)
  if (!d.sexo) {
    Validaciones.mostrarMensajeGeneral("Seleccione el sexo", "error");
    valido = false;
  }

  // Nacionalidad (radio)
  if (!d.nacionalidad) {
    Validaciones.mostrarMensajeGeneral("Seleccione la nacionalidad", "error");
    valido = false;
  }

  // Número de documento numérico
  if (!Validaciones.esVacio(d.numeroDocumento) && !Validaciones.esNumerico(d.numeroDocumento)) {
    Validaciones.mostrarError("numeroDocumento", "El número de documento debe ser numérico");
    valido = false;
  }

  // Email válido
  if (!Validaciones.esVacio(d.email) && !Validaciones.esEmailValido(d.email)) {
    Validaciones.mostrarError("email", "El formato del email no es válido");
    valido = false;
  }

  // Fecha de nacimiento válida
  if (!Validaciones.esVacio(d.fechaNacDia) && !Validaciones.esVacio(d.fechaNacMes) && !Validaciones.esVacio(d.fechaNacAnio)) {
    if (!Validaciones.esFechaValida(d.fechaNacDia, d.fechaNacMes, d.fechaNacAnio)) {
      Validaciones.mostrarError("fechaNacDia", "Fecha no válida");
      Validaciones.mostrarError("fechaNacMes", "Fecha no válida");
      Validaciones.mostrarError("fechaNacAnio", "Fecha no válida");
      valido = false;
    }
  }

  return valido;
}

function visualizar() {
  const d = obtenerDatosFormulario();
  const container = document.getElementById("previewContainer");
  const content = document.getElementById("previewContent");

  const items = [
    ["Nombre completo", d.primerApellido + " " + d.segundoApellido + " " + d.nombres],
    ["Documento", d.tipoDocumento + " " + d.numeroDocumento],
    ["Sexo", d.sexo === "F" ? "Femenino" : d.sexo === "M" ? "Masculino" : ""],
    ["Nacionalidad", d.nacionalidad + (d.pais && d.nacionalidad === "Extranjero" ? " — " + d.pais : "")],
    ["Libreta Militar", d.libretaMilitarClase ? d.libretaMilitarClase + " — N° " + d.libretaMilitarNumero + " — " + d.distritoMilitar : "No aplica"],
    ["Fecha de Nacimiento", d.fechaNacDia + "/" + d.fechaNacMes + "/" + d.fechaNacAnio],
    ["Lugar de Nacimiento", d.lugarNacMunicipio + ", " + d.lugarNacDepto + ", " + d.lugarNacPais],
    ["Dirección", d.direccion],
    ["Correspondencia", d.corrMunicipio + ", " + d.corrDepto + ", " + d.corrPais],
    ["Teléfono", d.telefono],
    ["Email", d.email]
  ];

  content.innerHTML = items.map(([label, valor]) =>
    '<div class="preview-item"><span class="preview-label">' + label + ':</span><span class="preview-valor">' + valor + '</span></div>'
  ).join("");

  container.classList.add("visible");
}

function siguiente() {
  if (!validarFormulario()) {
    Validaciones.mostrarMensajeGeneral("Corrija los errores antes de continuar", "error");
    return;
  }
  Storage.guardarSeccion("datosPersonales", obtenerDatosFormulario());
  window.location.href = "formacion-academica.html";
}

function cargarDatosGuardados() {
  const d = Storage.obtenerSeccion("datosPersonales");
  if (!d) return;

  document.getElementById("primerApellido").value = d.primerApellido || "";
  document.getElementById("segundoApellido").value = d.segundoApellido || "";
  document.getElementById("nombres").value = d.nombres || "";
  document.getElementById("tipoDocumento").value = d.tipoDocumento || "";
  document.getElementById("numeroDocumento").value = d.numeroDocumento || "";

  if (d.sexo) {
    const radio = document.querySelector('input[name="sexo"][value="' + d.sexo + '"]');
    if (radio) radio.checked = true;
  }

  if (d.nacionalidad) {
    const radio = document.querySelector('input[name="nacionalidad"][value="' + d.nacionalidad + '"]');
    if (radio) {
      radio.checked = true;
      if (d.nacionalidad === "Extranjero") {
        document.getElementById("paisNacGroup").style.display = "block";
      }
    }
  }
  document.getElementById("paisNacionalidad").value = d.pais || "";

  if (d.libretaMilitarClase) {
    const radio = document.querySelector('input[name="libretaClase"][value="' + d.libretaMilitarClase + '"]');
    if (radio) radio.checked = true;
  }
  document.getElementById("libretaNumero").value = d.libretaMilitarNumero || "";
  document.getElementById("distritoMilitar").value = d.distritoMilitar || "";

  document.getElementById("fechaNacDia").value = d.fechaNacDia || "";
  document.getElementById("fechaNacMes").value = d.fechaNacMes || "";
  document.getElementById("fechaNacAnio").value = d.fechaNacAnio || "";
  document.getElementById("lugarNacPais").value = d.lugarNacPais || "";
  document.getElementById("lugarNacDepto").value = d.lugarNacDepto || "";
  cargarMunicipios("lugarNacDepto", "lugarNacMunicipio");
  document.getElementById("lugarNacMunicipio").value = d.lugarNacMunicipio || "";

  document.getElementById("direccion").value = d.direccion || "";
  document.getElementById("corrPais").value = d.corrPais || "";
  document.getElementById("corrDepto").value = d.corrDepto || "";
  cargarMunicipios("corrDepto", "corrMunicipio");
  document.getElementById("corrMunicipio").value = d.corrMunicipio || "";
  document.getElementById("telefono").value = d.telefono || "";
  document.getElementById("email").value = d.email || "";
}
