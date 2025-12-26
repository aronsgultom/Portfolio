// Smooth Scroll
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function(e){
    if(this.hash !== ""){
      e.preventDefault();
      document.querySelector(this.hash).scrollIntoView({
        behavior:"smooth"
      });
    }
  });
});

// Alert
function showMessage(){
  alert("Terima kasih sudah melihat portfolio saya!");
}

// Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if(document.body.classList.contains("light")){
    toggleBtn.textContent = "🌞";
  } else {
    toggleBtn.textContent = "🌙";
  }
});

// Responsive Navbar
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", ()=>{
  navLinks.classList.toggle("show");
});
