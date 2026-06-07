// Contact Form

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        alert("Thank you for contacting FitZone Gym! We will get back to you soon.");

        contactForm.reset();
    });
}


// Active Navbar Link

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }

    });

});


// Scroll To Top Button

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// BMI Calculator

function calculateBMI() {

    const height = document.getElementById("height").value;
    const weight = document.getElementById("weight").value;

    if (!height || !weight) {

        document.getElementById("bmiResult").innerHTML =
            "Please enter both height and weight.";

        return;
    }

    const bmi = weight / ((height / 100) * (height / 100));

    let result = "";

    if (bmi < 18.5) {
        result = "Underweight";
    }
    else if (bmi < 25) {
        result = "Normal Weight";
    }
    else if (bmi < 30) {
        result = "Overweight";
    }
    else {
        result = "Obese";
    }

    document.getElementById("bmiResult").innerHTML =
        `Your BMI is ${bmi.toFixed(1)} (${result})`;

}
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navLinks");

if(menuToggle){

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active-menu");

    });

}