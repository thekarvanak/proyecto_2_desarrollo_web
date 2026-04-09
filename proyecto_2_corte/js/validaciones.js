/* ===== FUNCIONES DE VALIDACIÓN REUTILIZABLES ===== */

const Validaciones = {
  esVacio(valor) {
    return !valor || valor.toString().trim() === "";
  },

  esEmailValido(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },

  esNumerico(valor) {
    return /^\d+$/.test(valor);
  },

  MAX_LONGITUD_TEXTO: 100,

  excedeLongitud(valor, max) {
    if (!valor) return false;
    return valor.toString().trim().length > (max || this.MAX_LONGITUD_TEXTO);
  },

  esFechaValida(dia, mes, anio) {
    if (this.esVacio(dia) || this.esVacio(mes) || this.esVacio(anio)) return false;
    const d = parseInt(dia), m = parseInt(mes), a = parseInt(anio);
    if (isNaN(d) || isNaN(m) || isNaN(a)) return false;
    if (a < 1900 || a > new Date().getFullYear()) return false;
    if (m < 1 || m > 12) return false;
    if (d < 1 || d > 31) return false;
    const fecha = new Date(a, m - 1, d);
    return fecha.getFullYear() === a && fecha.getMonth() === m - 1 && fecha.getDate() === d;
  },

  esMesAnioValido(mes, anio) {
    if (this.esVacio(mes) || this.esVacio(anio)) return false;
    const m = parseInt(mes), a = parseInt(anio);
    if (isNaN(m) || isNaN(a)) return false;
    if (a < 1900 || a > new Date().getFullYear()) return false;
    if (m < 1 || m > 12) return false;
    return true;
  },

  fechaAnteriorA(dia1, mes1, anio1, dia2, mes2, anio2) {
    const f1 = new Date(parseInt(anio1), parseInt(mes1) - 1, parseInt(dia1));
    const f2 = new Date(parseInt(anio2), parseInt(mes2) - 1, parseInt(dia2));
    return f1 < f2;
  },

  mostrarError(campo, mensaje) {
    const el = document.getElementById(campo);
    if (!el) return;
    el.classList.add("campo-error");
    let errorSpan = el.parentElement.querySelector(".error-msg");
    if (!errorSpan) {
      errorSpan = document.createElement("span");
      errorSpan.className = "error-msg";
      el.parentElement.appendChild(errorSpan);
    }
    errorSpan.textContent = mensaje;
  },

  mostrarErrorGrupo(selector, mensaje) {
    const el = document.querySelector(selector);
    if (!el) return;
    el.classList.add("campo-error");
    let errorSpan = el.parentElement.querySelector(".error-msg");
    if (!errorSpan) {
      errorSpan = document.createElement("span");
      errorSpan.className = "error-msg";
      el.parentElement.appendChild(errorSpan);
    }
    errorSpan.textContent = mensaje;
  },

  limpiarError(campo) {
    const el = document.getElementById(campo);
    if (!el) return;
    el.classList.remove("campo-error");
    const errorSpan = el.parentElement.querySelector(".error-msg");
    if (errorSpan) errorSpan.remove();
  },

  limpiarTodosErrores() {
    document.querySelectorAll(".campo-error").forEach(el => el.classList.remove("campo-error"));
    document.querySelectorAll(".error-msg").forEach(el => el.remove());
  },

  mostrarMensajeGeneral(mensaje, tipo) {
    let container = document.getElementById("mensaje-general");
    if (!container) {
      container = document.createElement("div");
      container.id = "mensaje-general";
      const main = document.querySelector("main");
      if (main) main.prepend(container);
    }
    container.textContent = mensaje;
    container.className = "mensaje-general " + (tipo || "error");
    setTimeout(() => { container.textContent = ""; container.className = ""; }, 5000);
  }
};
