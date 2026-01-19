const loadMenu = (function loadMenu() {
    const content = document.querySelector("#content");
    content.textContent = "";

    const menuDiv = document.createElement("div");
    menuDiv.classList.add("menuDiv");

    const menuHeader = document.createElement("h2");
    menuHeader.textContent = "We're currently serving the below items:"

    const menuList = document.createElement("ul");
    menuList.classList.add("menuList");

    const menuItems = ["Steak", "Chips", "Lasagne"];
    menuItems.forEach((item) => {
        const menuItem = document.createElement("li");
        menuItem.classList.add("menuItem");
        menuItem.textContent = item;
        menuList.appendChild(menuItem);
    });


    content.appendChild(menuDiv);
    content.appendChild(menuHeader);
    content.appendChild(menuList);
});

export {loadMenu}