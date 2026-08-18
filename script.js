function imageSlider(id, images) {
    let index = 0;
    const image = document.getElementById(id);

    setInterval(() => {
        index++;

        if (index >= images.length) {
            index = 0;
        }

        image.style.opacity = 0;

        setTimeout(() => {
            image.src = images[index];
            image.style.opacity = 1;
        }, 500);

    }, 3000);
}


imageSlider("aboutSlider", [
    "images/1000074499.png",
    "images/1000074499.png",
    "images/1000074499.png"
]);

imageSlider("missionSlider", [
    "images/1000074499.png",
    "images/1000074499.png",
    "images/1000074499.png"
]);

imageSlider("contactSlider", [
    "images/contact1.jpg",
    "images/contact2.jpg",
    "images/contact3.jpg"
]);