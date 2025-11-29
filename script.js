// ------------------------
// SKILL ANIMATION
// ------------------------
const skills = document.querySelectorAll(".skill");

function animateSkills() {
    skills.forEach(skill => {
        const bar = skill.querySelector(".bar div");
        const width = skill.getAttribute("data-width");
        bar.style.width = width;
    });
}

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) animateSkills();
});

// ------------------------
// PROJECT CLICK HANDLER
// ------------------------
document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
        window.location.href = card.getAttribute("data-link");
    });
});

// ------------------------
// CANVAS DRAWING
// ------------------------
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
ctx.fillStyle = "blue";
ctx.fillRect(20, 20, 150, 80);

// ------------------------
// IMAGE SLIDER
// ------------------------
let images = ["slide1.jpg", "slide2.jpg", "slide3.jpg"];
let index = 0;

document.getElementById("next").onclick = () => {
    index = (index + 1) % images.length;
    document.getElementById("slide").src = images[index];
};

document.getElementById("prev").onclick = () => {
    index = (index - 1 + images.length) % images.length;
    document.getElementById("slide").src = images[index];
};

// ------------------------
// DARK / LIGHT MODE
// ------------------------
document.getElementById("theme-toggle").onclick = () => {
    document.body.classList.toggle("dark-mode");
};

// ------------------------
// BACK TO TOP BUTTON
// ------------------------
const topBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 400 ? "block" : "none";
});

topBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

// ------------------------
// CONTACT FORM VALIDATION
// ------------------------
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let msgBox = document.getElementById("formMsg");

    if (name === "" || email === "" || message === "") {
        msgBox.style.color = "red";
        msgBox.textContent = "All fields are required!";
        return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("message", message);

    msgBox.style.color = "green";
    msgBox.textContent = "Form submitted! Opening details...";

    setTimeout(() => {
        window.location.href = "form-details.html";
    }, 1200);
});
