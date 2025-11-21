//capturar imagenes
const imagen = document.getElementById("imagen");

//Evento cuando pasa el mouse
imagen.addEventListener("mouseover",function(){
    imagen.src="ubicacion.jpg"; //cambiar direccion de imagen
})


//Evento cuando no pasa el mouse (mantener imagen)
imagen.addEventListener("mouseout",function(){
    imagen.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYYQ0BDdgYlPN3X9mc6LXqVAl1W9W5Ry2E9g&s"; //cambiar direccion de imagen
})