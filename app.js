const imageList = [
    "img/1.jpeg",
    "img/2.jpeg",
    "img/3.jpeg",
    "img/4.jpeg",
    "img/5.jpeg",
    "img/6.jpeg",
    "img/7.jpeg",
    "img/8.jpeg",
    "img/9.jpeg",
    "img/10.jpeg",
];
const DEFAULT_IMAGE = "img/11.jpeg";

const buttonContainer = document.getElementById("buttonContainer");
const btnShow = document.getElementById("btnShow");

btnShow.addEventListener("click", () => {

    btnShow.remove();

    const btnShuffle = document.createElement("button");
    btnShuffle.textContent = "Maišyti";
    buttonContainer.appendChild(btnShuffle);

    const gallery = document.createElement("div");
    gallery.id = "gallery";
    document.body.appendChild(gallery);

    imageList.forEach(src => {

        const card = document.createElement("div");
        card.className = "photo-card";

        const img = document.createElement("img");
        img.src = src;

        img.addEventListener("dblclick", () => {
            img.src = DEFAULT_IMAGE;
        });

        card.appendChild(img);
        gallery.appendChild(card);
    });

    btnShuffle.addEventListener("click", () => {
        const photos = Array.from(gallery.children);
        gallery.innerHTML = "";

        for (let i = photos.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [photos[i], photos[j]] = [photos[j], photos[i]];
        }

        photos.forEach(p => gallery.appendChild(p));

    });

});
 