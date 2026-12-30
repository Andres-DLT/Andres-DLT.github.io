# Panel del portafolio personal de Andrés

[Ver el panel en español](https://andres-dlt.github.io/?lang=es) · [English](https://andres-dlt.github.io/?lang=en) · [Perfil de GitHub](https://github.com/Andres-DLT) · [English guide](README.en.md)

Aquí se mantiene la portada de **andres-dlt.github.io**. El navegador muestra el título «Laboratorio de Explicaciones Explorables y Repositorios». Si recuerdas el panel como **Nexo** o **Nexus**, este es el repositorio que buscas. Esos nombres sirven como términos de búsqueda.

El catálogo reúne 6 demostraciones destacadas y 16 proyectos adicionales. El [README del perfil](https://github.com/Andres-DLT/Andres-DLT#portfolio) contiene una selección editorial organizada por temas. La web lee su propia lista en [src/i18n.js](src/i18n.js). Crear un repositorio en GitHub no añade una tarjeta automáticamente.

## Cómo funciona el buscador

Prueba [una búsqueda de Tinta](https://andres-dlt.github.io/?lang=es&q=tinta). Al cargar la página, el navegador recupera el idioma y el texto de la URL. El buscador exige que aparezcan todas las palabras y compara los datos de la tarjeta en los dos idiomas, incluidas las tecnologías, sin distinguir mayúsculas ni acentos. Prueba [Yjs Postgres](https://andres-dlt.github.io/?lang=es&q=Yjs%20Postgres) o [paraiso](https://andres-dlt.github.io/?lang=es&q=paraiso). El filtro de categoría se aplica al resultado. Cuando cambias la selección, actualiza la dirección para que puedas compartir esa vista.

El catálogo se mantiene como datos estáticos porque también contiene proyectos con código privado y demos alojadas fuera de GitHub. Esto permite elegir qué mostrar y evita consultar la API de GitHub en cada visita. Al publicar un proyecto nuevo hay que añadir su ficha manualmente.

## Alcance del portafolio

Los 22 proyectos del catálogo incluyen 21 proyectos técnicos y Hafek. El [perfil de GitHub](https://github.com/Andres-DLT/Andres-DLT) y este panel son los otros dos proyectos propios. Se cuentan por separado para evitar que la portada se enlace a sí misma como demostración.

| Quiero cambiar | Dónde editar |
| --- | --- |
| Tarjeta, enlace o traducción | [Catálogos y textos](src/i18n.js) |
| Búsqueda, filtros o idioma | [Lógica de la portada](src/app.js) |
| Vista previa al compartir | [Metadatos](index.html) e [imágenes](assets/) |
| Tabla que aparece en GitHub | [README del perfil](https://github.com/Andres-DLT/Andres-DLT#portfolio) |

## Encontrar y compartir un proyecto

Escribe el nombre del repositorio en el buscador. Para quitar un filtro de categoría, elige **Todos**. Copia la dirección del navegador para conservar el idioma, la categoría y la búsqueda.

| Parámetro | Valores | Ejemplo |
| --- | --- | --- |
| `lang` | `es` o `en` | [Portada en español](https://andres-dlt.github.io/?lang=es) |
| `cat` | `ai`, `systems`, `graphics`, `fullstack` o `all` | [Gráficos](https://andres-dlt.github.io/?lang=es&cat=graphics) |
| `q` | Texto de búsqueda | [Tinta](https://andres-dlt.github.io/?lang=es&q=tinta) |

El tema y el idioma se guardan en el navegador. El parámetro `lang` tiene prioridad sobre el idioma guardado.

## Directorio de proyectos

| Ficha en el panel | Demo | Código o sitio oficial |
| --- | --- | --- |
| [Radiance Sand](https://andres-dlt.github.io/?lang=es&q=radiance-sand) | [Abrir](https://andres-dlt.github.io/radiance-sand/) | [radiance-sand](https://github.com/Andres-DLT/radiance-sand) |
| [Raft Chaos Lab](https://andres-dlt.github.io/?lang=es&q=raft-chaos-lab) | [Abrir](https://andres-dlt.github.io/raft-chaos-lab/) | [raft-chaos-lab](https://github.com/Andres-DLT/raft-chaos-lab) |
| [Vector Atlas 3D](https://andres-dlt.github.io/?lang=es&q=vector-atlas-3d) | [Abrir](https://andres-dlt.github.io/vector-atlas-3d/) | [vector-atlas-3d](https://github.com/Andres-DLT/vector-atlas-3d) |
| [Micro-GPT Caja de Cristal](https://andres-dlt.github.io/?lang=es&q=micro-gpt-cristal) | [Abrir](https://andres-dlt.github.io/micro-gpt-cristal/) | [micro-gpt-cristal](https://github.com/Andres-DLT/micro-gpt-cristal) |
| [Repo Metropolis](https://andres-dlt.github.io/?lang=es&q=repo-metropolis) | [Abrir](https://andres-dlt.github.io/repo-metropolis/) | [repo-metropolis](https://github.com/Andres-DLT/repo-metropolis) |
| [Criaturas Evolutivas](https://andres-dlt.github.io/?lang=es&q=criaturas-evolutivas) | [Abrir](https://andres-dlt.github.io/criaturas-evolutivas/) | [criaturas-evolutivas](https://github.com/Andres-DLT/criaturas-evolutivas) |
| [GPT Tokenizer](https://andres-dlt.github.io/?lang=es&q=gpt-tokenizer) | [Abrir](https://andres-dlt.github.io/gpt-tokenizer/) | [gpt-tokenizer](https://github.com/Andres-DLT/gpt-tokenizer) |
| [Fundamenta RAG](https://andres-dlt.github.io/?lang=es&q=fundamenta-rag) | [Abrir](https://andres-dlt.github.io/fundamenta-rag/) | [fundamenta-rag](https://github.com/Andres-DLT/fundamenta-rag) |
| [Folio RAG](https://andres-dlt.github.io/?lang=es&q=folio-rag) | [Abrir](https://folio-rag-andres-dlt.streamlit.app/) | [folio-rag](https://github.com/Andres-DLT/folio-rag) |
| [EpiGenome](https://andres-dlt.github.io/?lang=es&q=epigenome) | [Abrir](https://andres-dlt.github.io/epigenome/) | [epigenome](https://github.com/Andres-DLT/epigenome) |
| [Carreteras Neuronales](https://andres-dlt.github.io/?lang=es&q=carreteras-neuronales) | [Abrir](https://andres-dlt.github.io/carreteras-neuronales/) | [carreteras-neuronales](https://github.com/Andres-DLT/carreteras-neuronales) |
| [Ave del Paraíso · Sobel](https://andres-dlt.github.io/?lang=es&q=ave-del-paraiso-sobel) | [Abrir](https://andres-dlt.github.io/ave-del-paraiso-sobel/) | [ave-del-paraiso-sobel](https://github.com/Andres-DLT/ave-del-paraiso-sobel) |
| [Aplasta Ciudad](https://andres-dlt.github.io/?lang=es&q=aplasta-ciudad) | [Abrir](https://andres-dlt.github.io/aplasta-ciudad/) | [aplasta-ciudad](https://github.com/Andres-DLT/aplasta-ciudad) |
| [QuantumShield](https://andres-dlt.github.io/?lang=es&q=quantumshield) | [Abrir](https://quantumshield-mu.vercel.app/) | [quantumshield](https://github.com/Andres-DLT/quantumshield) |
| [Tinta](https://andres-dlt.github.io/?lang=es&q=tinta) | [Abrir](https://tinta-docs.vercel.app/demo) | [tinta](https://github.com/Andres-DLT/tinta) |
| [URL Shortener](https://andres-dlt.github.io/?lang=es&q=url-shortener) | [Abrir](https://url-shortener-ya5t.onrender.com) | [url-shortener](https://github.com/Andres-DLT/url-shortener) |
| [TaskFlow](https://andres-dlt.github.io/?lang=es&q=taskflow) | [Abrir](https://taskflow-web-e5dk.onrender.com) | [taskflow](https://github.com/Andres-DLT/taskflow) |
| [Pulso Mercado](https://andres-dlt.github.io/?lang=es&q=pulso-mercado) | [Abrir](https://pulso-mercado.vercel.app) | [pulso-mercado](https://github.com/Andres-DLT/pulso-mercado) |
| [Job Tracker](https://andres-dlt.github.io/?lang=es&q=job-tracker) | [Abrir](https://job-tracker-gilt-chi.vercel.app) | [job-tracker](https://github.com/Andres-DLT/job-tracker) |
| [Hafek](https://andres-dlt.github.io/?lang=es&q=hafek) | [Abrir](https://hafek.web.app/es) | [Sitio de Hafek](https://hafek.web.app/es) |
| [TCTSRK](https://andres-dlt.github.io/?lang=es&q=tctsrk) | [Abrir](https://tctsrk.andresdlt.chatgpt.site) | [tctsrk](https://github.com/Andres-DLT/tctsrk) |
| [Online Store](https://andres-dlt.github.io/?lang=es&q=online-store) | [Abrir](https://online-store-nine-topaz.vercel.app) | [online-store](https://github.com/Andres-DLT/online-store) |

El código de Hafek se mantiene en un repositorio privado. La ficha pública enlaza directamente al sitio en el idioma elegido. La ruta [hafek/](hafek/) redirige al sitio oficial de la consultora tecnológica especializada en integración de inteligencia artificial. Los formularios se mantienen únicamente en Firebase Hosting.

## Ejecutar y verificar

Desde la raíz, con Python 3, inicia un servidor local para cargar los módulos JavaScript.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abre [la portada local](http://127.0.0.1:8000/?lang=es). Busca `tinta`, cambia a inglés y recarga. La búsqueda debe seguir aplicada. Vuelve a mostrar todos los proyectos, alterna el tema y prueba los enlaces de una tarjeta destacada y una normal.

La integración continua ejecuta `npm test` con Node.js 22 en Ubuntu. Puedes ejecutar el mismo comando en PowerShell desde la raíz del repositorio. La auditoría resuelve las rutas locales con `fileURLToPath` y no requiere instalar dependencias adicionales.

## Actualizar el catálogo

1. Edita [src/i18n.js](src/i18n.js). Añade un identificador único a `DEMO_CATALOG` o `REPO_CATALOG`. Revisa la categoría y los enlaces. En la ficha privada de Hafek conserva `privateSource: true` y omite `repoUrl` para que no aparezca un botón de código sin acceso. Para una demo destacada incluye la imagen en [assets/](assets/).
2. Completa el mismo identificador en español e inglés dentro de `demos` o `repos`. Para una destacada revisa también la etiqueta técnica en [src/app.js](src/app.js).
3. Ajusta los recuentos del encabezado, filtros, buscador y pie en ambos idiomas. Revisa [index.html](index.html), los estilos de [css/styles.css](css/styles.css) y los totales de [la auditoría](test/audit.test.mjs).
4. Actualiza este directorio y la tabla del perfil. Añade al README del nuevo proyecto un enlace al panel con `?lang=es&q=identificador`. Comprueba las URL sin sesión iniciada, especialmente si el código es privado.
5. Ejecuta las pruebas y abre los destinos publicados. La auditoría comprueba la estructura y las traducciones, pero no la disponibilidad de los sitios externos.

## Publicación

El [flujo de Pages](.github/workflows/pages.yml) prueba los cambios y publica desde `main` tras superar las pruebas. Empaqueta `index.html`, `css/`, `src/`, `assets/` y `hafek/`. Si añades otra carpeta pública, inclúyela en el empaquetado. El README se consulta en GitHub y queda fuera del sitio.

Si la portada no refleja un cambio, compara la revisión desplegada en [Actions](https://github.com/Andres-DLT/Andres-DLT.github.io/actions/workflows/pages.yml) con la de `main` y abre el enlace filtrado en una ventana privada.
