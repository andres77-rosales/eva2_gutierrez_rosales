const btnHero = document.getElementById("btnHero");

btnHero.addEventListener("click", () => {

    alert("Bienvenido al nuevo portal de la Municipalidad de Cholchol");

});

const tituloBienvenida = document.getElementById("titulo-bienvenida");

const horaActual = new Date().getHours();

if(horaActual < 12){

    tituloBienvenida.textContent =
    "Buenos días, Bienvenidos a Cholchol";

}else if(horaActual < 20){

    tituloBienvenida.textContent =
    "Buenas tardes, Bienvenidos a Cholchol";

}else{

    tituloBienvenida.textContent =
    "Buenas noches, Bienvenidos a Cholchol";

}

const tarjetasNoticias =
document.querySelectorAll(".noticia-card");

tarjetasNoticias.forEach((card) => {

    card.addEventListener("mouseover", () => {

        card.style.transform = "translateY(-12px)";

    });

    card.addEventListener("mouseout", () => {

        card.style.transform = "translateY(0px)";

    });

});

const botonesNoticias =
document.querySelectorAll(".btnNoticia");

botonesNoticias.forEach((boton) => {

    boton.addEventListener("click", () => {

        alert("Próximamente más información sobre esta noticia.");

    });

});

const formulario =
document.getElementById("formularioContacto");

const nombre =
document.getElementById("nombre");

const correo =
document.getElementById("correo");

const mensaje =
document.getElementById("mensaje");


const errorNombre =
document.getElementById("errorNombre");

const errorCorreo =
document.getElementById("errorCorreo");

const errorMensaje =
document.getElementById("errorMensaje");

const mensajeExito =
document.getElementById("mensajeExito");


nombre.addEventListener("input", () => {

    if(nombre.value.trim() === ""){

        errorNombre.textContent =
        "El nombre es obligatorio";

    }else{

        errorNombre.textContent = "";

    }

});

correo.addEventListener("input", () => {

    if(!correo.value.includes("@")){

        errorCorreo.textContent =
        "Ingrese un correo válido";

    }else{

        errorCorreo.textContent = "";

    }

});

mensaje.addEventListener("input", () => {

    if(mensaje.value.trim() === ""){

        errorMensaje.textContent =
        "El mensaje es obligatorio";

    }else{

        errorMensaje.textContent = "";

    }

});

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    let formularioValido = true;

    mensajeExito.textContent = "";


    if(nombre.value.trim() === ""){

        errorNombre.textContent =
        "Debe ingresar un nombre";

        formularioValido = false;

    }


    if(
        correo.value.trim() === "" ||
        !correo.value.includes("@")
    ){

        errorCorreo.textContent =
        "Ingrese un correo válido";

        formularioValido = false;

    }

    if(mensaje.value.trim() === ""){

        errorMensaje.textContent =
        "Debe ingresar un mensaje";

        formularioValido = false;

    }


    if(formularioValido){

        mensajeExito.textContent =
        "Formulario enviado correctamente.";

        formulario.reset();

    }

});


const contenedorNoticias =
document.getElementById("contenedorNoticias");



const nuevaNoticia = document.createElement("div");

nuevaNoticia.classList.add(
    "col-lg-4",
    "col-md-6"
);

nuevaNoticia.innerHTML = `

<div class="card noticia-card h-100">

    <img src="assets/img/feriadeportiva.webp"
    class="card-img-top"
    alt="Nueva noticia">

    <div class="card-body">

        <h5 class="card-title">
            Talleres Deportivos Gratuitos
        </h5>

        <p class="card-text">
            Nuevos talleres deportivos para jóvenes y adultos de la comuna.
        </p>

        <button class="btn btn-outline-success btnNoticia">
            Leer más
        </button>

    </div>

</div>

`;

contenedorNoticias.appendChild(nuevaNoticia);


const elementosAnimados =
document.querySelectorAll(
    ".info-card, .noticia-card, .servicio-box, .contact-card"
);

const mostrarElementos = () => {

    elementosAnimados.forEach((elemento) => {

        const posicion =
        elemento.getBoundingClientRect().top;

        const pantalla =
        window.innerHeight / 1.2;

        if(posicion < pantalla){

            elemento.classList.add("show");

        }

    });

};

window.addEventListener("scroll", mostrarElementos);

mostrarElementos();