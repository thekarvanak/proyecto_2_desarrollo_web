/* ===== CONSULTA DE ESTADO — Lógica ===== */

document.addEventListener("DOMContentLoaded", function () {
  mostrarEstado();
});

function mostrarEstado() {
  const container = document.getElementById("contenidoEstado");
  const hoja = Storage.obtenerUltimaHojaUsuario();

  if (!hoja) {
    container.innerHTML =
      '<div style="text-align:center; padding:40px;">' +
        '<p style="font-size:1.1rem; color:#666;">No se encontraron hojas de vida registradas.</p>' +
        '<p style="color:#888;">Diligence una nueva hoja de vida para poder consultar su estado.</p>' +
      '</div>';
    return;
  }

  const dp = hoja.datosPersonales;
  const estadoClase = "estado-" + hoja.estado.toLowerCase();

  let html = '';
  html += '<div style="text-align:center; margin-bottom:24px;">';
  html += '<p style="font-size:0.9rem; color:#666;">Hoja de Vida ID: ' + hoja.id + '</p>';
  html += '<span class="estado ' + estadoClase + '" style="font-size:1.2rem; padding:8px 24px;">' + hoja.estado + '</span>';
  html += '</div>';

  html += '<hr class="separador">';

  html += '<h3>Resumen</h3>';
  html += '<div class="preview-item"><span class="preview-label">Nombre:</span><span class="preview-valor">' + dp.primerApellido + ' ' + dp.segundoApellido + ' ' + dp.nombres + '</span></div>';
  html += '<div class="preview-item"><span class="preview-label">Documento:</span><span class="preview-valor">' + dp.tipoDocumento + ' ' + dp.numeroDocumento + '</span></div>';
  html += '<div class="preview-item"><span class="preview-label">Email:</span><span class="preview-valor">' + dp.email + '</span></div>';
  html += '<div class="preview-item"><span class="preview-label">Teléfono:</span><span class="preview-valor">' + dp.telefono + '</span></div>';

  // Formación
  if (hoja.formacionAcademica) {
    const fa = hoja.formacionAcademica;
    html += '<div class="preview-item"><span class="preview-label">Formación:</span><span class="preview-valor">Grado ' + fa.gradoAprobado + '°';
    if (fa.estudiosSuperiores && fa.estudiosSuperiores.length > 0) {
      html += ' + ' + fa.estudiosSuperiores.length + ' estudio(s) superior(es)';
    }
    html += '</span></div>';
  }

  // Experiencia
  if (hoja.experienciaLaboral && hoja.experienciaLaboral.length > 0) {
    html += '<div class="preview-item"><span class="preview-label">Experiencias:</span><span class="preview-valor">' + hoja.experienciaLaboral.length + ' registro(s)</span></div>';
  }

  // Tiempo
  if (hoja.tiempoExperiencia && hoja.tiempoExperiencia.length > 0) {
    let totalMeses = 0;
    hoja.tiempoExperiencia.forEach(t => {
      totalMeses += ((parseInt(t.anios) || 0) * 12) + (parseInt(t.meses) || 0);
    });
    html += '<div class="preview-item"><span class="preview-label">Tiempo total:</span><span class="preview-valor">' + Math.floor(totalMeses / 12) + ' años, ' + (totalMeses % 12) + ' meses</span></div>';
  }

  // Certificación
  if (hoja.certificacion) {
    html += '<div class="preview-item"><span class="preview-label">Fecha certificación:</span><span class="preview-valor">' + hoja.certificacion.fecha + '</span></div>';
  }

  container.innerHTML = html;
}
