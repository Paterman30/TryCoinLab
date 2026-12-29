# TryCoinLab

Web de una startup ficticia para practicar con criptomonedas sin dinero real. Proyecto académico de Ingeniería Informática - UFV (Grupo 5, B1).

Este archivo es el Documento de Diseño Detallado (DDD) del proyecto.

## URL pública

- Web: https://paterman30.github.io/TryCoinLab/
- Repositorio: https://github.com/Paterman30/TryCoinLab

## Descripción de la startup

> Pendiente: Pablo Quiralte.

## Diseño del producto

**Qué es.** TryCoinLab es un laboratorio web para practicar con criptomonedas sin dinero real. Tiene un monedero simulado y retos antiestafa.

**Por qué lo elegimos.** En la práctica 1 vimos que quien tiene la clave privada controla las monedas, y que su robo o pérdida no se puede revertir. También concluimos que las criptomonedas no nos parecen hoy la mejor opción para ahorrar. Por eso proponemos aprender, no invertir.

**Problema.** Un principiante que aprende con dinero real puede pagar caro un error.

**Propuesta de valor.** Practicar con fondos ficticios, entender cada error y aprender en español, sin promesas de ganancias.

| Necesidad del usuario | Función | Prioridad |
|---|---|---|
| Practicar sin arriesgar dinero | Saldo ficticio y envío simulado | Alta |
| Reconocer una estafa | Retos de Aceptar o Rechazar | Alta |
| Entender los fallos | Explicación de cada error | Alta |
| Revisar lo que ha hecho | Historial | Media |
| Seguir su progreso | Plan Pro (no incluido en la demo) | Baja |
| Usarlo con una clase | Panel del plan Aulas (no incluido en la demo) | Baja |

Tienen prioridad alta las funciones sin las que el producto no resolvería el problema principal.

## Modelo de negocio

> Pendiente: Jaime Aguilar.

## Sitemap
```mermaid
graph LR
  index["Inicio"]
  index --> product["Producto"]
  index --> lab["Laboratorio"]
  index --> pricing["Planes"]
  index --> startup["Startup"]
  index --> team["Equipo"]
  index --> blog["Blog"]
  index --> partners["Socios"]
  index --> contact["Contacto"]
  index --> faq["Preguntas frecuentes"]
  index --> legal["Información legal"]

  team --> pablo["Pablo Quiralte · CEO"]
  team --> adrian["Adrián Arribas · CTO"]
  team --> pedro["Pedro López · CPO"]
  team --> esteban["Esteban Puga · CMO"]
  team --> jaime["Jaime Aguilar · CFO"]
  team --> daniel["Daniel Paterman · COO y UX/UI"]
```

La navegación tiene tres niveles: Inicio, las secciones y los perfiles. Ocho secciones están en el menú; las preguntas frecuentes y la información legal, en el pie. A los perfiles se entra desde el organigrama de Equipo. `404.html` no aparece porque solo se muestra cuando una dirección no existe.

## Asignación y criterios de roles

> Pendiente: Pablo Quiralte, con un párrafo de cada integrante.

### Daniel Paterman · COO y UX/UI Lead

Mis puntos fuertes son la organización de proyectos y operaciones, el diseño de interfaces y la usabilidad. Además, tengo el título de grado superior en Desarrollo de Aplicaciones Multiplataforma y ya había creado una aplicación web completa como trabajo de fin de ciclo. Por eso coordino el repositorio y la integración, y me encargo de los estilos comunes.

### Pedro López · CPO

Se me da bien organizar el equipo e identificar necesidades, y tengo experiencia entrenando a niños en fútbol. Por eso me encargué de definir las prioridades del producto y de las páginas de producto y preguntas frecuentes.

## Tecnologías y aprendizajes (Adrián Arribas, CTO)

- **HTML:** define el contenido y la estructura de cada página.
- **CSS:** da los colores y el diseño. Usamos una hoja de estilos común para todas las páginas.
- **JavaScript:** hace funcionar el envío simulado, los retos antiestafa y la validación del formulario.
- **Git y GitHub Desktop:** guardan el historial de cambios y permiten trabajar en equipo.
- **GitHub Pages:** publica la web en internet a partir del repositorio.

He aprendido a crear una página, a comprobarla en el navegador y a subir mis cambios con commit y push.

## Decisiones técnicas

- Todo funciona en el navegador: no hay servidor ni base de datos y no se guarda ningún dato.
- En el laboratorio los textos se muestran con `textContent`, para que lo que escribe el usuario no se ejecute como código.
- Los formularios usan `preventDefault` para que la página no se recargue.
- Las rutas son relativas para que funcionen también en GitHub Pages.


### Estructura y diseño (Daniel Paterman)

- **Solo HTML, CSS y JavaScript.** No usamos librerías, para poder entender y explicar todo el código. Lo único externo es la tipografía de Google Fonts.
- **Una hoja de estilos común.** `css/styles.css` guarda los colores en variables: al cambiar uno, cambia en toda la web. Los estilos de una sola página van en su propio archivo, como `css/team.css`.
- **La misma plantilla en todas las páginas.** Así la cabecera, el menú y el pie son iguales.
- **Rutas relativas.** La web funciona igual en el ordenador y en GitHub Pages. La excepción es `404.html`, que usa rutas desde `/TryCoinLab/` porque puede aparecer en cualquier dirección.
- **Nombres de archivo en minúsculas y sin tildes.** GitHub Pages distingue entre mayúsculas y minúsculas.

### Laboratorio y formulario (Adrián Arribas)

El laboratorio (`lab.html` y `lab.js`) permite practicar un envío con 1 moneda ficticia. Comprueba que haya dirección, que la cantidad sea mayor que 0 y que no supere el saldo. Actualiza el saldo, guarda un historial en pantalla y se puede reiniciar.

Incluye 5 retos antiestafa con los botones Aceptar y Rechazar, una explicación de cada respuesta y una puntuación.

El formulario de contacto (`contact.html` y `contact.js`) comprueba nombre, email, motivo, mensaje y privacidad. Muestra un aviso junto a cada error y un mensaje de éxito. Es una demostración: no envía ni guarda datos.

## Selección de socios

> Pendiente: Pablo Quiralte.

## Descripción del trabajo realizado

### Organización

Repartimos las páginas según el rol de cada uno, y cada persona es responsable de sus archivos.

| Persona | Rol | Trabajo |
|---|---|---|
| Daniel Paterman | COO y UX/UI Lead | Repositorio, estilos, menú, organigrama, 404 e integración |
| Pablo Quiralte | CEO | Startup y socios |
| Adrián Arribas | CTO | Laboratorio y contacto |
| Pedro López | CPO | Producto y preguntas frecuentes |
| Esteban Puga | CMO | Inicio, blog y logo |
| Jaime Aguilar | CFO | Planes e información legal |

Además, cada integrante hace su página personal.

### Proceso

1. Diseñamos el sitemap antes de programar.
2. Creamos el repositorio, las carpetas, la licencia y los estilos comunes.
3. Publicamos una portada provisional en GitHub Pages.
4. Creamos una página provisional por sección, para que cada uno trabajara en la suya.
5. Cada integrante completa sus páginas y las sube con commits.
6. Revisamos la web publicada y corregimos los fallos.

### Estructura del repositorio

```text
TryCoinLab/
├── index.html      Página principal
├── 404.html        Página de error
├── README.md       Este documento
├── LICENSE         Licencia MIT (no cubre las fotos)
├── .gitignore      Archivos que Git no sube
├── public/         Páginas secundarias y perfiles
├── css/            Estilos comunes y de algunas páginas
├── js/             Menú y laboratorio
├── images/         Imágenes; las fotos, en images/team/
└── docs/           Documentos descargables
```

## Problemas encontrados y soluciones

### Daniel Paterman

| Problema | Solución |
|---|---|
| En el móvil, el botón del menú quedaba descolocado y la lista se abría a su lado, no debajo. | Añadimos `.cabecera nav { width: 100%; }` para pantallas pequeñas. |
| La portada se publicó antes que las demás páginas, y casi todos los enlaces del menú daban error 404. | Creamos una página provisional por sección con la misma plantilla. |
| Adrián ya había subido `lab.html` cuando iba a añadir la versión provisional, que lo habría sustituido. | Conservamos el suyo, quitamos el provisional y acordamos hacer pull antes de trabajar. |

### Pedro López

| Problema | Solución |
|---|---|
| No distinguía commit y push. | Practiqué con GitHub Desktop. |
| Me costó entender cuándo usar `../`. | Me fijé en la carpeta de cada archivo. |
| Empecé tarde. | Dividí el trabajo en partes y subí cada una al terminarla. |
| Al editar el README, sustituí por error el título de otro apartado. | Lo vi al revisar la web con ayuda de Claude y lo restauré. |

### Adrián Arribas 

| Problema | Solución |
|---|---|
| Al abrir la web desde el Mac, Safari no cargaba los estilos. | Desactivé las restricciones de archivos locales en los ajustes de desarrollador. |
| El pull fallaba porque mi `contact.html` chocaba con una página provisional. | Aparté mi archivo, hice pull y lo volví a colocar encima. |
| La foto se pegó en la carpeta con un nombre incorrecto. | La borré y copié el archivo `adrian.jpg`. |

> Pendiente: el resto del equipo, cada uno con sus problemas reales.

## Conclusiones

### Daniel Paterman

Estoy satisfecho con la base que hemos construido: todas las páginas comparten el mismo diseño, se adaptan al móvil y el laboratorio permite practicar sin arriesgar dinero.

La plantilla y el reparto por archivos nos ayudaron a trabajar sin pisarnos. Lo que peor llevamos fue el tiempo: empezamos tarde y gran parte del contenido se subió en los últimos días. Si lo repitiera, empezaría antes y pondría fechas intermedias para cada persona.

He aprendido que una web puede funcionar en mi ordenador y fallar al publicarla, por ejemplo por una mayúscula en el nombre de un archivo. También he entendido mejor las rutas relativas y cómo Git une el trabajo de varias personas.

### Pedro López

He aprendido a estructurar una página con HTML, a usar rutas relativas y a subir cambios con Git. Como CPO, he aprendido a separar lo que hace la demo de lo que solo es una propuesta.

## Adrián Arribas

Empecé con poco nivel y he conseguido una web que funciona. Lo más útil ha sido entender cómo se conectan HTML, CSS y JavaScript y cómo trabajar en equipo con GitHub.

> Pendiente: todo el equipo.

## Uso de IA

### Daniel Paterman

He usado Claude como apoyo durante todo mi trabajo. Me escribió gran parte del código de mis páginas y encontró el fallo del menú en el móvil. Yo aporté todos los datos, subí los cambios al repositorio, comprobé la evolución de la web con dichos cambios y revisé el código que me pasó para mis páginas. También usé Canva para cambiar el fondo de mi foto de perfil a blanco.

### Pedro López

He usado Claude como apoyo. Me escribió la mayor parte del código y de los textos de mis páginas y de mi parte del README, y me ayudó a revisar la web. Yo aporté mis datos y mi foto, y subí los cambios al repositorio.

### Adrián Arribas 

He usado Claude como apoyo. Me ha ayudado a generar el código del laboratorio, los retos, el formulario y mi página personal, la cuál he probado en el navegador y subido a GitHub, por último me ha ayudado a recortar y enderezar mi foto.

> Pendiente: el resto del equipo.