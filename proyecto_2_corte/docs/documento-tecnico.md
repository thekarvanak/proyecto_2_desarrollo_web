# Documento Técnico — Hoja de Vida Web

## 1. Campos Obligatorios por Sección

### Sección 1: Datos Personales
| Campo | Tipo | Obligatorio | Validación |
|-------|------|-------------|------------|
| Primer Apellido | text | Sí | No vacío |
| Segundo Apellido | text | No | — |
| Nombres | text | Sí | No vacío |
| Tipo Documento | select | Sí | Seleccionado |
| Número Documento | text | Sí | Numérico |
| Sexo | radio | Sí | Seleccionado |
| Nacionalidad | radio | Sí | Seleccionado |
| País (si extranjero) | select | Condicional | Si nacionalidad=Extranjero |
| Libreta Militar Clase | radio | No | — |
| Libreta Militar Número | text | No | — |
| Distrito Militar | select | No | — |
| Fecha Nacimiento (D/M/A) | number/select | Sí | Fecha válida |
| Lugar Nac. País | select | Sí | Seleccionado |
| Lugar Nac. Departamento | select | Sí | Seleccionado |
| Lugar Nac. Municipio | select | Sí | Seleccionado |
| Dirección | text | Sí | No vacío |
| Corr. País | select | Sí | Seleccionado |
| Corr. Departamento | select | Sí | Seleccionado |
| Corr. Municipio | select | Sí | Seleccionado |
| Teléfono | text | Sí | No vacío |
| Email | text | Sí | Formato email (regex) |

### Sección 2: Formación Académica
| Campo | Tipo | Obligatorio | Validación |
|-------|------|-------------|------------|
| Último grado aprobado | radio (1-11) | Sí | Seleccionado |
| Nivel | radio | No | — |
| Título obtenido | text | No | — |
| Fecha grado (Mes/Año) | select/number | No | — |
| **Estudios superiores (c/u):** | | | |
| Modalidad académica | select | Sí* | Si hay datos en el registro |
| N° semestres | number | Sí* | Numérico |
| Graduado | select | Sí* | Seleccionado |
| Nombre estudios/Título | text | Sí* | No vacío |
| Terminación (Mes/Año) | number | No | — |
| N° Tarjeta profesional | text | No | — |
| **Idiomas (c/u):** | | | |
| Idioma | text | Sí* | Si hay datos en el registro |
| Lo habla | select | Sí* | Seleccionado |
| Lo lee | select | Sí* | Seleccionado |
| Lo escribe | select | Sí* | Seleccionado |

### Sección 3: Experiencia Laboral
| Campo | Tipo | Obligatorio | Validación |
|-------|------|-------------|------------|
| Empresa/Entidad | text | Sí | No vacío |
| Tipo (Pública/Privada) | select | Sí | Seleccionado |
| País | select | No | — |
| Departamento | select | No | — |
| Municipio | select | No | — |
| Email entidad | text | No | Formato email si hay valor |
| Teléfonos | text | No | — |
| Cargo/Contrato | text | Sí | No vacío |
| Dependencia | text | No | — |
| Dirección | text | No | — |
| Fecha Ingreso (D/M/A) | number | Sí | Completa |
| Fecha Retiro (D/M/A) | number | Sí* | Obligatorio si NO es actual; posterior a ingreso |
| Es empleo actual | checkbox | No | — |

### Sección 4: Tiempo de Experiencia
| Campo | Tipo | Obligatorio | Validación |
|-------|------|-------------|------------|
| Tipo Ocupación | select | Sí | Seleccionado |
| Años | number | Sí | Numérico ≥ 0 |
| Meses | number | Sí | 0-11 |
| **Total (calculado)** | auto | — | Suma automática JS |

### Sección 5: Certificación
| Campo | Tipo | Obligatorio | Validación |
|-------|------|-------------|------------|
| Checkbox inhabilidad | checkbox | Sí | Marcado |
| Checkbox veracidad | checkbox | Sí | Marcado |
| Nombre firma | text | Auto | Prellenado de S1 |
| Fecha | date | Sí | No vacío |

## 2. Navegación

- Navegación principal en `<nav>` con enlaces a todas las secciones
- Clase `.activo` marca la página actual
- Botones "Anterior" y "Siguiente" al pie de cada formulario
- "Siguiente" solo funciona si la validación pasa
- "Visualizar" muestra vista previa sin navegar

## 3. Colecciones Precargadas (Arreglos JS)

| Colección | Archivo | Descripción |
|-----------|---------|-------------|
| `TIPOS_DOCUMENTO` | datos-precargados.js | C.C., C.E., PAS |
| `DISTRITOS_MILITARES` | datos-precargados.js | 32 D.M. de Colombia |
| `DEPARTAMENTOS_MUNICIPIOS` | datos-precargados.js | Objeto con departamentos como claves y arrays de municipios |
| `PAISES` | datos-precargados.js | Lista de países comunes |
| `MODALIDADES_ACADEMICAS` | datos-precargados.js | TC, TL, TE, UN, ES, MG, DOC |
| `NIVELES_IDIOMA` | datos-precargados.js | R, B, MB |
| `ESTADOS_HV` | datos-precargados.js | Diligenciada, Aceptada, Rechazada |
| `TIPOS_OCUPACION` | datos-precargados.js | 3 tipos |
| `MESES` | datos-precargados.js | Enero-Diciembre |

## 4. Funciones Utilitarias (validaciones.js)

| Función | Descripción |
|---------|-------------|
| `esVacio(valor)` | Verifica si un valor está vacío o solo espacios |
| `esEmailValido(email)` | Valida formato de email con regex |
| `esNumerico(valor)` | Verifica que contenga solo dígitos |
| `esFechaValida(d,m,a)` | Valida coherencia de fecha |
| `fechaAnteriorA(...)` | Compara dos fechas |
| `mostrarError(campo, msg)` | Agrega clase error y mensaje al campo |
| `limpiarError(campo)` | Remueve error de un campo |
| `limpiarTodosErrores()` | Limpia todos los errores del formulario |
| `mostrarMensajeGeneral(msg, tipo)` | Muestra mensaje global (error/exito/info) |

## 5. Almacenamiento (storage.js)

| Método | Descripción |
|--------|-------------|
| `guardarSeccion(nombre, datos)` | Guarda datos de una sección en `hojaActual` |
| `obtenerSeccion(nombre)` | Retorna datos guardados de una sección |
| `enviarHojaDeVida()` | Copia `hojaActual` al arreglo principal y limpia |
| `limpiarHojaActual()` | Resetea la hoja actual |
| `obtenerHojasPorEstado(e)` | Filtra hojas de vida por estado |
| `obtenerHojaPorId(id)` | Busca una hoja por su ID |
| `cambiarEstado(id, estado)` | Cambia el estado de una hoja |
| `obtenerUltimaHojaUsuario()` | Retorna la última hoja registrada |

## 6. Roles

### Usuario
- Diligencia hoja de vida paso a paso (páginas 1-5)
- Visualiza resumen antes de avanzar
- Envía la hoja de vida
- Consulta estado de su hoja

### Administrador
- Visualiza lista de todas las hojas de vida
- Filtra por estado (Todas, Diligenciada, Aceptada, Rechazada)
- Carga y visualiza detalle completo de una hoja
- Cambia estado de la hoja (Aceptada / Rechazada)

## 7. Tecnologías

- **HTML5** con tags semánticos: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- **CSS3** externo: Grid, Flexbox, transiciones
- **JavaScript** externo: Vanilla JS (sin frameworks ni librerías)
- **Sin backend**: datos en arreglos JS en memoria
- **Sin `required` en HTML**: toda validación en JavaScript
