---
name: adiez.dev
description: Este portfolio. Blog, experiencia y un chat con IA que responde preguntas sobre mí.
tech: [Astro, TypeScript, LangChain, Gemini, Vercel]
status: en-desarrollo
url: https://adiez.dev/
repo: https://github.com/adiezdev/adiez.dev
featured: true
order: 3
---

Mi web personal: quién soy, dónde he trabajado, lo que construyo por mi cuenta y un blog donde escribo de vez en cuando.

## Modo IA

La parte más curiosa es el [Modo IA](/ai): un chat donde puedes preguntar sobre mí y responde un modelo de Gemini a través de LangChain. El modelo recibe un prompt con mi perfil (experiencia, proyectos, intereses) y solo contesta preguntas sobre eso.

- La pregunta pasa por un endpoint de servidor en Vercel, así la clave de la API nunca llega al navegador.
- Tiene un límite de preguntas por IP para evitar abusos.
- La respuesta llega en Markdown y se limpia con DOMPurify antes de pintarla.

## Stack

- **Astro** para las páginas, casi todas estáticas.
- **Colecciones de contenido** para el blog y para estos proyectos: cada uno es un archivo Markdown.
- **Vercel** para el despliegue y la función del chat.
