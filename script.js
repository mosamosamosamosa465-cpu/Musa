// JavaScript

// Smooth Scroll Navbar
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// زر الطلب السريع مع Popup
const popup = document.getElementById("popupCTA");
const btn = document.getElementById("orderBtn");
const close = document.querySelector(".popup .close");

btn.addEventListener("click", function(e){
    e.preventDefault();
    popup.style.display = "flex";
});

close.addEventListener("click", function(){
    popup.style.display = "none";
});

window.addEventListener("click", function(e){
    if(e.target == popup){ popup.style.display = "none"; }
});

// إرسال الفورم
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("تم إرسال رسالتك! سنتواصل معك قريبًا.");
});
