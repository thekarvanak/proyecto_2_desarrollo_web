/* ===== PANEL ADMINISTRADOR — Lógica ===== */

let hojaSeleccionadaId = null;

document.addEventListener("DOMContentLoaded", function () {
  filtrar();
});

function filtrar() {
  const estado = document.getElementById("filtroEstado").value;
  const hojas = Storage.obtenerHojasPorEstado(estado);
  renderTabla(hojas);
  document.getElementById("contadorResultados").textContent = hojas.length + " resultado(s)";
}

function renderTabla(hojas) {
  const tbody = document.getElementById("tablaBody");
  tbody.innerHTML = "";

  if (hojas.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#888; padding:20px;">No se encontraron hojas de vida</td></tr>';
    return;
  }

  hojas.forEach(h => {
    const dp = h.datosPersonales;
    const nombre = dp.primerApellido + " " + dp.segundoApellido + " " + dp.nombres;
    const estadoClase = "estado-" + h.estado.toLowerCase();

    const tr = document.createElement("tr");
    tr.innerHTML =
      '<td>' + h.id + '</td>' +
      '<td>' + nombre + '</td>' +
      '<td>' + dp.tipoDocumento + ' ' + dp.numeroDocumento + '</td>' +
      '<td>' + dp.email + '</td>' +
      '<td><span class="estado ' + estadoClase + '">' + h.estado + '</span></td>' +
      '<td class="acciones">' +
        '<button class="btn btn-primary btn-sm" onclick="verDetalle(' + h.id + ')">Ver</button>' +
      '</td>';
    tbody.appendChild(tr);
  });
}

function verDetalle(id) {
  hojaSeleccionadaId = id;
  const hoja = Storage.obtenerHojaPorId(id);
  if (!hoja) return;

  document.getElementById("seccionListado").style.display = "none";
  document.getElementById("seccionDetalle").classList.add("visible");

  document.getElementById("selectEstado").value = hoja.estado;

  const container = document.getElementById("detalleContenido");
  let html = "";

  // Datos Personales
  const dp = hoja.datosPersonales;
  html += '<div class="seccion-detalle">';
  html += '<h3>1. Datos Personales</h3>';
  html += pi("Nombre", dp.primerApellido + " " + dp.segundoApellido + " " + dp.nombres);
  html += pi("Documento", dp.tipoDocumento + " " + dp.numeroDocumento);
  html += pi("Sexo", dp.sexo === "F" ? "Femenino" : "Masculino");
  html += pi("Nacionalidad", dp.nacionalidad);
  html += pi("Libreta Militar", dp.libretaMilitarClase ? dp.libretaMilitarClase + " — N° " + dp.libretaMilitarNumero + " — " + dp.distritoMilitar : "No aplica");
  html += pi("Fecha Nacimiento", dp.fechaNacDia + "/" + dp.fechaNacMes + "/" + dp.fechaNacAnio);
  html += pi("Lugar Nacimiento", dp.lugarNacMunicipio + ", " + dp.lugarNacDepto + ", " + dp.lugarNacPais);
  html += pi("Dirección", dp.direccion + " — " + dp.corrMunicipio + ", " + dp.corrDepto);
  html += pi("Teléfono", dp.telefono);
  html += pi("Email", dp.email);
  html += '</div>';

  // Formación Académica
  const fa = hoja.formacionAcademica;
  html += '<div class="seccion-detalle">';
  html += '<h3>2. Formación Académica</h3>';
  if (fa) {
    html += pi("Último grado", fa.gradoAprobado + "° — " + fa.nivel);
    html += pi("Título", fa.tituloBasica);
    html += pi("Fecha grado", fa.fechaGradoMes + "/" + fa.fechaGradoAnio);
    if (fa.estudiosSuperiores && fa.estudiosSuperiores.length > 0) {
      html += '<strong style="display:block; margin-top:8px;">Educación Superior:</strong>';
      fa.estudiosSuperiores.forEach((e, i) => {
        if (e.titulo) {
          html += '<div style="margin:4px 0 4px 12px;">• ' + e.titulo + ' (' + e.modalidad + ') — ' + e.semestres + ' sem. — Graduado: ' + e.graduado;
          if (e.mesTerm && e.anioTerm) html += ' — ' + e.mesTerm + '/' + e.anioTerm;
          if (e.tarjetaProf) html += ' — T.P.: ' + e.tarjetaProf;
          html += '</div>';
        }
      });
    }
    if (fa.idiomas && fa.idiomas.length > 0) {
      html += '<strong style="display:block; margin-top:8px;">Idiomas:</strong>';
      fa.idiomas.forEach(id => {
        if (id.idioma) {
          html += '<div style="margin:4px 0 4px 12px;">• ' + id.idioma + ': Habla ' + id.habla + ' | Lee ' + id.lee + ' | Escribe ' + id.escribe + '</div>';
        }
      });
    }
  }
  html += '</div>';

  // Experiencia Laboral
  const el = hoja.experienciaLaboral;
  html += '<div class="seccion-detalle">';
  html += '<h3>3. Experiencia Laboral</h3>';
  if (el && el.length > 0) {
    el.forEach((e, i) => {
      html += '<div style="margin:6px 0; padding:8px; background:#f8f9fb; border-radius:4px;">';
      html += '<strong>' + (e.esActual ? "(ACTUAL) " : "") + e.empresa + '</strong> — ' + e.tipo + '<br>';
      html += 'Cargo: ' + e.cargo + ' | Dep: ' + e.dependencia + '<br>';
      html += e.municipio + ', ' + e.depto + ', ' + e.pais + '<br>';
      html += 'Ingreso: ' + e.fechaIngDia + '/' + e.fechaIngMes + '/' + e.fechaIngAnio;
      if (!e.esActual) html += ' — Retiro: ' + e.fechaRetDia + '/' + e.fechaRetMes + '/' + e.fechaRetAnio;
      html += '</div>';
    });
  }
  html += '</div>';

  // Tiempo Experiencia
  const te = hoja.tiempoExperiencia;
  html += '<div class="seccion-detalle">';
  html += '<h3>4. Tiempo de Experiencia</h3>';
  if (te && te.length > 0) {
    let totalMeses = 0;
    te.forEach(t => {
      html += pi(t.ocupacion, (t.anios || 0) + " años, " + (t.meses || 0) + " meses");
      totalMeses += ((parseInt(t.anios) || 0) * 12) + (parseInt(t.meses) || 0);
    });
    html += '<div style="font-weight:700; margin-top:6px;">Total: ' + Math.floor(totalMeses / 12) + ' años, ' + (totalMeses % 12) + ' meses</div>';
  }
  html += '</div>';

  // Certificación
  html += '<div class="seccion-detalle">';
  html += '<h3>5. Certificación</h3>';
  if (hoja.certificacion) {
    html += pi("Declaración inhabilidad", hoja.certificacion.inhabilidad ? "✓ Sí" : "✗ No");
    html += pi("Veracidad datos", hoja.certificacion.veracidad ? "✓ Sí" : "✗ No");
    html += pi("Fecha firma", hoja.certificacion.fecha);
  }
  html += '</div>';

  container.innerHTML = html;
}

function pi(label, valor) {
  return '<div class="preview-item"><span class="preview-label">' + label + ':</span><span class="preview-valor">' + (valor || '') + '</span></div>';
}

function volverListado() {
  document.getElementById("seccionDetalle").classList.remove("visible");
  document.getElementById("seccionListado").style.display = "block";
  hojaSeleccionadaId = null;
  filtrar();
}

function guardarEstado() {
  if (!hojaSeleccionadaId) return;
  const nuevoEstado = document.getElementById("selectEstado").value;
  const resultado = Storage.cambiarEstado(hojaSeleccionadaId, nuevoEstado);
  if (resultado) {
    Validaciones.mostrarMensajeGeneral("Estado actualizado a: " + nuevoEstado, "exito");
    verDetalle(hojaSeleccionadaId);
  } else {
    Validaciones.mostrarMensajeGeneral("Error al actualizar el estado", "error");
  }
}
