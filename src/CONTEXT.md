# 🛠 Source Code Context: Blofyr Landing Page

Este directorio contiene la implementación técnica de la landing page de Blofyr (v1.0 - 2026). El desarrollo sigue un enfoque Vanilla-First para garantizar máximo rendimiento y control total sobre la experiencia de usuario.

## 1. Identidad y Navegación

- Empresa: Blofyr (Software a medida).

- Stack: HTML5 Semántico, CSS3 Custom Properties, Vanilla JS (ES6+), GSAP 3.

- Convenciones: Consulta planning/specs/DESIGN.md para Design Tokens (Sección 2) y Metodología BEM (Sección 11).

- Textos: Consulta planning/specs/content_spec.md para el copy final.

---

## 2. Hero Component Logic (Typewriter)
El editor animado en el Hero debe renderizar el siguiente snippet. Esta lógica reside en src/js/typewriter.js.

Code Snippet
```javascript

const solution = (idea) => {

&#x20; const plan    = analyze(idea);

&#x20; const design  = createDesign(plan);

&#x20; const code    = develop(design);

&#x20; const test    = ensureQuality(code);

&#x20; const deploy  = launch(test);



&#x20; return success(deploy);

};



// Tu idea, nuestro código,
// resultados reales.

```

**Mapeo Técnico de colores:**

Para el syntax highlighting, se deben utilizar las variables definidas en src/css/variables.css:

- Keywords: `const` → `var(--color-code-keyword)` (rojo)

- Funciones: `solution`, `analyze`, `createDesign`, `develop`, `ensureQuality`, `launch`, `success` → `var(--color-code-fn)` (violeta)

- Strings/Parámetros: `(idea)`, `(plan)`, etc → `var(--color-code-string)` (azul)

- Números de línea → `var(--color-text-muted)` (gris)

- Comentarios: `//` → `var(--color-code-comment)` (verde)


---


## 3. Arquitectura de Archivos

El código está organizado para ser modular sin necesidad de un empaquetador (bundler):

- index.html: Punto de entrada único. Carga de GSAP vía CDN.

- src/css/variables.css: Espejo de los tokens definidos en DESIGN.md.

- src/css/components.css: Estilos organizados por bloques BEM.

- src/js/main.js: Inicialización y control de la UI (Navbar, Mobile Menu).

- src/js/animations.js: Orquestación de GSAP y ScrollTrigger.

---

## 4. Estándares de Código

- BEM: Obligatorio para CSS (.block__element--modifier).

- JS: Uso de ES6 modules si el proyecto crece, de lo contrario, scripts organizados por responsabilidad.

- A11y: Respetar prefers-reduced-motion antes de inicializar GSAP (ver DESIGN.md Sección 8).

---

**Nota para agentes de IA:** Antes de proponer cambios en /src, lee siempre AGENTS.md en la raíz para respetar el protocolo de creación de archivos. No modifiques variables.css sin actualizar primero planning/specs/DESIGN.md.
