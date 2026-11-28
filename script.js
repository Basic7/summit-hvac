
// =================================
// CONTACT FORM FUNCTIONALITY
// =================================

// Find the contact form and message area
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

// Find the submit button
const submitButton = contactForm.querySelector('button[type="submit"]');

// Listen for form submissions
contactForm.addEventListener("submit", async function(event) {

    // Prevent the default page redirect
    event.preventDefault();

    // Prevent duplicate submissions
    if (submitButton.disabled) return;

    // Collect the information entered into the form
    const formData = new FormData(contactForm);

    // Show a loading message
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    formStatus.textContent = "Submitting your request...";
    formStatus.style.color = "#123456";

    try {

        // Send the information to Formspree
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        });

        // Check whether Formspree accepted the request
        if (response.ok) {

            formStatus.textContent =
                "Thank you! Your request has been received.";

            formStatus.style.color = "#15803d";

            // Clear the form after successful submission
            contactForm.reset();

        } else {

            formStatus.textContent =
                "Unable to send your request. Please try again.";

            formStatus.style.color = "#b91c1c";

        }

    } catch (error) {

        // Handle network or connection errors
        formStatus.textContent =
            "Unable to confirm submission. Please check your connection.";

        formStatus.style.color = "#b91c1c";

    } finally {

        // Restore the submit button
        submitButton.disabled = false;
        submitButton.textContent = "Send Service Request";

    }

});


// Find the navigation button
const menuToggle = document.getElementById("menu-toggle");

// Find the navigation links
const navLinks = document.getElementById("nav-links");

// Listen for clicks on the menu button
menuToggle.addEventListener("click", function() {

    // Show or hide the navigation links
    navLinks.classList.toggle("active");

    // Update the accessibility state
    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close the menu after someone selects a link
navLinks.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});