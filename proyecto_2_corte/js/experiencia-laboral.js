/* ===== EXPERIENCIA LABORAL — Lógica y Validación ===== */

let contadorExp = 0;

document.addEventListener("DOMContentLoaded", function () {
  cargarDatosGuardados();
  if (contadorExp === 0) agregarExperiencia(null, true);
});

function agregarExperiencia(datos, esActual) {
  contadorExp++;
  const id = contadorExp;
  const container = document.getElementById("contenedorExperiencias");
  const actual = datos ? datos.esActual : (esActual || false);

  const div = document.createElement("div");
  div.className = "registro-dinamico";
  div.id = "exp-" + id;

  let opcionesPais = '<option value="">Seleccione...</option>';
  PAISES.forEach(p => {
    const sel = datos && datos.pais === p ? " selected" : "";
    opcionesPais += '<option value="' + p + '"' + sel + '>' + p + '</option>';
  });

  let opcionesDepto = '<option value="">Seleccione...</option>';
  Object.keys(DEPARTAMENTOS_MUNICIPIOS).sort().forEach(d => {
    const sel = datos && datos.depto === d ? " selected" : "";
    opcionesDepto += '<option value="' + d + '"' + sel + '>' + d + '</option>';
  });

  let opcionesMun = '<option value="">Seleccione...</option>';
  if (datos && datos.depto && DEPARTAMENTOS_MUNICIPIOS[datos.depto]) {
    DEPARTAMENTOS_MUNICIPIOS[datos.depto].forEach(m => {
      const sel = datos.municipio === m ? " selected" : "";
      opcionesMun += '<option value="' + m + '"' + sel + '>' + m + '</option>';
    });
  }

  div.innerHTML =
    '<div class="registro-header">' +
      '<h4>' + (actual ? 'Empleo Actual o Contrato Vigente' : 'Empleo o Contrato Anterior') + ' #' + id + '</h4>' +
      '<button type="button" class="btn-eliminar" onclick="eliminarExperiencia(' + id + ')">✕ Eliminar</button>' +
    '</div>' +
    '<div class="form-group">' +
      '<label><input type="checkbox" id="esActual-' + id + '"' + (actual ? " checked" : "") + ' onchange="toggleActual(' + id + ')"> Es empleo actual / contrato vigente</label>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group">' +
        '<label>Empresa o Entidad *</label>' +
        '<input type="text" id="empresa-' + id + '" value="' + (datos ? datos.empresa : '') + '">' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Tipo *</label>' +
        '<select id="tipoEnt-' + id + '">' +
          '<option value="">Seleccione...</option>' +
          '<option value="Pública"' + (datos && datos.tipo === "Pública" ? " selected" : "") + '>Pública</option>' +
          '<option value="Privada"' + (datos && datos.tipo === "Privada" ? " selected" : "") + '>Privada</option>' +
        '</select>' +
      '</div>' +
    '</div>' +
    '<div class="form-row-3">' +
      '<div class="form-group">' +
        '<label>País</label>' +
        '<select id="paisExp-' + id + '">' + opcionesPais + '</select>' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Departamento</label>' +
        '<select id="deptoExp-' + id + '" onchange="cargarMunicipiosExp(' + id + ')">' + opcionesDepto + '</select>' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Municipio</label>' +
        '<select id="munExp-' + id + '">' + opcionesMun + '</select>' +
      '</div>' +
    '</div>' +
    '<div class="form-row-3">' +
      '<div class="form-group">' +
        '<label>Correo electrónico entidad</label>' +
        '<input type="text" id="emailEnt-' + id + '" value="' + (datos ? datos.emailEntidad : '') + '">' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Teléfonos</label>' +
        '<input type="text" id="telExp-' + id + '" value="' + (datos ? datos.telefonos : '') + '">' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Cargo o Contrato *</label>' +
        '<input type="text" id="cargo-' + id + '" value="' + (datos ? datos.cargo : '') + '">' +
      '</div>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group">' +
        '<label>Dependencia</label>' +
        '<input type="text" id="dependencia-' + id + '" value="' + (datos ? datos.dependencia : '') + '">' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Dirección</label>' +
        '<input type="text" id="dirExp-' + id + '" value="' + (datos ? datos.direccion : '') + '">' +
      '</div>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group">' +
        '<label>Fecha de Ingreso *</label>' +
        '<div class="form-row-3">' +
          '<input type="number" id="ingDia-' + id + '" placeholder="Día" min="1" max="31" value="' + (datos ? datos.fechaIngDia : '') + '">' +
          '<input type="number" id="ingMes-' + id + '" placeholder="Mes" min="1" max="12" value="' + (datos ? datos.fechaIngMes : '') + '">' +
          '<input type="number" id="ingAnio-' + id + '" placeholder="Año" min="1950" max="2026" value="' + (datos ? datos.fechaIngAnio : '') + '">' +
        '</div>' +
      '</div>' +
      '<div class="form-group" id="retiroGroup-' + id + '"' + (actual ? ' style="opacity:0.5"' : '') + '>' +
        '<label>Fecha de Retiro' + (actual ? '' : ' *') + '</label>' +
        '<div class="form-row-3">' +
          '<input type="number" id="retDia-' + id + '" placeholder="Día" min="1" max="31" value="' + (datos ? datos.fechaRetDia : '') + '"' + (actual ? ' disabled' : '') + '>' +
          '<input type="number" id="retMes-' + id + '" placeholder="Mes" min="1" max="12" value="' + (datos ? datos.fechaRetMes : '') + '"' + (actual ? ' disabled' : '') + '>' +
          '<input type="number" id="retAnio-' + id + '" placeholder="Año" min="1950" max="2026" value="' + (datos ? datos.fechaRetAnio : '') + '"' + (actual ? ' disabled' : '') + '>' +
        '</div>' +
      '</div>' +
    '</div>';

  container.appendChild(div);
}

function eliminarExperiencia(id) {
  const el = document.getElementById("exp-" + id);
  if (el) el.remove();
}

function toggleActual(id) {
  const esActual = document.getElementById("esActual-" + id).checked;
  const group = document.getElementById("retiroGroup-" + id);
  group.style.opacity = esActual ? "0.5" : "1";
  ["retDia-", "retMes-", "retAnio-"].forEach(prefix => {
    document.getElementById(prefix + id).disabled = esActual;
    if (esActual) document.getElementById(prefix + id).value = "";
  });
}

function cargarMunicipiosExp(id) {
  const depto = document.getElementById("deptoExp-" + id).value;
  const munSel = document.getElementById("munExp-" + id);
  munSel.innerHTML = '<option value="">Seleccione...</option>';
  if (depto && DEPARTAMENTOS_MUNICIPIOS[depto]) {
    DEPARTAMENTOS_MUNICIPIOS[depto].forEach(m => {
      const opt = document.createElement("option");
      opt.value = m; opt.textContent = m;
      munSel.appendChild(opt);
    });
  }
}

function obtenerExperiencias() {
  const experiencias = [];
  document.querySelectorAll("#contenedorExperiencias .registro-dinamico").forEach(div => {
    const id = div.id.replace("exp-", "");
    experiencias.push({
      empresa: document.getElementById("empresa-" + id).value.trim(),
      tipo: document.getElementById("tipoEnt-" + id).value,
      pais: document.getElementById("paisExp-" + id).value,
      depto: document.getElementById("deptoExp-" + id).value,
      municipio: document.getElementById("munExp-" + id).value,
      emailEntidad: document.getElementById("emailEnt-" + id).value.trim(),
      telefonos: document.getElementById("telExp-" + id).value.trim(),
      cargo: document.getElementById("cargo-" + id).value.trim(),
      dependencia: document.getElementById("dependencia-" + id).value.trim(),
      direccion: document.getElementById("dirExp-" + id).value.trim(),
      fechaIngDia: document.getElementById("ingDia-" + id).value,
      fechaIngMes: document.getElementById("ingMes-" + id).value,
      fechaIngAnio: document.getElementById("ingAnio-" + id).value,
      fechaRetDia: document.getElementById("retDia-" + id).value,
      fechaRetMes: document.getElementById("retMes-" + id).value,
      fechaRetAnio: document.getElementById("retAnio-" + id).value,
      esActual: document.getElementById("esActual-" + id).checked
    });
  });
  return experiencias;
}

function validarFormulario() {
  Validaciones.limpiarTodosErrores();
  let valido = true;

  const divs = document.querySelectorAll("#contenedorExperiencias .registro-dinamico");
  if (divs.length === 0) {
    Validaciones.mostrarMensajeGeneral("Debe agregar al menos una experiencia laboral", "error");
    return false;
  }

  divs.forEach(function(div) {
    var id = div.id.replace("exp-", "");
    var empresa = document.getElementById("empresa-" + id).value.trim();
    var tipo = document.getElementById("tipoEnt-" + id).value;
    var cargo = document.getElementById("cargo-" + id).value.trim();
    var emailEntidad = document.getElementById("emailEnt-" + id).value.trim();
    var esActual = document.getElementById("esActual-" + id).checked;
    var ingDia = document.getElementById("ingDia-" + id).value;
    var ingMes = document.getElementById("ingMes-" + id).value;
    var ingAnio = document.getElementById("ingAnio-" + id).value;
    var retDia = document.getElementById("retDia-" + id).value;
    var retMes = document.getElementById("retMes-" + id).value;
    var retAnio = document.getElementById("retAnio-" + id).value;

    if (Validaciones.esVacio(empresa)) {
      Validaciones.mostrarError("empresa-" + id, "La empresa es obligatoria");
      valido = false;
    } else if (Validaciones.excedeLongitud(empresa)) {
      Validaciones.mostrarError("empresa-" + id, "Máximo " + Validaciones.MAX_LONGITUD_TEXTO + " caracteres");
      valido = false;
    }
    if (Validaciones.esVacio(tipo)) {
      Validaciones.mostrarError("tipoEnt-" + id, "Seleccione tipo (Pública/Privada)");
      valido = false;
    }
    if (Validaciones.esVacio(cargo)) {
      Validaciones.mostrarError("cargo-" + id, "El cargo es obligatorio");
      valido = false;
    } else if (Validaciones.excedeLongitud(cargo)) {
      Validaciones.mostrarError("cargo-" + id, "Máximo " + Validaciones.MAX_LONGITUD_TEXTO + " caracteres");
      valido = false;
    }
    // Validar longitud de campos de texto opcionales
    var dependencia = document.getElementById("dependencia-" + id).value.trim();
    var dirExp = document.getElementById("dirExp-" + id).value.trim();
    var telExp = document.getElementById("telExp-" + id).value.trim();
    if (Validaciones.excedeLongitud(dependencia)) {
      Validaciones.mostrarError("dependencia-" + id, "Máximo " + Validaciones.MAX_LONGITUD_TEXTO + " caracteres");
      valido = false;
    }
    if (Validaciones.excedeLongitud(dirExp)) {
      Validaciones.mostrarError("dirExp-" + id, "Máximo " + Validaciones.MAX_LONGITUD_TEXTO + " caracteres");
      valido = false;
    }
    if (Validaciones.excedeLongitud(telExp)) {
      Validaciones.mostrarError("telExp-" + id, "Máximo " + Validaciones.MAX_LONGITUD_TEXTO + " caracteres");
      valido = false;
    }
    // Fecha de ingreso obligatoria
    if (Validaciones.esVacio(ingDia) || Validaciones.esVacio(ingMes) || Validaciones.esVacio(ingAnio)) {
      if (Validaciones.esVacio(ingDia)) Validaciones.mostrarError("ingDia-" + id, "Día requerido");
      if (Validaciones.esVacio(ingMes)) Validaciones.mostrarError("ingMes-" + id, "Mes requerido");
      if (Validaciones.esVacio(ingAnio)) Validaciones.mostrarError("ingAnio-" + id, "Año requerido");
      valido = false;
    } else if (!Validaciones.esFechaValida(ingDia, ingMes, ingAnio)) {
      Validaciones.mostrarError("ingDia-" + id, "Fecha de ingreso no válida");
      Validaciones.mostrarError("ingMes-" + id, "Fecha no válida");
      Validaciones.mostrarError("ingAnio-" + id, "Fecha no válida");
      valido = false;
    }
    // Fecha de retiro
    if (!esActual) {
      if (Validaciones.esVacio(retDia) || Validaciones.esVacio(retMes) || Validaciones.esVacio(retAnio)) {
        if (Validaciones.esVacio(retDia)) Validaciones.mostrarError("retDia-" + id, "Día requerido");
        if (Validaciones.esVacio(retMes)) Validaciones.mostrarError("retMes-" + id, "Mes requerido");
        if (Validaciones.esVacio(retAnio)) Validaciones.mostrarError("retAnio-" + id, "Año requerido");
        valido = false;
      } else if (!Validaciones.esFechaValida(retDia, retMes, retAnio)) {
        Validaciones.mostrarError("retDia-" + id, "Fecha de retiro no válida");
        Validaciones.mostrarError("retMes-" + id, "Fecha no válida");
        Validaciones.mostrarError("retAnio-" + id, "Fecha no válida");
        valido = false;
      } else if (!Validaciones.esVacio(ingDia) && !Validaciones.esVacio(ingMes) && !Validaciones.esVacio(ingAnio)) {
        if (!Validaciones.fechaAnteriorA(ingDia, ingMes, ingAnio, retDia, retMes, retAnio)) {
          Validaciones.mostrarError("retDia-" + id, "Debe ser posterior al ingreso");
          Validaciones.mostrarError("retMes-" + id, "Fecha inválida");
          Validaciones.mostrarError("retAnio-" + id, "Fecha inválida");
          valido = false;
        }
      }
    }
    // Email válido
    if (!Validaciones.esVacio(emailEntidad) && !Validaciones.esEmailValido(emailEntidad)) {
      Validaciones.mostrarError("emailEnt-" + id, "El email no es válido");
      valido = false;
    }
  });

  return valido;
}

function visualizar() {
  const experiencias = obtenerExperiencias();
  const container = document.getElementById("previewContainer");
  const content = document.getElementById("previewContent");

  let html = "";
  experiencias.forEach((e, i) => {
    html += '<div style="margin-bottom:12px;padding:12px;background:#f0f6ff;border-radius:6px;">';
    html += '<strong>' + (e.esActual ? '(ACTUAL) ' : '') + e.empresa + '</strong> — ' + e.tipo + '<br>';
    html += 'Cargo: ' + e.cargo + '<br>';
    html += 'Ubicación: ' + e.municipio + ', ' + e.depto + ', ' + e.pais + '<br>';
    html += 'Ingreso: ' + e.fechaIngDia + '/' + e.fechaIngMes + '/' + e.fechaIngAnio;
    if (!e.esActual) html += ' — Retiro: ' + e.fechaRetDia + '/' + e.fechaRetMes + '/' + e.fechaRetAnio;
    html += '</div>';
  });

  content.innerHTML = html || '<p>No hay experiencias registradas.</p>';
  container.classList.add("visible");
}

function siguiente() {
  if (!validarFormulario()) {
    Validaciones.mostrarMensajeGeneral("Corrija los errores antes de continuar", "error");
    return;
  }
  Storage.guardarSeccion("experienciaLaboral", obtenerExperiencias());
  window.location.href = "tiempo-experiencia.html";
}

function cargarDatosGuardados() {
  const d = Storage.obtenerSeccion("experienciaLaboral");
  if (!d || d.length === 0) return;
  d.forEach(exp => agregarExperiencia(exp));
}
