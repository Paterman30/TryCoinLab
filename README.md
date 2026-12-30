# TryCoinLab

Web de una startup ficticia para practicar con criptomonedas sin dinero real. Proyecto académico de Ingeniería Informática - UFV (Grupo 5, B1).

Este archivo es el Documento de Diseño Detallado (DDD) del proyecto.

## URL pública

- Web: https://paterman30.github.io/TryCoinLab/
- Repositorio: https://github.com/Paterman30/TryCoinLab

## Descripción de la startup

**TryCoinLab** es una startup tecnológica ficticia de ámbito educativo nacida a partir de nuestra investigación sobre criptomonedas en la Práctica 1 de Fundamentos de Ingeniería Informática (UFV, 2026). Bajo el lema **"Equivócate aquí, no con tu dinero"**, ofrecemos un laboratorio web en español para que principiantes, estudiantes y profesores puedan practicar el uso básico de un monedero y entrenar frente a estafas habituales sin arriesgar dinero real.

- **Problema que resuelve:** En las redes blockchain, quien pierde o entrega su clave privada o frase semilla no puede revertir la operación. Sin embargo, la mayoría de usuarios novatos aprenden a base de prueba y error con fondos reales.
- **Propuesta de valor:** Entorno seguro con saldo ficticio, envíos simulados, historial de operaciones y retos interactivos de "Aceptar" o "Rechazar" ante situaciones sospechosas, con explicaciones claras en español y sin promesas de ganancias.
- **Alcance real:** TryCoinLab es un proyecto académico educativo; no vende, custodia ni intercambia criptomonedas, ni ofrece asesoramiento financiero o de inversión.

### Estrategia de marca y captación · Esteban Puga

Nos dirigimos a quienes abren un monedero por primera vez y a estudiantes y profesores que quieren practicar en clase. El lema «Equivócate aquí, no con tu dinero» explica por qué usamos un saldo ficticio. En la portada damos más importancia al botón «Probar el laboratorio» que a «Ver planes» para que cualquiera pueda hacer un primer envío antes de decidir si le interesa la propuesta.

Usamos un tono cercano. En el blog, por ejemplo, antes de explicar qué es una frase semilla, enseñamos un mensaje que exige verificar el monedero en diez minutos. Así el lector puede pensar qué haría si lo recibiera.

Para dar a conocer TryCoinLab proponemos la campaña «¿Aceptarías o rechazarías?». Publicaríamos un vídeo corto en Instagram y TikTok con ese mensaje, daríamos unos segundos para decidir y enlazaríamos al reto del laboratorio. El blog serviría para explicar las señales de engaño. A los profesores les propondríamos que cada alumno votase antes de comparar los motivos de su respuesta con los de sus compañeros.

Para evaluar la campaña mediríamos qué porcentaje de visitantes que llegan desde el vídeo pulsa «Probar el laboratorio». Si pocos lo hacen, probaríamos a mostrar el reto al principio de la portada y compararíamos los resultados. Es una propuesta para el futuro. La demo no registra visitas ni clics.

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

TryCoinLab seguiría un modelo **freemium**: una versión básica gratuita y dos planes de pago. No cobra comisiones porque no compra, vende ni guarda criptomonedas.

| Plan | Precio | Incluye |
|---|---|---|
| Básico | 0 € | Simulador y 5 retos |
| Pro | 4,99 €/mes | Todos los retos y seguimiento del progreso |
| Aulas | 199 €/año | Hasta 30 alumnos y panel del profesor |

Los planes son ficticios y la demo solo incluye el Básico.

**Costes del primer año (1.117,92 €):** dominio 16,32 €, correo 81,60 €, alojamiento 120 €, publicidad 600 € y asesoría 300 €. Los tres últimos son hipótesis. No incluye sueldos, impuestos sobre beneficios ni constitución de la empresa.

**Ingresos (escenario prudente, 778,35 €):** una media de 10 suscriptores Pro durante 12 meses y 2 centros Aulas, descontando el 21 % de IVA y la comisión de Stripe (1,5 % + 0,25 €). El primer año tendría pérdidas de 339,57 €.

**Sostenibilidad:** con 2 centros, los ingresos cubrirían los costes con una media de 18 suscriptores Pro. La estrategia es priorizar Aulas, controlar la publicidad y no asumir sueldos hasta tener ingresos estables.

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

### Jaime Aguilar · CFO

Me interesa la parte económica y llevar un buen control de las cuentas. Me considero responsable, constante y organizado. Por eso me encargo de los costes, los ingresos y la sostenibilidad, y de las páginas de planes e información legal.

### Pablo Quiralte · CEO

Asume la visión global de la startup, la definición de la misión, visión, objetivos e historia (`startup.html`), el análisis de referentes del sector (`partners.html`) y la coordinación general del proyecto. Destaca por su capacidad de organización, enfoque estratégico y base técnica en programación (C y Java) para conectar la parte de negocio con la tecnológica.

### Adrián Arribas · CTO

Encargado de la lógica interactiva en JavaScript y las funcionalidades clave de la aplicación: el simulador y los retos del laboratorio (`lab.html`, `js/lab.js`) y la validación del formulario de contacto (`contact.html`, `js/contact.js`). Asume el rol técnico por su facilidad para programar lógica en cliente y resolver problemas de implementación.

### Daniel Paterman · COO y UX/UI Lead

Mis puntos fuertes son la organización de proyectos y operaciones, el diseño de interfaces y la usabilidad. Además, tengo el título de grado superior en Desarrollo de Aplicaciones Multiplataforma y ya había creado una aplicación web completa como trabajo de fin de ciclo. Por eso coordino el repositorio y la integración, y me encargo de los estilos comunes.

### Pedro López · CPO

Se me da bien organizar el equipo e identificar necesidades, y tengo experiencia entrenando a niños en fútbol. Por eso me encargué de definir las prioridades del producto y de las páginas de producto y preguntas frecuentes.

### Esteban Puga · CMO

Elegí marketing porque creo que puedo ayudar a que más gente conozca el proyecto. En atención al cliente y ventas he tenido que adaptar mis explicaciones a personas con dudas distintas. Esa experiencia me sirve para presentar el producto en la portada y para escribir sobre criptomonedas pensando en alguien que empieza de cero.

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

### Portada, blog e identidad visual · Esteban Puga

En Inicio se reutilizan el menú, el pie, las tarjetas y los botones del equipo. Los estilos de la cadena de bloques están en `css/inicio.css` para que solo afecten a la portada. Las etiquetas `details` y `summary` permiten pensar la respuesta antes de desplegar la explicación sin añadir más JavaScript.

Cada artículo incluye fecha, fuente y un enlace al perfil de su autor. El logotipo original de TryCoinLab está en `images/logo.svg`. El matraz representa el laboratorio y la moneda naranja recuerda el bloque alterado de Inicio. Al ser un dibujo vectorial, se ve nítido a cualquier tamaño, también en la pestaña del navegador.

## Selección de socios

Para la sección de socios y ecosistema (`public/partners.html`) se han seleccionado cuatro empresas reales y referentes del sector cripto, aclarando explícitamente que **no existe acuerdo comercial ni patrocinio** y sin utilizar sus logotipos:

- **Ledger (`ledger.com`):** Fabricante de monederos físicos (*hardware wallets*). Se relaciona directamente con uno de los pilares de nuestra Práctica 1 y de TryCoinLab: la custodia segura de la clave privada fuera de internet. Aporta al ecosistema el referente práctico de cómo se protegen los fondos reales.
- **Bit2Me (`bit2me.com`):** Empresa española de servicios de criptoactivos y formación en español. Resulta clave por su cercanía al mercado nacional y por ejemplificar el funcionamiento de plataformas dentro del marco regulatorio europeo (Reglamento MiCA).
- **Coinbase (`coinbase.com`):** Una de las mayores plataformas internacionales de intercambio (*exchange*). Su presencia permite contrastar el modelo de intermediación frente a la autocustodia y contextualizar el acceso habitual de los principiantes al sector.
- **Chainalysis (`chainalysis.com`):** Empresa especializada en análisis forense de blockchain y detección de fraudes. Aporta rigor técnico a nuestros retos antiestafa y refuerza la idea, estudiada en la Práctica 1, de que las transacciones en blockchain son seudónimas, públicas y trazables.

## Descripción del trabajo realizado

### Organización

Repartimos las páginas según el rol de cada uno, y cada persona es responsable de sus archivos.

| Persona | Rol | Trabajo |
|---|---|---|
| Daniel Paterman | COO y UX/UI Lead | Repositorio, estilos, menú, organigrama, 404 e integración |
| Pablo Quiralte | CEO | Startup y socios |
| Adrián Arribas | CTO | Laboratorio y contacto |
| Pedro López | CPO | Producto y preguntas frecuentes |
| Esteban Puga | CMO | Portada y sus estilos, blog, logotipo, perfil personal y estrategia de marca |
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
├── js/             Menú, laboratorio y formulario de contacto
├── images/         Imágenes; las fotos, en images/team/
└── docs/           Reservada para documentos (ahora vacía)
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

### Esteban Puga

| Problema | Solución |
|---|---|
| Al abrir el blog directamente en Safari veía el texto y los enlaces sobre fondo blanco. | Comprobé la ruta de la hoja de estilos y abrí el proyecto con un servidor local desde la carpeta principal. Así pude ver las tarjetas y el diseño del equipo. |
| Al buscar el proyecto en el Mac encontré varias carpetas con el mismo nombre. | Identifiqué la que contenía el repositorio de TryCoinLab y su archivo `index.html`. |

### Jaime Aguilar

| Problema | Solución |
|---|---|
| Empecé tarde y tuve que hacer mi parte muy cerca de la entrega. | La dividí en pasos y subí cada página con su propio commit. |
| No entendía cómo añadir mi parte al README sin cambiar la de mis compañeros. | Con ayuda de mis compañeros, partí de la última versión, hice pull y sustituí el archivo. |

### Pablo Quiralte

| Problema encontrado | Solución adoptada |
|---|---|
| **Rutas relativas desde la carpeta `public/`:** Al estar mis páginas dentro de una subcarpeta, era fácil equivocarse al enlazar hojas de estilo, scripts, imágenes o la página de inicio. | Utilizar `../` siempre que el recurso esté en la raíz o en otra carpeta (`../css/styles.css`, `../images/team/pablo.jpg`, `../index.html`) y rutas directas (`team.html`, `partners.html`) para páginas dentro de `public/`, comprobando cada enlace en el navegador. |
| **Posibles conflictos al editar `README.md`:** Al ser un archivo compartido por los seis integrantes del grupo, editarlo a la vez podía generar conflictos en Git. | Hacer `Fetch origin` y `Pull origin` en GitHub Desktop justo antes de editar, modificar únicamente los apartados asignados al CEO y realizar `Commit` y `Push` inmediatamente después. |
| **Coherencia visual sin modificar el CSS global:** Había que estructurar contenidos distintos (empresa, socios y currículum) manteniendo el mismo estilo que el resto de la web. | Reutilizar las clases definidas por el UX/UI Lead en `css/styles.css` (`rejilla`, `tarjeta`, `alerta`, `etiqueta`, `foto`, `boton`) y respetar intacta la plantilla de cabecera y pie de página. |
| **Presentación de empresas reales en `partners.html`:** Era necesario incluir cuatro referentes reales del sector sin dar a entender que existe patrocinio ni usar marcas registradas. | Verificar manualmente la web oficial de cada empresa, abrir los enlaces en pestaña nueva con `target="_blank" rel="noopener"`, omitir sus logotipos y añadir un aviso visible con la clase `alerta` indicando que no existe acuerdo comercial. |

## Conclusiones

### Daniel Paterman

Estoy satisfecho con la base que hemos construido: todas las páginas comparten el mismo diseño, se adaptan al móvil y el laboratorio permite practicar sin arriesgar dinero.

La plantilla y el reparto por archivos nos ayudaron a trabajar sin pisarnos. Lo que peor llevamos fue el tiempo: empezamos tarde y gran parte del contenido se subió en los últimos días. Si lo repitiera, empezaría antes y pondría fechas intermedias para cada persona.

He aprendido que una web puede funcionar en mi ordenador y fallar al publicarla, por ejemplo por una mayúscula en el nombre de un archivo. También he entendido mejor las rutas relativas y cómo Git une el trabajo de varias personas.

### Pedro López

He aprendido a estructurar una página con HTML, a usar rutas relativas y a subir cambios con Git. Como CPO, he aprendido a separar lo que hace la demo de lo que solo es una propuesta.

### Esteban Puga

Al preparar la portada me pareció más útil proponer un envío de 0,25 monedas y comprobar el saldo que limitarme a decir que el simulador era fácil de usar. Para que el ejemplo tuviera sentido, había que comprobar con qué saldo empezaba el laboratorio de Adrián.

Lo del blog me ayudó a distinguir el contenido HTML de los estilos CSS. Podía leer los tres artículos aunque faltara todo el diseño. Si repitiéramos la práctica, pediría a alguien que no conociera el proyecto que intentara completar un reto sin ayuda para ver en qué paso se pierde.

### Jaime Aguilar

He hecho las páginas de planes e información legal y mi página personal. Como CFO, he visto que un proyecto necesita calcular costes e ingresos antes de poner precios, y que es normal tener pérdidas el primer año. También he practicado cómo subir cambios a un repositorio compartido con commit, push y pull. Si repitiera la práctica, empezaría antes para entender mejor cada paso.

### Adrián Arribas

Empecé con poco nivel y he conseguido una web que funciona. Lo más útil ha sido entender cómo se conectan HTML, CSS y JavaScript y cómo trabajar en equipo con GitHub.

### Pablo Quiralte

El desarrollo de TryCoinLab nos ha permitido convertir un trabajo teórico sobre criptomonedas en una propuesta digital realista, estructurada y orientada a un problema real de seguridad para principiantes. A nivel técnico, trabajar con HTML, CSS, rutas relativas y un flujo colaborativo en Git y GitHub Pages nos ha acercado a cómo opera un equipo de desarrollo profesional, donde la organización, el respeto a la arquitectura común y el control de versiones son tan importantes como el código individual.

## Uso de IA

### Daniel Paterman

He usado Claude como apoyo durante todo mi trabajo. Me escribió gran parte del código de mis páginas y encontró el fallo del menú en el móvil. Yo aporté todos los datos, subí los cambios al repositorio, comprobé la evolución de la web con dichos cambios y revisé el código que me pasó para mis páginas. También usé Canva para cambiar el fondo de mi foto de perfil a blanco.

### Pedro López

He usado Claude como apoyo. Me escribió la mayor parte del código y de los textos de mis páginas y de mi parte del README, y me ayudó a revisar la web. Yo aporté mis datos y mi foto, y subí los cambios al repositorio.

### Adrián Arribas 

He usado Claude como apoyo. Me ha ayudado a generar el código del laboratorio, los retos, el formulario y mi página personal, la cuál he probado en el navegador y subido a GitHub, por último me ha ayudado a recortar y enderezar mi foto.

### Esteban Puga

Utilicé ChatGPT para generar el código de la portada y sus estilos, el blog, el logotipo y mi perfil, y para redactar mi parte del README. También me ayudó a consultar fuentes, probar las páginas y realizar las subidas desde GitHub Desktop. Yo aporté mis datos y la razón por la que elegí marketing, incorporé el contenido del blog y comprobé cómo se veía en el navegador. Aporté una foto mía para el perfil y utilicé IA para poner el fondo blanco. La imagen se recortó y se comprimió en formato JPEG para la web.

### Jaime Aguilar

Me he apoyado en Claude para generar el código y los textos de mis páginas. Y de mi parte del README, buscó precios para los costes e hizo los cálculos. Yo aporté mis datos y mi foto, explicando el por qué de mi elección como CFO y mis intereses, y subí los cambios al repositorio.

### Pablo Quiralte

He usado Gemini como apoyo durante todo mi trabajo. Me escribió gran parte del código de mis páginas (`startup.html`, `partners.html` y `team-pablo.html`) y me ayudó a redactar mis apartados del `README.md`. Yo aporté todos mis datos personales y del proyecto, comprobé las webs de las empresas del ecosistema, subí los cambios al repositorio desde GitHub Desktop, verifiqué cómo quedaban las páginas en el navegador y revisé todo el código antes de publicarlo.