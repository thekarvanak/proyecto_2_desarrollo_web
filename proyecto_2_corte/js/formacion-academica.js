/* ===== FORMACIÓN ACADÉMICA — Lógica y Validación ===== */

let contadorEstudios = 0;
let contadorIdiomas = 0;

document.addEventListener("DOMContentLoaded", function () {
  cargarMeses();
  cargarDatosGuardados();
  if (contadorEstudios === 0) agregarEstudio();
  if (contadorIdiomas === 0) agregarIdioma();
});

function cargarMeses() {
  const sel = document.getElementById("fechaGradoMes");
  MESES.forEach((m, i) => {
    const opt = document.createElement("option");
    opt.value = (i + 1).toString();
    opt.textContent = m;
    sel.appendChild(opt);
  });
}

/* ===== ESTUDIOS SUPERIORES (DINÁMICOS) ===== */
function agregarEstudio(datos) {
  contadorEstudios++;
  const id = contadorEstudios;
  const container = document.getElementById("contenedorEstudios");

  const div = document.createElement("div");
  div.className = "registro-dinamico";
  div.id = "estudio-" + id;

  let opcionesModalidad = '<option value="">Seleccione...</option>';
  MODALIDADES_ACADEMICAS.forEach(m => {
    const sel = datos && datos.modalidad === m.valor ? " selected" : "";
    opcionesModalidad += '<option value="' + m.valor + '"' + sel + '>' + m.texto + '</option>';
  });

  div.innerHTML =
    '<div class="registro-header">' +
      '<h4>Estudio Superior #' + id + '</h4>' +
      '<button type="button" class="btn-eliminar" onclick="eliminarEstudio(' + id + ')">✕ Eliminar</button>' +
    '</div>' +
    '<div class="form-row-3">' +
      '<div class="form-group">' +
        '<label>Modalidad Académica *</label>' +
        '<select id="modalidad-' + id + '">' + opcionesModalidad + '</select>' +
      '</div>' +
      '<div class="form-group">' +
        '<label>N° Semestres Aprobados *</label>' +
        '<input type="number" id="semestres-' + id + '" min="1" max="20" value="' + (datos ? datos.semestres : '') + '">' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Graduado *</label>' +
        '<select id="graduado-' + id + '">' +
          '<option value="">Seleccione...</option>' +
          '<option value="Si"' + (datos && datos.graduado === "Si" ? " selected" : "") + '>Sí</option>' +
          '<option value="No"' + (datos && datos.graduado === "No" ? " selected" : "") + '>No</option>' +
        '</select>' +
      '</div>' +
    '</div>' +
    '<div class="form-row-3">' +
      '<div class="form-group">' +
        '<label>Nombre estudios / Título *</label>' +
        '<input type="text" id="titulo-' + id + '" value="' + (datos ? datos.titulo : '') + '">' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Terminación (Mes/Año)</label>' +
        '<div class="form-row">' +
          '<input type="number" id="mesTerm-' + id + '" placeholder="Mes" min="1" max="12" value="' + (datos ? datos.mesTerm : '') + '">' +
          '<input type="number" id="anioTerm-' + id + '" placeholder="Año" min="1950" max="2026" value="' + (datos ? datos.anioTerm : '') + '">' +
        '</div>' +
      '</div>' +
      '<div class="form-group">' +
        '<label>N° Tarjeta Profesional</label>' +
        '<input type="text" id="tarjeta-' + id + '" value="' + (datos ? datos.tarjetaProf : '') + '">' +
      '</div>' +
    '</div>';

  container.appendChild(div);
}

function eliminarEstudio(id) {
  const el = document.getElementById("estudio-" + id);
  if (el) el.remove();
}

function obtenerEstudios() {
  const estudios = [];
  document.querySelectorAll("#contenedorEstudios .registro-dinamico").forEach(div => {
    const id = div.id.replace("estudio-", "");
    estudios.push({
      modalidad: document.getElementById("modalidad-" + id).value,
      semestres: document.getElementById("semestres-" + id).value,
      graduado: document.getElementById("graduado-" + id).value,
      titulo: document.getElementById("titulo-" + id).value.trim(),
      mesTerm: document.getElementById("mesTerm-" + id).value,
      anioTerm: document.getElementById("anioTerm-" + id).value,
      tarjetaProf: document.getElementById("tarjeta-" + id).value.trim()
    });
  });
  return estudios;
}

/* ===== IDIOMAS (DINÁMICOS) ===== */
function agregarIdioma(datos) {
  contadorIdiomas++;
  const id = contadorIdiomas;
  const container = document.getElementById("contenedorIdiomas");

  const div = document.createElement("div");
  div.className = "registro-dinamico";
  div.id = "idioma-" + id;

  function opcionesNivel(campo) {
    let html = '<option value="">Seleccione...</option>';
    NIVELES_IDIOMA.forEach(n => {
      const sel = datos && datos[campo] === n.valor ? " selected" : "";
      html += '<option value="' + n.valor + '"' + sel + '>' + n.texto + '</option>';
    });
    return html;
  }

  div.innerHTML =
    '<div class="registro-header">' +
      '<h4>Idioma #' + id + '</h4>' +
      '<button type="button" class="btn-eliminar" onclick="eliminarIdioma(' + id + ')">✕ Eliminar</button>' +
    '</div>' +
    '<div class="form-row-4">' +
      '<div class="form-group">' +
        '<label>Idioma *</label>' +
        '<input type="text" id="nombreIdioma-' + id + '" value="' + (datos ? datos.idioma : '') + '">' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Lo habla *</label>' +
        '<select id="habla-' + id + '">' + opcionesNivel("habla") + '</select>' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Lo lee *</label>' +
        '<select id="lee-' + id + '">' + opcionesNivel("lee") + '</select>' +
      '</div>' +
      '<div class="form-group">' +
        '<label>Lo escribe *</label>' +
        '<select id="escribe-' + id + '">' + opcionesNivel("escribe") + '</select>' +
      '</div>' +
    '</div>';

  container.appendChild(div);
}

function eliminarIdioma(id) {
  const el = document.getElementById("idioma-" + id);
  if (el) el.remove();
}

function obtenerIdiomas() {
  const idiomas = [];
  document.querySelectorAll("#contenedorIdiomas .registro-dinamico").forEach(div => {
    const id = div.id.replace("idioma-", "");
    idiomas.push({
      idioma: document.getElementById("nombreIdioma-" + id).value.trim(),
      habla: document.getElementById("habla-" + id).value,
      lee: document.getElementById("lee-" + id).value,
      escribe: document.getElementById("escribe-" + id).value
    });
  });
  return idiomas;
}

/* ===== OBTENER TODO ===== */
function obtenerDatosFormulario() {
  return {
    gradoAprobado: (document.querySelector('input[name="gradoAprobado"]:checked') || {}).value || "",
    nivel: (document.querySelector('input[name="nivel"]:checked') || {}).value || "",
    tituloBasica: document.getElementById("tituloBasica").value.trim(),
    fechaGradoMes: document.getElementById("fechaGradoMes").value,
    fechaGradoAnio: document.getElementById("fechaGradoAnio").value,
    estudiosSuperiores: obtenerEstudios(),
    idiomas: obtenerIdiomas()
  };
}

/* ===== VALIDACIÓN ===== */
function validarFormulario() {
  Validaciones.limpiarTodosErrores();
  const d = obtenerDatosFormulario();
  let valido = true;

  // Grado aprobado (radio)
  if (!d.gradoAprobado) {
    Validaciones.mostrarErrorGrupo("#gradosGrid", "Seleccione el último grado aprobado");
    valido = false;
  }

  // Nivel (radio)
  if (!d.nivel) {
    Validaciones.mostrarErrorGrupo('.form-group-inline:has(input[name="nivel"])', "Seleccione el nivel");
    valido = false;
  }

  // Título obtenido
  if (Validaciones.esVacio(d.tituloBasica)) {
    Validaciones.mostrarError("tituloBasica", "El título obtenido es obligatorio");
    valido = false;
  } else if (Validaciones.excedeLongitud(d.tituloBasica)) {
    Validaciones.mostrarError("tituloBasica", "Máximo " + Validaciones.MAX_LONGITUD_TEXTO + " caracteres");
    valido = false;
  }

  // Validar fecha de grado (mes/año)
  if (Validaciones.esVacio(d.fechaGradoMes)) {
    Validaciones.mostrarError("fechaGradoMes", "Mes requerido");
    valido = false;
  }
  if (Validaciones.esVacio(d.fechaGradoAnio)) {
    Validaciones.mostrarError("fechaGradoAnio", "Año requerido");
    valido = false;
  }
  if (!Validaciones.esVacio(d.fechaGradoMes) && !Validaciones.esVacio(d.fechaGradoAnio)) {
    if (!Validaciones.esMesAnioValido(d.fechaGradoMes, d.fechaGradoAnio)) {
      Validaciones.mostrarError("fechaGradoMes", "Fecha no válida");
      Validaciones.mostrarError("fechaGradoAnio", "Fecha no válida");
      valido = false;
    }
  }

  // Validar estudios superiores
  document.querySelectorAll("#contenedorEstudios .registro-dinamico").forEach(function(div) {
    var id = div.id.replace("estudio-", "");
    var modalidad = document.getElementById("modalidad-" + id).value;
    var titulo = document.getElementById("titulo-" + id).value.trim();
    var semestres = document.getElementById("semestres-" + id).value;
    var graduado = document.getElementById("graduado-" + id).value;
    var mesTerm = document.getElementById("mesTerm-" + id).value;
    var anioTerm = document.getElementById("anioTerm-" + id).value;

    if (Validaciones.esVacio(modalidad)) {
      Validaciones.mostrarError("modalidad-" + id, "Seleccione la modalidad");
      valido = false;
    }
    if (Validaciones.esVacio(titulo)) {
      Validaciones.mostrarError("titulo-" + id, "Ingrese el nombre o título");
      valido = false;
    } else if (Validaciones.excedeLongitud(titulo)) {
      Validaciones.mostrarError("titulo-" + id, "Máximo " + Validaciones.MAX_LONGITUD_TEXTO + " caracteres");
      valido = false;
    }
    var tarjeta = document.getElementById("tarjeta-" + id).value.trim();
    if (Validaciones.excedeLongitud(tarjeta)) {
      Validaciones.mostrarError("tarjeta-" + id, "Máximo " + Validaciones.MAX_LONGITUD_TEXTO + " caracteres");
      valido = false;
    }
    if (Validaciones.esVacio(semestres)) {
      Validaciones.mostrarError("semestres-" + id, "Ingrese semestres aprobados");
      valido = false;
    }
    if (Validaciones.esVacio(graduado)) {
      Validaciones.mostrarError("graduado-" + id, "Indique si se graduó");
      valido = false;
    }
    // Validar fecha de terminación si se ingresó parcialmente
    if (!Validaciones.esVacio(mesTerm) || !Validaciones.esVacio(anioTerm)) {
      if (Validaciones.esVacio(mesTerm)) {
        Validaciones.mostrarError("mesTerm-" + id, "Mes requerido");
        valido = false;
      }
      if (Validaciones.esVacio(anioTerm)) {
        Validaciones.mostrarError("anioTerm-" + id, "Año requerido");
        valido = false;
      }
      if (!Validaciones.esVacio(mesTerm) && !Validaciones.esVacio(anioTerm)) {
        if (!Validaciones.esMesAnioValido(mesTerm, anioTerm)) {
          Validaciones.mostrarError("mesTerm-" + id, "Fecha no válida");
          Validaciones.mostrarError("anioTerm-" + id, "Fecha no válida");
          valido = false;
        }
      }
    }
  });

  // Validar idiomas con datos
  document.querySelectorAll("#contenedorIdiomas .registro-dinamico").forEach(function(div) {
    var id = div.id.replace("idioma-", "");
    var idioma = document.getElementById("nombreIdioma-" + id).value.trim();
    var habla = document.getElementById("habla-" + id).value;
    var lee = document.getElementById("lee-" + id).value;
    var escribe = document.getElementById("escribe-" + id).value;

    if (Validaciones.esVacio(idioma)) {
      Validaciones.mostrarError("nombreIdioma-" + id, "Ingrese el nombre del idioma");
      valido = false;
    } else if (Validaciones.excedeLongitud(idioma)) {
      Validaciones.mostrarError("nombreIdioma-" + id, "Máximo " + Validaciones.MAX_LONGITUD_TEXTO + " caracteres");
      valido = false;
    }
    if (Validaciones.esVacio(habla)) {
      Validaciones.mostrarError("habla-" + id, "Seleccione nivel");
      valido = false;
    }
    if (Validaciones.esVacio(lee)) {
      Validaciones.mostrarError("lee-" + id, "Seleccione nivel");
      valido = false;
    }
    if (Validaciones.esVacio(escribe)) {
      Validaciones.mostrarError("escribe-" + id, "Seleccione nivel");
      valido = false;
    }
  });

  return valido;
}

/* ===== VISUALIZAR ===== */
function visualizar() {
  const d = obtenerDatosFormulario();
  const container = document.getElementById("previewContainer");
  const content = document.getElementById("previewContent");

  let html = '<div class="preview-item"><span class="preview-label">Último grado aprobado:</span><span class="preview-valor">' + d.gradoAprobado + '° — ' + d.nivel + '</span></div>';
  html += '<div class="preview-item"><span class="preview-label">Título básica:</span><span class="preview-valor">' + d.tituloBasica + '</span></div>';
  html += '<div class="preview-item"><span class="preview-label">Fecha de grado:</span><span class="preview-valor">' + d.fechaGradoMes + '/' + d.fechaGradoAnio + '</span></div>';

  if (d.estudiosSuperiores.length > 0) {
    html += '<hr class="separador"><h4 style="color:#2c5f8a;margin:10px 0;">Educación Superior</h4>';
    d.estudiosSuperiores.forEach((e, i) => {
      if (e.modalidad || e.titulo) {
        html += '<div style="margin-bottom:8px;padding:8px;background:#f0f6ff;border-radius:4px;">';
        html += '<strong>' + (i + 1) + '. ' + e.titulo + '</strong> (' + e.modalidad + ') — ' + e.semestres + ' sem. — Graduado: ' + e.graduado;
        if (e.mesTerm && e.anioTerm) html += ' — Terminación: ' + e.mesTerm + '/' + e.anioTerm;
        if (e.tarjetaProf) html += ' — T.P.: ' + e.tarjetaProf;
        html += '</div>';
      }
    });
  }

  if (d.idiomas.length > 0) {
    html += '<hr class="separador"><h4 style="color:#2c5f8a;margin:10px 0;">Idiomas</h4>';
    d.idiomas.forEach((id, i) => {
      if (id.idioma) {
        html += '<div style="margin-bottom:6px;">';
        html += '<strong>' + id.idioma + ':</strong> Habla: ' + id.habla + ' | Lee: ' + id.lee + ' | Escribe: ' + id.escribe;
        html += '</div>';
      }
    });
  }

  content.innerHTML = html;
  container.classList.add("visible");
}

/* ===== SIGUIENTE ===== */
function siguiente() {
  if (!validarFormulario()) {
    Validaciones.mostrarMensajeGeneral("Corrija los errores antes de continuar", "error");
    return;
  }
  Storage.guardarSeccion("formacionAcademica", obtenerDatosFormulario());
  window.location.href = "experiencia-laboral.html";
}

/* ===== CARGAR DATOS GUARDADOS ===== */
function cargarDatosGuardados() {
  const d = Storage.obtenerSeccion("formacionAcademica");
  if (!d) return;

  if (d.gradoAprobado) {
    const radio = document.querySelector('input[name="gradoAprobado"][value="' + d.gradoAprobado + '"]');
    if (radio) radio.checked = true;
  }
  if (d.nivel) {
    const radio = document.querySelector('input[name="nivel"][value="' + d.nivel + '"]');
    if (radio) radio.checked = true;
  }
  document.getElementById("tituloBasica").value = d.tituloBasica || "";
  document.getElementById("fechaGradoMes").value = d.fechaGradoMes || "";
  document.getElementById("fechaGradoAnio").value = d.fechaGradoAnio || "";

  if (d.estudiosSuperiores && d.estudiosSuperiores.length > 0) {
    d.estudiosSuperiores.forEach(e => agregarEstudio(e));
  }

  if (d.idiomas && d.idiomas.length > 0) {
    d.idiomas.forEach(id => agregarIdioma(id));
  }
}
