# Plan: Parcial Web — Hoja de Vida (Formato Único)

## Contexto del Proyecto

Aplicación web multi-página para el **Formato Único de Hoja de Vida - Persona Natural** (Leyes 190/1995, 489 y 443/1998). Dos roles: **Usuario** y **Administrador**. Sin backend — datos en memoria/arreglos JS (LocalStorage voluntario).

---

## Reglas y Restricciones del Parcial

### Estructura HTML obligatoria
- Cada página debe usar: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- CSS en archivos **externos** (no inline ni `<style>`)
- JavaScript en archivos **externos** (no inline ni `<script>` embebido)
- **Prohibido** usar `required` de HTML — toda validación de campos obligatorios se hace con JS
- El avance entre formularios se bloquea si los campos no cumplen integridad (validación JS)

### Almacenamiento
- Sin persistencia en servidor — solo memoria (variables/arreglos JS)
- LocalStorage es voluntario/opcional

### Documentación requerida
- Maquetación (wireframes/layout)
- Documento técnico: campos obligatorios, navegación, utilitarias

### Datos precargados
- Colecciones predeterminadas en arreglos JS (ej: distritos militares, departamentos, municipios, modalidades académicas, idiomas)

---

## Estructura de Páginas Web

Cada sección del formato de hoja de vida corresponde a una **página web independiente**.

### Página 1 — Datos Personales (Sección 1 del formato)

**Campos del formulario:**
- Primer apellido
- Segundo apellido (o de casada)
- Nombres
- Documento de identificación: tipo (C.C., C.E., PAS) + número
- Sexo (F / M)
- Nacionalidad (Colombiano / Extranjero) + País (si extranjero)
- Libreta militar: clase (Primera / Segunda), número, Distrito Militar (D.M.) — **precargado desde arreglo**
- Fecha de nacimiento (día, mes, año)
- Lugar de nacimiento: país, departamento, municipio — **precargados desde arreglos**
- Dirección de correspondencia
- País, departamento, municipio de correspondencia — **precargados desde arreglos**
- Teléfono
- Email

**Validaciones JS:**
- Todos los campos obligatorios no vacíos
- Email con formato válido (regex)
- Fecha de nacimiento coherente
- Número de documento numérico y longitud válida
- No avanzar al siguiente formulario si falla la validación

**Funcionalidad:**
- Botón "Visualizar" — muestra resumen de datos antes de pasar al siguiente formulario
- Botón "Siguiente" — solo habilitado tras validación exitosa

---

### Página 2 — Formación Académica (Sección 2 del formato)

**Subcampos — Educación Básica y Media:**
- Último grado aprobado (1° a 11°) — radio buttons o select
- Nivel: Primaria / Secundaria / Media
- Título obtenido
- Fecha de grado (mes, año)

**Subcampos — Educación Superior (dinámica, N registros):**
- Modalidad académica: TC, TL, TE, UN, ES, MG, DOC — **select precargado**
- N° semestres aprobados
- Graduado (Sí / No)
- Nombre de los estudios o título obtenido
- Fecha de terminación (mes, año)
- N° de tarjeta profesional (si aplica)
- **Botón "Agregar otro estudio"** — permite agregar registros ilimitados dinámicamente

**Subcampos — Idiomas (dinámica, N registros):**
- Idioma (diferente al español)
- Lo habla: R (Regular) / B (Bien) / MB (Muy Bien)
- Lo lee: R / B / MB
- Lo escribe: R / B / MB
- **Botón "Agregar otro idioma"** — registros dinámicos

**Validaciones JS:**
- Al menos un grado aprobado seleccionado
- Si hay registros de educación superior, modalidad y nombre de estudio son obligatorios
- Cada idioma agregado debe tener las 3 competencias seleccionadas
- No avanzar hasta que todo cumpla integridad

**Funcionalidad:**
- Botón "Visualizar" — resumen antes de avanzar
- Botón "Agregar registro" para estudios e idiomas
- Botón "Eliminar registro" por cada entrada agregada
- Botón "Anterior" / "Siguiente"

---

### Página 3 — Experiencia Laboral (Sección 3 del formato)

**Subcampos por cada experiencia (dinámica, N registros):**
- Empresa o entidad
- Tipo: Pública / Privada
- País, departamento, municipio — **precargados**
- Correo electrónico de la entidad
- Teléfonos
- Fecha de ingreso (día, mes, año)
- Fecha de retiro (día, mes, año) — vacío si es empleo actual
- Cargo o contrato actual
- Dependencia
- Dirección

**Primer registro:** empleo actual o contrato vigente
**Registros adicionales:** empleos o contratos anteriores

**Validaciones JS:**
- Empresa, cargo, fechas de ingreso son obligatorios
- Fecha de retiro obligatoria en empleos anteriores (no en el actual)
- Fecha de retiro posterior a fecha de ingreso
- Email de entidad con formato válido
- No avanzar hasta cumplir integridad

**Funcionalidad:**
- Botón "Agregar otra experiencia" — registros dinámicos ilimitados
- Botón "Eliminar experiencia"
- Botón "Visualizar" resumen
- Botón "Anterior" / "Siguiente"

---

### Página 4 — Tiempo Total de Experiencia (Sección 4 del formato)

**Campos por ocupación (dinámica, N registros):**
- Tipo de ocupación: Servidor Público / Empleado Sector Privado / Trabajador Independiente
- Tiempo de experiencia: años y meses

**Campo calculado automáticamente:**
- **Total tiempo de experiencia** (suma de años y meses de todos los registros)
- Se calcula con JS — el usuario NO lo ingresa manualmente

**Validaciones JS:**
- Al menos un registro de tiempo
- Años y meses deben ser numéricos y coherentes (meses 0-11)
- El total calculado debe ser consistente con la experiencia laboral ingresada (opcional/avanzado)

**Funcionalidad:**
- Botón "Agregar otro registro"
- Cálculo automático en tiempo real del total
- Botón "Visualizar" resumen
- Botón "Anterior" / "Siguiente"

---

### Página 5 — Certificación y Firma (Sección 5 del formato)

**Campos:**
- Checkbox: "Manifiesto bajo gravedad de juramento que NO me encuentro dentro de causales de inhabilidad e incompatibilidad..."
- Checkbox: "Certifico que los datos anotados son veraces (Art. 5° Ley 190/95)"
- Nombre completo (prellenado desde datos personales)
- Fecha de firma (autogenerada o seleccionable)

**Validaciones JS:**
- Ambos checkboxes marcados obligatoriamente
- No permite enviar si no certifica

**Funcionalidad:**
- Vista resumen completa de toda la hoja de vida (todas las secciones)
- Botón "Enviar hoja de vida" — guarda en arreglo JS y cambia estado a "Diligenciada"
- Botón "Anterior"

---

### Página 6 — Consulta de Estado (Usuario)

**Funcionalidad:**
- El usuario puede consultar el estado de su hoja de vida:
  - **Diligenciada** — enviada, pendiente de revisión
  - **Aceptada** — aprobada por administrador
  - **Rechazada** — rechazada por administrador
- Muestra la información resumida y el estado actual

---

### Página 7 — Panel de Administrador

**Funcionalidad:**
1. **Listado de hojas de vida:**
   - Tabla/lista con todas las hojas de vida cargadas desde arreglo JS
   - Filtro por estado: Todas / Diligenciadas / Aceptadas / Rechazadas
2. **Detalle de hoja de vida:**
   - Cargar una hoja de vida específica para ver su contenido completo
   - Cambiar estado: Aceptada / Rechazada
   - Guardar cambio de estado en el arreglo

---

## Navegación Global (`<nav>`)

- **Usuario:** Datos Personales → Formación Académica → Experiencia Laboral → Tiempo Experiencia → Certificación → Consultar Estado
- **Administrador:** Panel Admin (listar, filtrar, cambiar estado)
- Navegación visible en todas las páginas dentro del `<nav>`
- Indicador visual de página/paso actual

---

## Arquitectura de Archivos Propuesta

```
proyecto_2_corte/
├── index.html                    # Página de inicio / login (selección de rol)
├── datos-personales.html         # Página 1
├── formacion-academica.html      # Página 2
├── experiencia-laboral.html      # Página 3
├── tiempo-experiencia.html       # Página 4
├── certificacion.html            # Página 5
├── consulta-estado.html          # Página 6 (usuario)
├── admin.html                    # Página 7 (administrador)
├── css/
│   ├── styles.css                # Estilos globales (layout, nav, header, footer)
│   ├── forms.css                 # Estilos de formularios
│   └── admin.css                 # Estilos del panel admin
├── js/
│   ├── datos-personales.js       # Lógica y validación página 1
│   ├── formacion-academica.js    # Lógica y validación página 2
│   ├── experiencia-laboral.js    # Lógica y validación página 3
│   ├── tiempo-experiencia.js     # Lógica y validación página 4
│   ├── certificacion.js          # Lógica y validación página 5
│   ├── consulta-estado.js        # Lógica página 6
│   ├── admin.js                  # Lógica panel admin
│   ├── validaciones.js           # Funciones de validación reutilizables
│   ├── datos-precargados.js      # Arreglos: dptos, municipios, D.M., modalidades, etc.
│   └── storage.js                # Manejo de datos en memoria (y opcionalmente LocalStorage)
└── docs/
    ├── maquetacion.md            # Documentación de maquetación/wireframes
    └── documento-tecnico.md      # Campos obligatorios, navegación, utilitarias
```

---

## Datos Precargados (arreglos JS)

- **Departamentos y municipios** de Colombia
- **Distritos militares** (D.M.)
- **Tipos de documento:** C.C., C.E., PAS
- **Modalidades académicas:** TC, TL, TE, UN, ES, MG, DOC
- **Niveles de idioma:** R (Regular), B (Bien), MB (Muy Bien)
- **Estados de hoja de vida:** Diligenciada, Aceptada, Rechazada
- **Tipos de ocupación:** Servidor Público, Empleado Sector Privado, Trabajador Independiente
- **Hojas de vida de ejemplo** (para el panel administrador)

---

## Valoración

| Componente | Valor |
|---|---|
| Acciones del Usuario (páginas 1-6) | 1.5 |
| Acciones del Administrador (página 7) | 1.5 |
| Sustentación ante el profesor | 2.0 |
| **Total** | **5.0** |

---

## Resumen de Reglas Clave

1. Cada sección del formato = una página web distinta
2. Validación 100% en JavaScript (no `required` HTML)
3. Formularios con "Visualizar" antes de avanzar
4. Registros dinámicos (agregar/eliminar) en: estudios, idiomas, experiencias, tiempos
5. Total de experiencia calculado automáticamente
6. Colecciones precargadas en arreglos JS
7. Dos roles: Usuario (llena la HV) y Administrador (revisa y cambia estado)
8. Estados de HV: Diligenciada → Aceptada / Rechazada
9. HTML semántico obligatorio: header, nav, main, section, footer
10. CSS y JS siempre en archivos externos
