const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuToggle.onclick = function() {
    navLinks.classList.toggle('active');
};

// Kisi bhi link par click karte hi menu band ho jaye
document.querySelectorAll('.nav-links a').forEach(link => {
    link.onclick = () => {
        navLinks.classList.remove('active');
    };
});