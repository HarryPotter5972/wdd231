/* ==================================================
   1. FOOTER INFORMATION
   Display the current year and last modification date.
================================================== */

const currentYear = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");

currentYear.textContent = new Date().getFullYear();
lastModified.textContent = document.lastModified;


/* ==================================================
   2. RESPONSIVE NAVIGATION
   Open and close the navigation on small screens.
================================================== */

const hamButton = document.querySelector("#hamburgerMenu");
const navbar = document.querySelector(".navbar");

hamButton.addEventListener("click", () => {
    navbar.classList.toggle("show");
    hamButton.classList.toggle("show");
});


/* ==================================================
   3. FORM ELEMENTS
   Select elements found on the feedback page.
================================================== */

const feedbackForm = document.querySelector("#feedbackForm");
const timestamp = document.querySelector("#timestamp");
const comments = document.querySelector("#comments");
const characterCount = document.querySelector("#characterCount");


/* ==================================================
   4. FEEDBACK FORM FUNCTIONALITY
   Update the character counter and submission timestamp.
================================================== */

// Only execute this code on the feedback form page.
if (feedbackForm) {

    // Update the character counter as the visitor types.
    comments.addEventListener("input", () => {
        characterCount.textContent =
            `${comments.value.length} / 500 characters`;
    });

    // Initialize the character counter.
    characterCount.textContent =
        `${comments.value.length} / 500 characters`;

    // Record the date and time when the form is submitted.
    feedbackForm.addEventListener("submit", () => {
        timestamp.value = new Date().toISOString();
    });
}


/* ==================================================
   5. FORM RESULTS
   Retrieve and display the submitted survey responses.
================================================== */

const submittedData = document.querySelector("#submittedData");

// Create a description-list entry for a submitted value.
function displayResult(label, value) {
    const term = document.createElement("dt");
    const description = document.createElement("dd");

    term.textContent = label;
    description.textContent = value || "Not provided";

    submittedData.append(term, description);
}

// Retrieve the submitted information from the page URL.
function displayFormResults() {
    const formData = new URLSearchParams(window.location.search);

    // Handle visitors who open the results page directly.
    if (!formData.has("displayName")) {
        const message = document.createElement("p");

        message.textContent =
            "No survey responses were found. Please complete the feedback form.";

        submittedData.replaceWith(message);
        return;
    }

    // Retrieve individual form values.
    const displayName = formData.get("displayName");
    const knowledge = formData.get("knowledge");
    const favoriteTimeline = formData.get("favoriteTimeline");
    const agreement = formData.get("agreement");
    const comments = formData.get("comments");
    const timestamp = formData.get("timestamp");

    // Retrieve all selected checkbox values.
    const supportingGames = formData.getAll("supportingGames");

    // Convert the timestamp into a readable date and time.
    let submissionDate = "Not provided";

    if (timestamp) {
        const date = new Date(timestamp);

        if (!Number.isNaN(date.getTime())) {
            submissionDate = date.toLocaleString();
        }
    }

    // Display the submitted information.
    displayResult("Display Name", displayName);

    displayResult("Familiarity with Zelda Lore", knowledge);

    displayResult("Favorite Timeline", favoriteTimeline);

    displayResult("Agreement with the Minish Cap Theory", agreement);

    displayResult(
        "Supporting Games",
        supportingGames.length > 0
            ? supportingGames.join(", ")
            : "None selected"
    );

    displayResult("Additional Feedback", comments);

    displayResult("Submission Date", submissionDate);
}


/* ==================================================
   6. PAGE INITIALIZATION
   Execute the appropriate functionality for each page.
================================================== */

// Only display results on the confirmation page.
if (submittedData) {
    displayFormResults();
}