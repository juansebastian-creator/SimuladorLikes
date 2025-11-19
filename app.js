
document.getElementById("formPublicacion")
        .addEventListener("submit", crearPublicacion);


function crearPublicacion(event){
    event.preventDefault(); 
    let titulo = document.getElementById("titulo").value;
    let descripcion = document.getElementById("descripcion").value;
    let archivo = document.getElementById("imagen").files[0];
    let imagenURL = URL.createObjectURL(archivo);
    let card = document.createElement("div");
    card.classList.add("publicacion");

    card.innerHTML = `
        <img src="${imagenURL}">
        <h3>${titulo}</h3>
        <p>${descripcion}</p>

        <button class="btn-like">❤️ Like</button>
        <span class="contador">0</span>
    `;

    document.getElementById("contenedor-publicaciones")
            .appendChild(card);

    let botonLike = card.querySelector(".btn-like");
    let contador = card.querySelector(".contador");

    botonLike.addEventListener("click", function(){
        contador.innerText = parseInt(contador.innerText) + 1;
    });


    document.getElementById("formPublicacion").reset();
}
