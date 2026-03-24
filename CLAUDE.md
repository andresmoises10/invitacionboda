# CLAUDE.md — Invitación de Boda

## Descripción del proyecto

Aplicación web de invitación de boda personal, construida con React y TypeScript.
La app está compuesta por múltiples subcomponentes, cada uno representando una sección distinta de la invitación (ej: portada, fecha, ubicación, confirmación de asistencia, galería, etc.).

---

## Stack tecnológico

- **Librería:** React
- **Lenguaje:** TypeScript (strict mode)
- **Estilos:** Tailwind CSS
- **Linting/Formato:** ESLint + Prettier
- **Componentes:** Mezcla de functional components con hooks y class components según el caso

---

## Estructura del proyecto

```
/src
  /components      → Subcomponentes de cada sección de la invitación
  /assets          → Imágenes, fuentes y otros recursos estáticos
  /styles          → Estilos globales si los hay
```

Cada sección de la invitación vive en su propio componente dentro de `/components`.

---

## Reglas de código y estilo

### TypeScript
- Usar siempre TypeScript en modo estricto (`strict: true` en `tsconfig.json`)
- No usar `any`. Preferir tipos explícitos, `unknown` con narrowing, o generics
- Tipar siempre las props de los componentes con `interface` o `type`

### Componentes React
- Preferir **functional components con hooks** para lógica nueva
- Los **class components** pueden mantenerse si ya existen, pero no crear nuevos
- Nombrar componentes en **PascalCase**
- Un componente por archivo

### Tailwind CSS
- Usar clases de Tailwind directamente en el JSX
- No mezclar con CSS-in-JS ni estilos inline salvo casos excepcionales
- Mantener consistencia visual entre secciones (colores, tipografía, espaciado)

### ESLint / Prettier
- El código debe pasar ESLint sin warnings ni errores antes de considerarse listo
- Prettier define el formato: no modificar manualmente el estilo de indentación, comillas o punto y coma

### General
- Mantener los componentes pequeños y con una sola responsabilidad
- Preferir composición sobre componentes grandes y monolíticos
- Nombres descriptivos para variables, funciones y componentes

---

## Contexto importante para Claude

- Este es un **proyecto personal** con propósito emocional: la invitación de boda
- Cada subcomponente es una **sección visual** de la invitación (no una ruta separada)
- Al agregar o modificar secciones, respetar la coherencia visual y el tono del resto de la app
- Antes de proponer cambios estructurales grandes, consultarlo primero