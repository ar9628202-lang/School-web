// Gallery Images

let galleryImages = document.querySelectorAll(".gallery-poster img");

galleryImages.forEach(function(image) {

    image.onclick = function() {

        let bigImage = document.createElement("div");

        bigImage.className = "image-popup";

        bigImage.innerHTML = `
            <span class="close-popup">&times;</span>
            <img src="${image.src}">
        `;

        document.body.appendChild(bigImage);

        bigImage.querySelector(".close-popup").onclick = function() {
            bigImage.remove();
        };

        bigImage.onclick = function(event) {
            if (event.target === bigImage) {
                bigImage.remove();
            }
        };
    };
});


// Admission Form

let admissionForm = document.getElementById("admissionForm");

if (admissionForm) {

    admissionForm.onsubmit = function(event) {

        event.preventDefault();

        let name = document.getElementById("studentName").value;
        let phone = document.getElementById("phone").value;
        let photo = document.getElementById("studentPhoto").files[0];
        let message = document.getElementById("formMessage");

        if (name == "" || phone == "" || !photo) {
            message.innerHTML = "Please fill all required fields.";
            return;
        }

        message.innerHTML = "Your form has passed validation!";
        message.style.color = "green";

        admissionForm.reset();
    };
}


// Contact Form

let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.onsubmit = function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been received.");

        contactForm.reset();
    };
}


// Mobile Menu

let menuBtn = document.getElementById("menuBtn");
let navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.onclick = function() {

        navLinks.classList.toggle("show");

    };
}
/* Website Page Navigation */

let pageSections = document.querySelectorAll(".page-section");
let navItems = document.querySelectorAll(".nav-links a");

function showPage(pageId) {

    pageSections.forEach(function(section) {
        section.classList.remove("active");
    });

    let selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo(0, 0);
}

// Navbar Links

navItems.forEach(function(link) {

    link.addEventListener("click", function(event) {

        let pageId = link.getAttribute("href").substring(1);

        if (document.getElementById(pageId)) {
            event.preventDefault();
            showPage(pageId);
        }

        if (navLinks) {
            navLinks.classList.remove("show");
        }

    });

});

// Open Home First

showPage("home");
/* Active Navbar Highlight */

navItems.forEach(function(link) {

    link.addEventListener("click", function() {

        navItems.forEach(function(item) {
            item.classList.remove("active-link");
        });

        link.classList.add("active-link");

    });

});


