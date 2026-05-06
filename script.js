let imagens = [
    "img/img1.jpg",
    "img/img2.jpg",
    "img/img3.jpg",
    "img/img4.jpg",
    "img/img5.jpg",
    "img/img6.jpg"
];

let index = 0;

function trocarImagem() {
    index++;
    if (index >= imagens.length) {
        index = 0;
    }

    document.getElementById("slide").src = imagens[index];
}

setInterval(trocarImagem, 3000);