// =====================================================
// EVALUACIÓN 2 - Clonar el blog con JavaScript Vanilla
// =====================================================
//
// OBJETIVO:
// Recrear, usando SOLO JavaScript, la misma estructura
// que aparece en "blog-original.html".
//
// REGLAS:
// - No puedes escribir HTML directamente en index.html.
// - Debes usar métodos del DOM: createElement, appendChild,
//   textContent, setAttribute, classList, etc.
// - Puedes apoyarte en innerHTML solo si el profesor lo permite.
//
// PISTAS DE COMANDOS QUE NECESITARÁS:
//   document.getElementById("app")
//   document.createElement("tag")
//   elemento.textContent = "..."
//   elemento.classList.add("clase")
//   elemento.setAttribute("href", "#")
//   padre.appendChild(hijo)
//   elemento.addEventListener("click", funcion)
// =====================================================


// 1) Obtener el contenedor principal donde se montará el blog
const app = document.getElementById("app");
// TODO: verifica con console.log(app) que lo encontraste
console.log("Contenedor raíz encontrado:", app);

// =====================================================
// 2) CREAR EL HEADER DEL BLOG
// =====================================================
// Estructura esperada:
// <header class="blog-header">
//   <h1>Mi Blog de Tecnología</h1>
//   <p class="lema">Aprendiendo JavaScript paso a paso</p>
//   <nav>
//     <ul>
//       <li><a href="#">Inicio</a></li>
//       ... (Artículos, Sobre mí, Contacto)
//     </ul>
//   </nav>
// </header>


function crearHeader() {
    // 1. Crear el elemento <header> con la clase "blog-header"
    const header = document.createElement("header");
    header.classList.add("blog-header");

    // 2. Crear el <h1> con el texto indicado
    const h1 = document.createElement("h1");
    h1.textContent = "Mi Blog de Tecnología";

    // 3. Crear el <p> con la clase "lema"
    const lema = document.createElement("p");
    lema.classList.add("lema");
    lema.textContent = "Aprendiendo JavaScript paso a paso";

    // 4. Crear el <nav>, el <ul> y los ítems del menú
    const nav = document.createElement("nav");
    const ul = document.createElement("ul");
    const items = ["Inicio", "Artículos", "Sobre mí", "Contacto"];

    items.forEach(texto => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.setAttribute("href", "#");
        a.textContent = texto;
        
        li.appendChild(a);
        ul.appendChild(li);
    });

    // 5. Unir todas las piezas siguiendo el orden exacto del archivo
    nav.appendChild(ul);
    header.appendChild(h1);
    header.appendChild(lema);
    header.appendChild(nav);

    // 6. Agregar el header completo al contenedor "app"
    // (Recuerda que "app" ya está definido globalmente al inicio de tu script.js)
    app.appendChild(header);
    console.log("Header creado y montado correctamente.");
}

const posts = [
    {
        titulo: "Introducción a JavaScript",
        fecha: "01/05/2026",
        autor: "Profesor",
        contenido: "JavaScript es el lenguaje más usado en la web. Permite agregar interactividad a las páginas y modificar el HTML en tiempo real."
    },
    {
        titulo: "Manipulación del DOM",
        fecha: "03/05/2026",
        autor: "Profesor",
        contenido: "El DOM (Document Object Model) es la representación del HTML que JavaScript puede modificar usando métodos como getElementById o querySelector."
    },
    {
        titulo: "Eventos en JavaScript",
        fecha: "05/05/2026",
        autor: "Profesor",
        contenido: "Los eventos permiten responder a acciones del usuario, como clics, teclas o envíos de formularios. Se usan con addEventListener."
    }
];

function crearArticulos() {
    console.log(`Iniciando la creación de artículos. Encontrados: ${posts.length}`);

    // 1. Crear el contenedor principal <main class="contenido">
    const main = document.createElement("main");
    main.classList.add("contenido");

    // 2. Crear la sección que agrupará los posts <section class="articulos">
    const sectionArticulos = document.createElement("section");
    sectionArticulos.classList.add("articulos");

    // 3. Recorrer el array "posts" usando forEach
    posts.forEach(post => {
        // Crear el <article> base
        const article = document.createElement("article");
        article.classList.add("post");

        // Crear el <h2> para el título
        const h2 = document.createElement("h2");
        h2.textContent = post.titulo;

        // Crear el <p> para la meta (fecha y autor)
        const pMeta = document.createElement("p");
        pMeta.classList.add("meta");
        // Unimos el texto usando backticks (plantillas literales) para que quede dinámico
        pMeta.textContent = `Publicado el ${post.fecha} por ${post.autor}`;

        // Crear el <p> para el contenido
        const pContenido = document.createElement("p");
        pContenido.textContent = post.contenido;

        // Crear el <button> "Leer más"
        const btnLeer = document.createElement("button");
        btnLeer.classList.add("btn-leer");
        btnLeer.textContent = "Leer más";

        // 4. Agregar el evento click al botón (esto vale 1 punto en tu rúbrica)
        btnLeer.addEventListener("click", () => {
            alert(post.titulo);
        });

        // 5. Meter todos estos elementos dentro del <article>
        article.appendChild(h2);
        article.appendChild(pMeta);
        article.appendChild(pContenido);
        article.appendChild(btnLeer);

        // 6. Meter el <article> listo dentro de la <section>
        sectionArticulos.appendChild(article);
    });

    // 7. Unir la sección y el sidebar al main, y el main al contenedor principal
    main.appendChild(sectionArticulos);
    main.appendChild(crearSidebar());
    app.appendChild(main);
    console.log("Artículos y Sidebar creados y montados en el Main.");
}

function crearSidebar() {
    // 1. Crear el contenedor <aside> y su clase
    const aside = document.createElement("aside");
    aside.classList.add("sidebar");

    // 2. Crear el título <h3>
    const h3 = document.createElement("h3");
    h3.textContent = "Categorías";

    // 3. Crear la lista <ul>
    const ul = document.createElement("ul");
    
    // 4. Arreglo con las categorías
    const categorias = ["HTML", "CSS", "JavaScript", "Frameworks"];

    // 5. Recorrer el arreglo para crear cada <li>
    categorias.forEach(cat => {
        const li = document.createElement("li");
        li.textContent = cat;
        ul.appendChild(li);
    });

    // 6. Armar la estructura del aside
    aside.appendChild(h3);
    aside.appendChild(ul);
    
    console.log("Sidebar generado y listo para ser devuelto.");

    // 7. Devolver el aside armado (¡muy importante!)
    return aside;
}

function crearFooter() {
    // 1. Crear el <footer> y su clase
    const footer = document.createElement("footer");
    footer.classList.add("blog-footer");

    // 2. Crear el párrafo
    const p = document.createElement("p");
    p.textContent = "© 2026 Mi Blog - Evaluación 2";

    // 3. Meter el párrafo en el footer
    footer.appendChild(p);

    // 4. Agregar el footer al contenedor principal "app"
    app.appendChild(footer);
    console.log("Footer creado y montado correctamente.");
}


crearHeader();
crearArticulos(); // Esta función llama a crearSidebar() por dentro
crearFooter();

console.log("Blog generado con JavaScript ✔");