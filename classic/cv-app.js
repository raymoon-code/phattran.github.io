const printBtn = document.getElementById("printBtn");
const printBtnHero = document.getElementById("printBtnHero");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function triggerPrint() {
  window.print();
}

if (printBtn) printBtn.addEventListener("click", triggerPrint);
if (printBtnHero) printBtnHero.addEventListener("click", triggerPrint);

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
