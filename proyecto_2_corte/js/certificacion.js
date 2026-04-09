/* ===== CERTIFICACIÓN — Lógica y Validación ===== */

document.addEventListener("DOMContentLoaded", function () {
  cargarResumen();
  cargarNombreFirma();
  document.getElementById("fechaFirma").value = new Date().toISOString().split("T")[0];
});

function cargarNombreFirma() {
  const dp = Storage.obtenerSeccion("datosPersonales");
  if (dp) {
    document.getElementById("nombreFirma").value =
      (dp.primerApellido || "") + " " + (dp.segundoApellido || "") + " " + (dp.nombres || "");
  }
}

function cargarResumen() {
  const container = document.getElementById("resumenCompleto");
  let html = "";

  // 1. Datos Personales
  const dp = Storage.obtenerSeccion("datosPersonales");
  html += '<div style="margin-bottom:16px;">';
  html += '<h4 style="color:#1a3a5c; border-bottom:1px solid #e8ecf1; padding-bottom:6px;">1. Datos Personales</h4>';
  if (dp) {
    html += item("Nombre", dp.primerApellido + " " + dp.segundoApellido + " " + dp.nombres);
    html += item("Documento", dp.tipoDocumento + " " + dp.numeroDocumento);
    html += item("Sexo", dp.sexo === "F" ? "Femenino" : "Masculino");
    html += item("Nacionalidad", dp.nacionalidad);
    html += item("Fecha Nacimiento", dp.fechaNacDia + "/" + dp.fechaNacMes + "/" + dp.fechaNacAnio);
    html += item("Lugar Nacimiento", dp.lugarNacMunicipio + ", " + dp.lugarNacDepto);
    html += item("Dirección", dp.direccion);
    html += item("Teléfono", dp.telefono);
    html += item("Email", dp.email);
  } else {
    html += '<p style="color:#c62828;">⚠ No se han ingresado datos personales</p>';
  }
  html += '</div>';

  // 2. Formación Académica
  const fa = Storage.obtenerSeccion("formacionAcademica");
  html += '<div style="margin-bottom:16px;">';
  html += '<h4 style="color:#1a3a5c; border-bottom:1px solid #e8ecf1; padding-bottom:6px;">2. Formación Académica</h4>';
  if (fa) {
    html += item("Último grado", fa.gradoAprobado + "° — " + fa.nivel);
    html += item("Título básica", fa.tituloBasica);
    if (fa.estudiosSuperiores && fa.estudiosSuperiores.length > 0) {
      html += '<div style="margin-left:12px;">';
      fa.estudiosSuperiores.forEach((e, i) => {
        if (e.titulo) {
          html += '<div style="margin:4px 0;">• ' + e.titulo + ' (' + e.modalidad + ') — ' + e.semestres + ' sem. — Graduado: ' + e.graduado + '</div>';
        }
      });
      html += '</div>';
    }
    if (fa.idiomas && fa.idiomas.length > 0) {
      html += '<div style="margin-left:12px; margin-top:6px;"><strong>Idiomas:</strong>';
      fa.idiomas.forEach(id => {
        if (id.idioma) {
          html += '<div>• ' + id.idioma + ': Habla ' + id.habla + ' | Lee ' + id.lee + ' | Escribe ' + id.escribe + '</div>';
        }
      });
      html += '</div>';
    }
  } else {
    html += '<p style="color:#c62828;">⚠ No se ha ingresado formación académica</p>';
  }
  html += '</div>';

  // 3. Experiencia Laboral
  const el = Storage.obtenerSeccion("experienciaLaboral");
  html += '<div style="margin-bottom:16px;">';
  html += '<h4 style="color:#1a3a5c; border-bottom:1px solid #e8ecf1; padding-bottom:6px;">3. Experiencia Laboral</h4>';
  if (el && el.length > 0) {
    el.forEach((e, i) => {
      html += '<div style="margin:4px 0 8px 12px;">';
      html += '• <strong>' + (e.esActual ? "(ACTUAL) " : "") + e.empresa + '</strong> — ' + e.cargo;
      html += '<br>&nbsp;&nbsp;Ingreso: ' + e.fechaIngDia + '/' + e.fechaIngMes + '/' + e.fechaIngAnio;
      if (!e.esActual) html += ' — Retiro: ' + e.fechaRetDia + '/' + e.fechaRetMes + '/' + e.fechaRetAnio;
      html += '</div>';
    });
  } else {
    html += '<p style="color:#c62828;">⚠ No se ha ingresado experiencia laboral</p>';
  }
  html += '</div>';

  // 4. Tiempo de Experiencia
  const te = Storage.obtenerSeccion("tiempoExperiencia");
  html += '<div style="margin-bottom:16px;">';
  html += '<h4 style="color:#1a3a5c; border-bottom:1px solid #e8ecf1; padding-bottom:6px;">4. Tiempo de Experiencia</h4>';
  if (te && te.length > 0) {
    let totalMeses = 0;
    te.forEach(t => {
      html += item(t.ocupacion, (t.anios || 0) + " años, " + (t.meses || 0) + " meses");
      totalMeses += ((parseInt(t.anios) || 0) * 12) + (parseInt(t.meses) || 0);
    });
    html += '<div style="font-weight:700; margin-top:6px;">Total: ' + Math.floor(totalMeses / 12) + ' años, ' + (totalMeses % 12) + ' meses</div>';
  } else {
    html += '<p style="color:#c62828;">⚠ No se ha ingresado tiempo de experiencia</p>';
  }
  html += '</div>';

  container.innerHTML = html;
}

function item(label, valor) {
  return '<div class="preview-item"><span class="preview-label">' + label + ':</span><span class="preview-valor">' + (valor || '') + '</span></div>';
}

function enviarHojaDeVida() {
  Validaciones.limpiarTodosErrores();

  // Validar que se hayan completado todas las secciones
  if (!Storage.obtenerSeccion("datosPersonales")) {
    Validaciones.mostrarMensajeGeneral("Debe completar los datos personales primero", "error");
    return;
  }
  if (!Storage.obtenerSeccion("formacionAcademica")) {
    Validaciones.mostrarMensajeGeneral("Debe completar la formación académica primero", "error");
    return;
  }
  if (!Storage.obtenerSeccion("experienciaLaboral")) {
    Validaciones.mostrarMensajeGeneral("Debe completar la experiencia laboral primero", "error");
    return;
  }
  if (!Storage.obtenerSeccion("tiempoExperiencia")) {
    Validaciones.mostrarMensajeGeneral("Debe completar el tiempo de experiencia primero", "error");
    return;
  }

  // Validar checkboxes
  const inhabilidad = document.getElementById("chkInhabilidad").checked;
  const veracidad = document.getElementById("chkVeracidad").checked;

  if (!inhabilidad) {
    Validaciones.mostrarMensajeGeneral("Debe marcar la declaración de no inhabilidad", "error");
    return;
  }
  if (!veracidad) {
    Validaciones.mostrarMensajeGeneral("Debe certificar la veracidad de los datos", "error");
    return;
  }

  const fecha = document.getElementById("fechaFirma").value;
  if (!fecha) {
    Validaciones.mostrarMensajeGeneral("Debe seleccionar la fecha de firma", "error");
    return;
  }

  // Guardar certificación
  Storage.guardarSeccion("certificacion", {
    inhabilidad: inhabilidad,
    veracidad: veracidad,
    fecha: fecha
  });

  // Enviar
  const id = Storage.enviarHojaDeVida();
  Validaciones.mostrarMensajeGeneral("¡Hoja de vida enviada exitosamente! (ID: " + id + ") Estado: Diligenciada", "exito");

  setTimeout(function () {
    window.location.href = "consulta-estado.html";
  }, 2000);
}
