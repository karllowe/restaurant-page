import foodImage from "./images/food.jpg";

const loadHome = (function loadHome(){
    const content = document.querySelector("#content");
    content.textContent = "";

    // build the hero section
    const heroDiv = document.createElement("div");
    heroDiv.setAttribute("id", "hero");

    const heroImg = document.createElement("img");
    heroImg.setAttribute("src", foodImage);
    heroImg.setAttribute("alt", "image of food");

    const heroHeader = document.createElement("h1");
    heroHeader.textContent = "Welcome to my Restaurant!";

    heroDiv.appendChild(heroImg);
    heroDiv.appendChild(heroHeader)

    // build the main paragraph section
    const paraDiv = document.createElement("div");
    paraDiv.classList.add("info");

    const paraHeader = document.createElement("h2");
    paraHeader.textContent = "It's really cool!";

    const paraPara = document.createElement("p");
    paraPara.textContent = "There's loads of cool food. We have steak, peas, beans. Lasane is also pretty good. Why not book to join us?";

    paraDiv.appendChild(paraHeader);
    paraDiv.appendChild(paraPara);

    // add to the body div
    content.appendChild(heroDiv);
    content.appendChild(paraDiv)
});

export { loadHome }