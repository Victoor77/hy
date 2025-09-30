function typeWriterLoop(element, texts, speed, pause) {
  let textIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const currentText = texts[textIndex];

    if (!deleting && charIndex <= currentText.length) {
      element.innerHTML = currentText.substring(0, charIndex);
      charIndex++;
      setTimeout(type, speed);
    } else if (deleting && charIndex >= 0) {
      element.innerHTML = currentText.substring(0, charIndex);
      charIndex--;
      setTimeout(type, speed / 2);
    } else {
      if (!deleting) {
        deleting = true;
        setTimeout(type, pause);
      } else {
        deleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(type, speed);
      }
    }
  }

  type();
}

function iniciarTypewriter() {
  const titulo = document.getElementById("titulo");

  if (titulo) {
    typeWriterLoop(
      titulo,
      ["Technology", "Design", "Websites"],
      100,
      1500
    );
  }
}

document.addEventListener("DOMContentLoaded", iniciarTypewriter);


// Menu hambúrguer
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector(".navigation ul");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});


// Seleciona todos os links do menu
const navLinks = document.querySelectorAll('.nav-item a');

navLinks.forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault(); // impede o # aparecer na URL

    const targetId = this.getAttribute('data-target');
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
