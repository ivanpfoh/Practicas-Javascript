
const botones = document.querySelectorAll(".boton");
const pantalla = document.getElementById("pantalla");


botones.forEach(boton => {
    boton.addEventListener("click", () => {
        switch(boton.innerText){
            case "=":
                try {
                pantalla.value = eval(pantalla.value);
            } catch {
                pantalla.value = "Error";
                setTimeout(function() {
                    pantalla.value = "";
                }, 900);
            };
                break;
            case "C":
                pantalla.value = "";
                break;
            case "←":
                pantalla.value = pantalla.value.slice(0, -1);
                break;
            case ".":
                if (!pantalla.value.includes('.')){
                    pantalla.value += boton.innerText;
                } 
                break;
            default:
                pantalla.value += boton.innerText;
                break;
                ;
            }
    });
});
