
async function cargarNoticias() {
    const contenedor = document.getElementById("lista-noticias");

    if (!contenedor) return;

    try {
        const respuesta = await fetch("./noticias.json");

        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        const noticias = await respuesta.json();

        const parametros = new URLSearchParams(window.location.search);
        const idNoticia = parametros.get("noticia");

        contenedor.innerHTML = "";

        // MOSTRAR UN ARTÍCULO COMPLETO
        if (idNoticia) {
            const noticia = noticias.find(n => n.id === idNoticia);

            if (!noticia) {
                contenedor.textContent = "No se encontró esta noticia.";
                return;
            }

            const articulo = document.createElement("article");
            articulo.className = "articulo-completo";

            const titulo = document.createElement("h1");
            titulo.textContent = noticia.title;

            const imagen = document.createElement("img");
            imagen.src = noticia.image;
            imagen.alt = noticia.title;

            const autor = document.createElement("p");
            autor.className = "noticia-info";
            autor.textContent =
                noticia.source?.name || "Ferretería Dávila";

            const contenido = document.createElement("div");
            contenido.className = "articulo-texto";
            contenido.textContent = (noticia.content || noticia.description || "").replace(/\\n/g, "\n");
            
            const volver = document.createElement("a");
            volver.href = "./#noticias";
            volver.className = "boton-volver";
            volver.textContent = "Volver a las noticias";

            articulo.append(titulo, imagen, autor, contenido, volver);
            contenedor.appendChild(articulo);

            return;
        }

        // MOSTRAR LAS TARJETAS DE NOTICIAS
        noticias.forEach(noticia => {
            const articulo = document.createElement("article");
            articulo.className = "noticia";

            articulo.innerHTML = `
                <img src="${noticia.image}" alt="${noticia.title}">

                <div class="noticia-contenido">
                    <h3>${noticia.title}</h3>

                    <p class="noticia-info">
                        ${noticia.source?.name || "Ferretería Dávila"}
                    </p>

                    <p class="noticia-descripcion">
                        ${noticia.description}
                    </p>

                    <a href="./?noticia=${encodeURIComponent(noticia.id)}#noticias">
                        Leer noticia
                    </a>
                </div>
            `;

            contenedor.appendChild(articulo);
        });

    } catch (error) {
        console.error("ERROR:", error);
        contenedor.textContent = "No se pudieron cargar las noticias.";
    }
}

cargarNoticias();
