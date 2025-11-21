//capturar botones
const claro = document.getElementById("claro");
const obscuro = document.getElementById("obscuro");

//tema claro
claro.addEventListener("click",function(){
    document.body.style.backgroundColor="white";
    document.querySelector("header").style.backgroundColor="white";
    document.querySelector("h1").style.color="black";
    // Cambiar color de todos los <p>
    document.querySelectorAll("p").forEach(p => {
        p.style.color = "black";
    });
    // Cambiar color de todos los <h2>
    document.querySelectorAll("h2").forEach(h2 => {
        h2.style.color = "#00742f";
    });
    document.getElementById("pie").style.color="white";
});


