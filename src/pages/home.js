export default function home() {
  const section = document.createElement("section");
  const heading = document.createElement("h1");
  heading.textContent = "Welcome to the family owned Castello's Restaurant!";
  const paragraph = document.createElement("p");
  paragraph.textContent = "With recipies past down for generations!";
  const image = document.createElement("img");
  image.src = "resturant.jpg";
  image.alt = "Inside the restaurant";
  image.style.width = "100%";
  section.appendChild(image);
  section.appendChild(heading);
  section.appendChild(paragraph);
  return section;
}
