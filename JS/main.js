const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
    }
    else {
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
    }
});
const links = document.querySelectorAll(".nav-links a");
links.forEach(link => {
    link.addEventListener("click", function () {
        links.forEach(item => {
            item.classList.remove("active");
        });
        this.classList.add("active");
    });
});
const topButton = document.createElement("button");
topButton.innerHTML = "↑";
topButton.className = "top-btn";
document.body.appendChild(topButton);
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topButton.style.display = "block";
    }
    else {
        topButton.style.display = "none";
    }
});
topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const counters = document.querySelectorAll(".stat-card h2");
const speed = 100;
counters.forEach(counter => {
    const updateCounter = () => {
        const target = Number(counter.innerText.replace("+", "").replace(",", ""));
        const count = Number(counter.getAttribute("data-count")) || 0;
        const increment = Math.ceil(target / speed);
        if (count < target) {
            const newCount = count + increment;
            counter.setAttribute("data-count", newCount);
            counter.innerText = newCount + "+";
            setTimeout(updateCounter, 20);
        }
        else {
            counter.innerText = target + "+";
        }
    };
    updateCounter();
});
const cards = document.querySelectorAll(
    ".service-card, .doctor-card, .testimonial-card, .stat-card"
);
function revealCards() {
    cards.forEach(card => {
        const windowHeight = window.innerHeight;
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < windowHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
}
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.8s";
});
window.addEventListener("scroll", revealCards);
revealCards();
const darkButton = document.createElement("button");
darkButton.innerHTML = "🦉";
darkButton.className = "dark-mode-btn";
document.body.appendChild(darkButton);
darkButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    let count = 0;
    const updateCounter = () => {
        const increment = Math.ceil(target / 100);
        if (count < target) {
            count += increment;
            if (count > target) {
                count = target;
            }
            counter.textContent = count + "+";
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target + "+";
        }
    };
    updateCounter();
});