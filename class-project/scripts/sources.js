// Footer information
const currentYear = document.querySelector("#currentYear");
const lastModified = document.querySelector("#lastModified");

currentYear.textContent = new Date().getFullYear();
lastModified.textContent = document.lastModified;

// Hamburger menu
const hamButton = document.querySelector("#hamburgerMenu");
const navbar = document.querySelector(".navbar");

hamButton.addEventListener("click", () => {
    navbar.classList.toggle("show");
    hamButton.classList.toggle("show");
});

// JSON document location
const sourceURL = "data/sources.json";

// Fetch source information
async function getSources() {
    try {
        const response = await fetch(sourceURL);

        if (!response.ok) {
            throw new Error("Unable to load sources.");
        }

        const data = await response.json();

        displaySources(data.games, "#gameSources");
        displaySources(data.books, "#bookSources");
        displaySources(data.websites, "#webSources");
        displaySources(data.images, "#imageSources");
        displaySources(data.theories, "#theorySources");

    } catch (error) {
        console.error(error);

        document.querySelector("#sourceError").textContent =
            "The sources could not be loaded.";
    }
}

// Generate source cards
function displaySources(sources, selector) {
    const container = document.querySelector(selector);

    container.replaceChildren();

    if (sources.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No sources listed yet.";
        container.appendChild(message);
        return;
    }

    sources.forEach(source => {
        const card = document.createElement("article");
        card.classList.add("sourceCard");

        const title = document.createElement("h3");
        title.textContent = source.title;
        card.appendChild(title);

        if (source.publisher) {
            const publisher = document.createElement("p");
            publisher.textContent =
                `Publisher: ${source.publisher}`;
            card.appendChild(publisher);
        }

        if (source.author) {
            const author = document.createElement("p");
            author.textContent = `Author: ${source.author}`;
            card.appendChild(author);
        }

        if (source.year) {
            const year = document.createElement("p");
            year.textContent = `Year: ${source.year}`;
            card.appendChild(year);
        }

        if (source.description) {
            const description = document.createElement("p");
            description.textContent = source.description;
            card.appendChild(description);
        }

        if (source.relevance) {
            const relevance = document.createElement("p");
            relevance.classList.add("sourceRelevance");
            relevance.textContent =
                `Timeline Relevance: ${source.relevance}`;
            card.appendChild(relevance);
        }

        if (source.url) {
            const link = document.createElement("a");

            link.href = source.url;
            link.textContent = "Visit Source";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.appendChild(link);
        }

        container.appendChild(card);
    });
}

// Load sources when the page opens
getSources();