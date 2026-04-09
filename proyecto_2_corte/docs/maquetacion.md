# Documentación de Maquetación

## Estructura General de Cada Página

Todas las páginas siguen la misma estructura HTML semántica:

```
┌─────────────────────────────────────────┐
│  <header>                               │
│  Logo / Título / Subtítulo              │
├─────────────────────────────────────────┤
│  <nav>                                  │
│  [Inicio] [1.Datos] [2.Form] [3.Exp]   │
│  [4.Tiempo] [5.Certif] [Estado]        │
├─────────────────────────────────────────┤
│  <main>                      max 960px  │
│  ┌─────────────────────────────────┐    │
│  │ <section>                       │    │
│  │ H2: Título de sección           │    │
│  │ Formulario / Contenido          │    │
│  └─────────────────────────────────┘    │
│  ┌─────────────────────────────────┐    │
│  │ Vista Previa (toggle)           │    │
│  └─────────────────────────────────┘    │
│  [← Anterior]        [Visualizar] [→]  │
├─────────────────────────────────────────┤
│  <footer>                               │
│  Créditos / Info del parcial            │
└─────────────────────────────────────────┘
```

## Layout de Formularios

Los formularios usan CSS Grid con clases:
- `.form-row` → 2 columnas
- `.form-row-3` → 3 columnas
- `.form-row-4` → 4 columnas

## Flujo de Navegación

### Usuario
```
index.html (Selección de Rol)
    │
    ├──→ datos-personales.html
    │         │ [Siguiente →]
    │         ▼
    ├──→ formacion-academica.html
    │         │ [Siguiente →]
    │         ▼
    ├──→ experiencia-laboral.html
    │         │ [Siguiente →]
    │         ▼
    ├──→ tiempo-experiencia.html
    │         │ [Siguiente →]
    │         ▼
    ├──→ certificacion.html
    │         │ [Enviar]
    │         ▼
    └──→ consulta-estado.html
```

### Administrador
```
index.html (Selección de Rol)
    │
    └──→ admin.html
           ├── Listado con filtros
           └── Ver detalle → Cambiar estado
```

## Paleta de Colores

| Uso | Color | Hex |
|-----|-------|-----|
| Header/Nav fondo | Azul oscuro | #1a3a5c |
| Nav secundario | Azul medio | #23405e |
| Acentos/botones | Azul | #2c5f8a |
| Nav activo | Celeste | #4fc3f7 |
| Fondo general | Gris claro | #f0f2f5 |
| Secciones | Blanco | #ffffff |
| Estado Diligenciada | Naranja | #e65100 |
| Estado Aceptada | Verde | #2e7d32 |
| Estado Rechazada | Rojo | #c62828 |

## Diseño Responsivo

- `max-width: 960px` para el contenido principal
- Grid columns colapsan en pantallas pequeñas
- Nav con `overflow-x: auto` para scroll horizontal en móvil
