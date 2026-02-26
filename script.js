// Hamburger Menu
function toggleMenu(){
  document.getElementById("nav-menu").classList.toggle("active");
}

// Scroll Effect Navbar
window.addEventListener("scroll", function(){
  let navbar = document.getElementById("navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Modal
function openModal(){
  document.getElementById("contactModal").style.display = "block";
}

function closeModal(){
  document.getElementById("contactModal").style.display = "none";
}