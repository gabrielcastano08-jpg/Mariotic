const mario = document.getElementById("mario");
var posicionX = 300;
var posicionY = 0;
var saltando = false;

document.addEventListener("keydown", (event) => {
    switch (event.key) {
        case "ArrowLeft":
            posicionX = posicionX - 10;
            break;

        case "ArrowRight":
            posicionX = posicionX + 10;
            break;

        case "ArrowUp":
            if (!saltando) {
                saltar();
            }
            break;
    }

    mario.style.left = posicionX + "px";
});

function saltar() {
    saltando = true;
    let altura = 0;

    let subir = setInterval(() => {
        if (altura >= 100) {
            clearInterval(subir);

            let bajar = setInterval(() => {
                if (altura <= 0) {
                    clearInterval(bajar);
                    saltando = false;
                } else {
                    altura -= 5;
                    mario.style.bottom = altura + "px";
                }
            }, 20);

        } else {
            altura += 5;
            mario.style.bottom = altura + "px";
        }
    }, 20);
}