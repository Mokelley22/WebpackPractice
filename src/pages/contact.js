export default function contact() {
  const section = document.createElement("section");
  const heading = document.createElement("h1");
  heading.textContent = "Contact Us";
  const paragraph = document.createElement("p");
  paragraph.textContent =
    "Email: castellosfamily@resturant.info | Phone: (123) 456-7890";
  section.appendChild(heading);
  section.appendChild(paragraph);
  return section;
}
