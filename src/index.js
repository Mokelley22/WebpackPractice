import "./style.css";
import home from "./pages/home";
import menu from "./pages/menu";
import contact from "./pages/contact";

function createNav() {
  const nav = document.createElement("nav");

  const homeBtn = document.createElement("button");
  homeBtn.textContent = "Home";
  homeBtn.addEventListener("click", () => loadPage(home));

  const menuBtn = document.createElement("button");
  menuBtn.textContent = "Menu";
  menuBtn.addEventListener("click", () => loadPage(menu));

  const contactBtn = document.createElement("button");
  contactBtn.textContent = "Contact";
  contactBtn.addEventListener("click", () => loadPage(contact));

  nav.appendChild(homeBtn);
  nav.appendChild(menuBtn);
  nav.appendChild(contactBtn);

  return nav;
}

function loadPage(pageFunction) {
  const content = document.getElementById("content");
  content.innerHTML = "";
  content.appendChild(pageFunction());
}

function initialize() {
  // FIXED: correct spelling for insertBefore
  document.body.insertBefore(createNav(), document.getElementById("content"));
  loadPage(home);
}

initialize();
