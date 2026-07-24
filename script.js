const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
const year = document.getElementById('year');

if (toggle && links) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('show');
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}

const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach((link) => {
  // console.log(link);
  link.addEventListener('click', () => {
    links?.classList.remove('show');
  });
});

