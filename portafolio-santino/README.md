# Portafolio Web Personal — Santino Valenzuela

Portafolio personal desarrollado con **HTML5, CSS3 y JavaScript puro**, para la materia
Programación (7° año, cpeg_tec_7_prog4), actividad integradora "Portafolio Web Personal Creativo".

## Concepto de diseño

El portafolio está presentado como un **videojuego retro 8-bit por niveles**. Cada sección
del CV es un "mundo" (1-1, 1-2, 1-3...) que se va desbloqueando a medida que scrolleás:

- **HUD fijo** arriba con mundo actual, monedas ganadas y barra de progreso de partida.
- **1-1 Inicio**: pantalla de selección de personaje con tu foto, stats (disciplina, atención
  al cliente, etc.) y un mapa de mundo clickeable para navegar.
- **1-2 Perfil**: diálogo tipo RPG con tu presentación, idiomas y áreas de interés.
- **1-3 Progreso**: formación y experiencia como un "árbol de misiones".
- **1-4 Inventario**: conocimientos técnicos como barras de XP y herramientas como "objetos equipados".
- **1-5 Arena de jefes**: tus proyectos presentados como batallas de jefe, con barra de dificultad.
- **1-6 Jefe final**: un **quiz interactivo real** ("Guardián del CV") con 5 preguntas sobre tu
  perfil. Cada respuesta correcta le baja la vida al jefe con una barra de HP animada; al
  derrotarlo se desbloquea una pantalla de victoria con monedas de bonus. Esta es la única
  sección con lógica de juego real (puntaje, estado, victoria/derrota), no solo animaciones.
- **1-7 Punto de guardado**: formulario de contacto estilo "guardar partida".

Se usa la estética general del género plataformero (pixel art, monedas, bloques, mapas de
nivel) pero con diseño 100% original — sin personajes ni marcas de terceros.

## Estructura

```
portafolio-santino/
├── index.html      # Estructura semántica (header, nav, main, section, article, footer)
├── style.css        # Estilos, Flexbox, Box Model, unidades responsivas, animaciones
├── script.js        # Menú móvil, typewriter, scroll reveal, barras animadas, formulario
└── README.md
```

## Secciones incluidas

- Presentación personal (hero con animación de roles tipo terminal)
- Sobre mí + idiomas (tabla) + áreas de interés
- Currículum: formación académica y experiencia (líneas de tiempo)
- Habilidades: conocimientos técnicos (barras), herramientas (íconos), habilidades blandas
- Proyectos (simulados, ligados al perfil de informática y barbería/emprendimiento)
- Contacto: datos, redes, LinkedIn simulado y formulario validado con JavaScript
- Footer con nombre, curso, año y leyenda solicitada

## Tecnologías / técnicas aplicadas

- HTML semántico, listas, tabla, formulario, enlaces e imágenes/íconos
- CSS: selectores de elemento/clase/ID, pseudoclases (`:hover`, `:focus`), Box Model,
  unidades responsivas (`rem`, `em`, `%`, `vw`), variables CSS
- **Flexbox** en nav, tarjetas de habilidades, grilla de proyectos, contacto
- Diseño responsive con media queries (menú hamburguesa en mobile)
- JavaScript: `IntersectionObserver` para animaciones al hacer scroll, efecto de
  escritura (typewriter), validación de formulario, menú móvil

## Cómo verlo

Abrir `index.html` en el navegador (requiere conexión a internet para cargar las
fuentes de Google Fonts y los íconos de Devicon / Font Awesome vía CDN).

## Personalización pendiente

- Reemplazar el avatar con iniciales por una foto real en la sección hero.
- Actualizar los enlaces de "Repositorio" y "Demo" de cada proyecto.
- Actualizar el email, WhatsApp, LinkedIn e Instagram con los datos reales.

---
Desarrollado por Santino Valenzuela — Programación VI
