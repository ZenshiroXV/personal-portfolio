
/* PROJECT SEARCH AND FILTER */

// Get project elements
const searchInput = document.getElementById("project-search");
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".portfolio-project");
const noProjects = document.getElementById("no-projects");

let currentFilter = "all";

// Only run project search on the Projects page
if (searchInput) {

    // Filter buttons
    filterButtons.forEach(button => {

        button.addEventListener("click", function() {

            currentFilter = this.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            filterProjects();

        });

    });


    // Search projects
    searchInput.addEventListener("input", function() {

        filterProjects();

    });


    // Filter projects by name and category
    function filterProjects() {

        const searchText = searchInput.value.toLowerCase();

        let visibleProjects = 0;

        projectCards.forEach(card => {

            const heading = card.querySelector("h2");
            const projectName = heading ? heading.textContent.toLowerCase() : "";
            const category = card.dataset.category;

            const matchesSearch = projectName.includes(searchText);

            const matchesFilter =
                currentFilter === "all" || category === currentFilter;

            if (matchesSearch && matchesFilter) {

                card.style.display = "block";
                visibleProjects++;

            } else {

                card.style.display = "none";

            }

        });

        if (noProjects) {
            noProjects.style.display =
                visibleProjects === 0 ? "block" : "none";
        }

    }

}


/* CONTACT FORM VALIDATION */

// Get form elements
const contactForm = document.getElementById("contact-form");

if (contactForm) {

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const subjectError = document.getElementById("subject-error");
    const messageError = document.getElementById("message-error");

    const successMessage = document.getElementById("form-success");


    // Check the form when the user submits it
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get values and remove extra spaces
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        // Reset previous errors
        nameError.textContent = "";
        emailError.textContent = "";
        subjectError.textContent = "";
        messageError.textContent = "";
        successMessage.textContent = "";

        nameInput.classList.remove("input-error");
        emailInput.classList.remove("input-error");
        subjectInput.classList.remove("input-error");
        messageInput.classList.remove("input-error");

        let isValid = true;


        // Validate name
        if (name === "") {

            nameError.textContent = "Please enter your full name.";
            nameInput.classList.add("input-error");
            isValid = false;

        }


        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {

            emailError.textContent = "Please enter your email address.";
            emailInput.classList.add("input-error");
            isValid = false;

        } else if (!emailPattern.test(email)) {

            emailError.textContent = "Please enter a valid email address.";
            emailInput.classList.add("input-error");
            isValid = false;

        }


        // Validate subject
        if (subject === "") {

            subjectError.textContent = "Please enter a subject.";
            subjectInput.classList.add("input-error");
            isValid = false;

        }


        // Validate message
        if (message === "") {

            messageError.textContent = "Please enter a message.";
            messageInput.classList.add("input-error");
            isValid = false;

        }


        // Display result
        if (isValid) {

            successMessage.textContent =
                "Your form has been successfully validated! Thank you for your message.";

            contactForm.reset();

        }

    });

}

