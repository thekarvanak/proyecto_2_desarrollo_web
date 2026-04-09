/* ===== TIEMPO DE EXPERIENCIA — Lógica y Validación ===== */

let contadorTiempo = 0;

document.addEventListener("DOMContentLoaded", function () {
  cargarDatosGuardados();
  if (contadorTiempo === 0) agregarTiempo();
});

function agregarTiempo(datos) {
  contadorTiempo++;
  const id = contadorTiempo;
  const container = document.getElementById("contenedorTiempos");

  const div = document.createElement("div");
  div.className = "registro-dinamico";
  div.id = "tiempo-" + id;

  let opcionesOcupacion = '<option value="">Seleccione...</option>';
  TIPOS_OCUPACION.forEach(t => {
    const sel = datos && datos.ocupacion === t ? " selected" : "";
    opcionesOcupacion += '<option value="' + t + '"' + sel + '>' + t + '</option>';
  });

  div.innerHTML =
    '<div class="registro-header">' +
      '<h4>Ocupación #' + id + '</h4>' +
      '<button type="button" class="btn-eliminar" onclick="eliminarTiempo(' + id + ')">✕ Eliminar</button>' +
    '</div>' +
    '<div class="form-row-3">' +
      '<div class="form-group">' +
        '<label>Tipo de Ocupación *</label>' +
        '<select id="ocupacion-' + id + '" onchange="calcularTotal()">' + opcionesOcupacion + '</select>' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Años *</label>' +
        '<input type="number" id="anios-' + id + '" min="0" max="50" value="' + (datos ? datos.anios : '') + '" oninput="calcularTotal()">' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Meses *</label>' +
        '<input type="number" id="meses-' + id + '" min="0" max="11" value="' + (datos ? datos.meses : '') + '" oninput="calcularTotal()">' +
      '</div>' +
    '</div>';

  container.appendChild(div);
  calcularTotal();
}

function eliminarTiempo(id) {
  const el = document.getElementById("tiempo-" + id);
  if (el) el.remove();
  calcularTotal();
}

function obtenerTiempos() {
  const tiempos = [];
  document.querySelectorAll("#contenedorTiempos .registro-dinamico").forEach(div => {
    const id = div.id.replace("tiempo-", "");
    tiempos.push({
      ocupacion: document.getElementById("ocupacion-" + id).value,
      anios: document.getElementById("anios-" + id).value,
      meses: document.getElementById("meses-" + id).value
    });
  });
  return tiempos;
}

function calcularTotal() {
  const tiempos = obtenerTiempos();
  let totalMeses = 0;

  tiempos.forEach(t => {
    const a = parseInt(t.anios) || 0;
    const m = parseInt(t.meses) || 0;
    totalMeses += (a * 12) + m;
  });

  const anios = Math.floor(totalMeses / 12);
  const meses = totalMeses % 12;

  document.getElementById("totalAnios").textContent = anios;
  document.getElementById("totalMeses").textContent = meses;
}

function validarFormulario() {
  Validaciones.limpiarTodosErrores();
  let valido = true;

  const divs = document.querySelectorAll("#contenedorTiempos .registro-dinamico");
  if (divs.length === 0) {
    Validaciones.mostrarMensajeGeneral("Debe agregar al menos un registro de tiempo de experiencia", "error");
    return false;
  }

  divs.forEach(function(div) {
    var id = div.id.replace("tiempo-", "");
    var ocupacion = document.getElementById("ocupacion-" + id).value;
    var anios = document.getElementById("anios-" + id).value;
    var meses = document.getElementById("meses-" + id).value;

    if (Validaciones.esVacio(ocupacion)) {
      Validaciones.mostrarError("ocupacion-" + id, "Seleccione el tipo de ocupación");
      valido = false;
    }
    if (Validaciones.esVacio(anios) && Validaciones.esVacio(meses)) {
      Validaciones.mostrarError("anios-" + id, "Ingrese años y/o meses");
      Validaciones.mostrarError("meses-" + id, "Ingrese años y/o meses");
      valido = false;
    }
    if (!Validaciones.esVacio(meses)) {
      var m = parseInt(meses);
      if (m < 0 || m > 11) {
        Validaciones.mostrarError("meses-" + id, "Los meses deben estar entre 0 y 11");
        valido = false;
      }
    }
  });

  return valido;
}

function visualizar() {
  const tiempos = obtenerTiempos();
  const container = document.getElementById("previewContainer");
  const content = document.getElementById("previewContent");

  let html = "";
  tiempos.forEach((t, i) => {
    html += '<div class="preview-item"><span class="preview-label">' + t.ocupacion + ':</span><span class="preview-valor">' + (t.anios || 0) + ' años, ' + (t.meses || 0) + ' meses</span></div>';
  });

  const totalMesesCalc = tiempos.reduce((sum, t) => sum + ((parseInt(t.anios) || 0) * 12) + (parseInt(t.meses) || 0), 0);
  html += '<hr class="separador">';
  html += '<div class="preview-item"><span class="preview-label" style="font-weight:700;">TOTAL:</span><span class="preview-valor" style="font-weight:700;">' + Math.floor(totalMesesCalc / 12) + ' años, ' + (totalMesesCalc % 12) + ' meses</span></div>';

  content.innerHTML = html;
  container.classList.add("visible");
}

function siguiente() {
  if (!validarFormulario()) {
    Validaciones.mostrarMensajeGeneral("Corrija los errores antes de continuar", "error");
    return;
  }
  Storage.guardarSeccion("tiempoExperiencia", obtenerTiempos());
  window.location.href = "certificacion.html";
}

function cargarDatosGuardados() {
  const d = Storage.obtenerSeccion("tiempoExperiencia");
  if (!d || d.length === 0) return;
  d.forEach(t => agregarTiempo(t));
}
