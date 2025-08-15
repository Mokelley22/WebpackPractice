export default function Menu() {
  const section = document.createElement("section");
  const heading = document.createElement("h1");
  heading.textContent = "Menu";
  const paragraph = document.createElement("p");
  paragraph.textContent = "Pizza, Pasta, Salad, and more!";
  const menuitems = document.createElement("ul");
  const items = [
    "Margherita Pizza 5.00",
    "Spaghetti Carbonara 7.50",
    "Caesar Salad 2.00",
    "Tiramisu 1.50",
  ];
  items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    menuitems.appendChild(listItem);
  });
  section.appendChild(heading);
  section.appendChild(paragraph);
  section.appendChild(menuitems);
  return section;
}
