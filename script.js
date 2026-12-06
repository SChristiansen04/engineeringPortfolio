// Small interactions: project filters, mobile navigation, and the OpenSim angle selector.
const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.hidden = selected !== "all" && !categories.includes(selected);
    });
  });
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// This controls a schematic only. It deliberately does not invent biomechanical results.
const angleSlider = document.getElementById("angleSlider");
const angleValue = document.getElementById("angleValue");
const demoAngleText = document.getElementById("demoAngleText");
const footGroup = document.getElementById("footGroup");
const angles = [-20, -10, 0, 10, 20];

function updateAngleDemo() {
  const angle = angles[Number(angleSlider.value)];
  angleValue.textContent = `${angle > 0 ? "+" : ""}${angle}°`;
  demoAngleText.textContent = `${angle > 0 ? "+" : ""}${angle}° CONDITION`;
  footGroup.setAttribute("transform", `rotate(${angle * 0.7} 150 125)`);
}
angleSlider.addEventListener("input", updateAngleDemo);
updateAngleDemo();
