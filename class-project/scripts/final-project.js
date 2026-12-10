
/* ==================================================
   1. DOM ELEMENTS
   Select the HTML elements used throughout the website.
================================================== */

// Footer elements
const currentYear = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");

// Statistics modal elements
const openStatistics = document.querySelector("#openStatistics");
const timelineDialog = document.querySelector("#timelineStatistics");
const closeStatistics = document.querySelector("#closeTimelineStatistics");

// Timeline navigation and content containers
const unifiedContainer = document.querySelector("#unifiedTimeline");
const timelineSplit = document.querySelector("#timelineSplits");
const downfall = document.querySelector("#downfallTimeline");
const success = document.querySelector("#successTimeline");

// Statistics display elements
const successClicksNumber = document.querySelector(".numDisplayAll");
const downfallClicksNumber = document.querySelector(".numDisplayDownfall");
const childClicksNumber = document.querySelector(".numDisplayChild");
const adultClicksNumber = document.querySelector(".numDisplayAdult");

// Hamburger button
const hamButton = document.querySelector("#hamburgerMenu");
const navbar = document.querySelector(".navbar");
hamButton.addEventListener("click", () => {
    navbar.classList.toggle("show");
    hamButton.classList.toggle("show");
})


/* ==================================================
   2. FOOTER INFORMATION
   Display the current year and last modification date.
================================================== */

currentYear.textContent = new Date().getFullYear();
lastModified.textContent = document.lastModified;


/* ==================================================
   3. TIMELINE STATISTICS
   Retrieve, update, and save timeline click counters
   using localStorage.
================================================== */

// Retrieve previously saved click counters.
// Number(null) returns 0 for first-time visitors.
let numClickSuccess = Number(localStorage.getItem("clicking-success"));
let numClickDownfall = Number(localStorage.getItem("clicking-downfall"));
let numClickChild = Number(localStorage.getItem("clicking-child"));
let numClickAdult = Number(localStorage.getItem("clicking-adult"));

// Save the counters and update the statistics display.
function updateStatistics() {
    localStorage.setItem("clicking-success", numClickSuccess);
    localStorage.setItem("clicking-downfall", numClickDownfall);
    localStorage.setItem("clicking-child", numClickChild);
    localStorage.setItem("clicking-adult", numClickAdult);

    successClicksNumber.textContent =
        `Number Success was clicked: ${numClickSuccess}`;

    downfallClicksNumber.textContent =
        `Number Downfall Timeline was clicked: ${numClickDownfall}`;

    childClicksNumber.textContent =
        `Number Child Timeline was clicked: ${numClickChild}`;

    adultClicksNumber.textContent =
        `Number Adult Timeline was clicked: ${numClickAdult}`;
}


/* ==================================================
   4. STATISTICS MODAL
   Open and close the statistics dialog.
================================================== */

// Open the modal without increasing any timeline counters.
openStatistics.addEventListener("click", () => {
    updateStatistics();
    timelineDialog.showModal();
});

// Close the statistics modal.
closeStatistics.addEventListener("click", () => {
    timelineDialog.close();
});


/* ==================================================
   5. JSON DATA RETRIEVAL
   Retrieve historical events from the JSON document.
================================================== */

// Store the JSON data so it does not need to be
// downloaded again every time a timeline is selected.
let timelineData;

// Fetch and store the JSON data.
async function getData() {
    if (!timelineData) {
        const response = await fetch("./data/data.json");

        // Check whether the request was successful.
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        timelineData = await response.json();
    }

    return timelineData;
}

// Retrieve and display the unified timeline.
async function getDataUnified() {
    try {
        const data = await getData();

        displayTimeline(
            data.unifiedHistoricalEvents,
            unifiedContainer
        );
    } catch (error) {
        console.error("Error loading unified timeline:", error);
    }
}

// Retrieve events belonging to a selected timeline.
async function getSplitData(timelineName) {
    const data = await getData();

    return data.splitHistoricalEvents.filter(
        historicalEvent =>
            historicalEvent.timeline.includes(timelineName)
    );
}


/* ==================================================
   6. TIMELINE CONTENT GENERATION
   Create and display historical event sections.
================================================== */

// Create an HTML section for an individual historical event.
function createEventSection(historicalEvent) {
    const eventSection = document.createElement("section");
    const heading = document.createElement("h2");
    const body = document.createElement("p");
    const img = document.createElement("img");
    const sources = document.createElement("p");

    // Assign information from the JSON object.
    heading.textContent = historicalEvent.eventorGame;
    body.innerHTML = historicalEvent.body;
    sources.innerHTML = `Data sourced from: ${historicalEvent.sourcesWhereReferenced}`;

    img.src = historicalEvent.imgUrl;
    img.alt = `Image concerning ${historicalEvent.sourcesWhereReferenced}.`;
    img.loading = "lazy";

    // Add the elements to the historical event section.
    eventSection.append(heading, body, img, sources);

    return eventSection;
}

// Clear a container and display its selected timeline events.
function displayTimeline(events, container) {
    container.innerHTML = "";

    events.forEach((historicalEvent) => {
        const section = createEventSection(historicalEvent);
        container.appendChild(section);
    });
}

// Create the navigation for the split following Ocarina of Time.
function createOcarinaSplit() {
    const adultChild = document.createElement("nav");
    adultChild.className = "split";

    // Create the Child and Adult Timeline navigation links.
    adultChild.innerHTML = `
        <ul>
            <li>
                <a href="#" id="childTimeline">Child Timeline</a>
            </li>
            <li>
                <a href="#" id="adultTimeline">Adult Timeline</a>
            </li>
        </ul>
    `;

    // Create the container for the selected post-Ocarina timeline.
    const ocarinaSplit = document.createElement("div");
    ocarinaSplit.id = "postOcarina";

    // Append the navigation and container after Ocarina of Time.
    timelineSplit.append(adultChild, ocarinaSplit);

    // Select the newly created navigation links.
    const child = adultChild.querySelector("#childTimeline");
    const adult = adultChild.querySelector("#adultTimeline");

    // Open the Child Timeline.
    child.addEventListener("click", async (event) => {
        event.preventDefault();

        try {
            const events = await getSplitData("Child");
            displayTimeline(events, ocarinaSplit);

            numClickChild++;
            updateStatistics();
        } catch (error) {
            console.error("Error loading Child Timeline:", error);
        }
    });

    // Open the Adult Timeline.
    adult.addEventListener("click", async (event) => {
        event.preventDefault();

        try {
            const events = await getSplitData("Adult");
            displayTimeline(events, ocarinaSplit);

            numClickAdult++;
            updateStatistics();
        } catch (error) {
            console.error("Error loading Adult Timeline:", error);
        }
    });
}


/* ==================================================
   7. TIMELINE NAVIGATION
   Handle the timeline split following The Minish Cap.
================================================== */

// Open the Downfall Timeline.
downfall.addEventListener("click", async (event) => {
    event.preventDefault();

    try {
        const events = await getSplitData("Downfall");
        displayTimeline(events, timelineSplit);

        numClickDownfall++;
        updateStatistics();
    } catch (error) {
        console.error("Error loading Downfall Timeline:", error);
    }
});

// Open the Success Timeline.
success.addEventListener("click", async (event) => {
    event.preventDefault();

    try {
        const events = await getSplitData("Success");

        // Display Ocarina of Time before creating its timeline split.
        displayTimeline(events, timelineSplit);

        // Add the Child and Adult Timeline navigation.
        createOcarinaSplit();

        numClickSuccess++;
        updateStatistics();
    } catch (error) {
        console.error("Error loading Success Timeline:", error);
    }
});


/* ==================================================
   8. WEBSITE INITIALIZATION
   Execute these functions when the page first loads.
================================================== */

// Display previously saved statistics.
updateStatistics();

// Load the unified timeline.
getDataUnified();
