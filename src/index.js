import "./styles.css";
import {loadHome} from "./load-home.js";
import {loadMenu} from "./load-menu.js";

loadHome();

const navButtons = document.querySelectorAll("button");
navButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        const buttonTarget = e.target.attributes.id.nodeValue;

        switch (buttonTarget) {
            case "home":
                loadHome();
                break;
            case "menu":
                loadMenu();
                break;
        }
        console.log(buttonTarget)
    })
});

