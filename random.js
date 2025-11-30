var images = [
    "image1.gif",
    "image2.gif",
    "image3.gif",
]

const changeImage = () =>{
    var randomIndex = Math.floor(Math.random() * images.length);

    var imageElement = document.getElementById("randomImg");

    imageElement.src = images[randomIndex];
};

changeImage();

const button = document.getElementById("refreshBtn");
button.onclick = changeImage;
