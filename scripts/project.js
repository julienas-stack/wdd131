"use strict";

const opportunities = [
    {
        id: "daad-database",
        title: "DAAD Scholarship Database",
        country: "Germany",
        type: "Directory",
        summary: "Search scholarships and funding programmes for study and research.",
        description: "The DAAD database includes scholarship programmes offered by DAAD and selected funding organisations. Use its search tools to find programmes relevant to your country of origin, study level, subject, and purpose.",
        location: "Germany and international programmes",
        deadline: "Varies by programme",
        funding: "Varies by programme",
        url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/"
    },
    {
        id: "ccp-programme",
        title: "CrossCulture Programme",
        country: "Germany",
        type: "Fellowship",
        summary: "A fellowship programme connecting professionals and civil society organisations.",
        description: "The CrossCulture Programme is run by the Institut für Auslandsbeziehungen (ifa). Check the official programme page for the current call, participating countries, eligibility rules, funding details, and application dates.",
        location: "Germany and participating countries",
        deadline: "Check the official programme page",
        funding: "Check the official programme page",
        url: "https://www.ifa.de/en/funding/crossculture-programme/"
    },
    {
        id: "european-youth-portal",
        title: "European Youth Portal",
        country: "Europe",
        type: "Directory",
        summary: "Explore information and opportunities for young people across Europe.",
        description: "The European Youth Portal shares information about European initiatives, participation, and opportunities. Visit the portal to check individual programme details and current calls.",
        location: "Europe",
        deadline: "Varies by opportunity",
        funding: "Varies by opportunity",
        url: "https://youth.europa.eu/home_en"
    }
];

function getElement(id) {
    return document.getElementById(id);
}

function setupNavigation() {
    const menuButton = getElement("menu-toggle");
    const navigation = getElement("primary-navigation");

    if (!menuButton || !navigation) {
        return;
    }

    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });
}

function updateCopyrightYear() {
    const yearElement = getElement("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

function createOpportunityCard(opportunity) {
    const card = document.createElement("article");
    card.className = "opportunity-card";

    const meta = document.createElement("p");
    meta.className = "opportunity-card-meta";
    meta.textContent = `${opportunity.type} · ${opportunity.country}`;

    const title = document.createElement("h2");
    const titleLink = document.createElement("a");
    titleLink.href = `opportunity.html?id=${encodeURIComponent(opportunity.id)}`;
    titleLink.textContent = opportunity.title;
    title.appendChild(titleLink);

    const summary = document.createElement("p");
    summary.textContent = opportunity.summary;

    const details = document.createElement("p");
    details.className = "opportunity-card-deadline";
    details.textContent = `Deadline: ${opportunity.deadline}`;

    const link = document.createElement("a");
    link.className = "text-link";
    link.href = `opportunity.html?id=${encodeURIComponent(opportunity.id)}`;
    link.textContent = "View details ↗";

    card.append(meta, title, summary, details, link);
    return card;
}

function renderOpportunities(items) {
    const list = getElement("opportunity-list");
    const count = getElement("results-count");
    const noResults = getElement("no-results");

    if (!list || !count || !noResults) {
        return;
    }

    list.replaceChildren();

    items.forEach((opportunity) => {
        list.appendChild(createOpportunityCard(opportunity));
    });

    count.textContent = `${items.length} ${items.length === 1 ? "result" : "results"}`;
    noResults.hidden = items.length > 0;
}

function normalize(value) {
    return value.trim().toLowerCase();
}

function filterOpportunities() {
    const searchInput = getElement("search-input");
    const countryFilter = getElement("country-filter");
    const typeFilter = getElement("type-filter");

    if (!searchInput || !countryFilter || !typeFilter) {
        return;
    }

    const searchTerm = normalize(searchInput.value);
    const selectedCountry = countryFilter.value;
    const selectedType = typeFilter.value;

    const filtered = opportunities.filter((opportunity) => {
        const searchableText = [
            opportunity.title,
            opportunity.summary,
            opportunity.description,
            opportunity.country,
            opportunity.type
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchTerm);
        const matchesCountry =
            !selectedCountry ||
            opportunity.country === selectedCountry ||
            (selectedCountry === "Europe" && opportunity.country === "Europe") ||
            opportunity.country === "International";
        const matchesType = !selectedType || opportunity.type === selectedType;

        return matchesSearch && matchesCountry && matchesType;
    });

    renderOpportunities(filtered);
}

function setupOpportunityFilters() {
    const form = getElement("filter-form");
    const searchInput = getElement("search-input");
    const countryFilter = getElement("country-filter");
    const typeFilter = getElement("type-filter");
    const clearButton = getElement("clear-filters");

    if (!form || !searchInput || !countryFilter || !typeFilter || !clearButton) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const countryParam = params.get("country");
    const typeParam = params.get("type");

    if (countryParam) {
        countryFilter.value = countryParam;
    }

    if (typeParam) {
        typeFilter.value = typeParam;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        filterOpportunities();
    });

    searchInput.addEventListener("input", filterOpportunities);
    countryFilter.addEventListener("change", filterOpportunities);
    typeFilter.addEventListener("change", filterOpportunities);

    clearButton.addEventListener("click", () => {
        form.reset();
        window.history.replaceState({}, "", window.location.pathname);
        filterOpportunities();
    });

    filterOpportunities();
}

function setupOpportunityDetails() {
    const titleElement = getElement("detail-title");

    if (!titleElement) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const opportunityId = params.get("id");
    const opportunity = opportunities.find((item) => item.id === opportunityId);

    if (!opportunity) {
        titleElement.textContent = "Opportunity not found";
        getElement("detail-summary").textContent =
            "This opportunity may have moved or the link may be incorrect.";
        getElement("detail-description").textContent =
            "Return to the opportunity list to explore the available entries.";
        getElement("official-link").hidden = true;
        return;
    }

    document.title = `${opportunity.title} | Opportunity Hub`;
    getElement("detail-meta").textContent = `${opportunity.type} · ${opportunity.country}`;
    titleElement.textContent = opportunity.title;
    getElement("detail-summary").textContent = opportunity.summary;
    getElement("detail-description").textContent = opportunity.description;
    getElement("detail-location").textContent = opportunity.location;
    getElement("detail-type").textContent = opportunity.type;
    getElement("detail-deadline").textContent = opportunity.deadline;
    getElement("detail-funding").textContent = opportunity.funding;

    const officialLink = getElement("official-link");
    officialLink.href = opportunity.url;
}

function setupInterestForm() {
    const form = getElement("interest-form");
    const select = getElement("interest");
    const message = getElement("interest-message");

    if (!form || !select || !message) {
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!select.value) {
            message.textContent = "Please choose an area of interest.";
            return;
        }

        localStorage.setItem("opportunityHubInterest", select.value);
        message.textContent = `Thanks — your interest in ${select.value.toLowerCase()} has been saved in this browser.`;
        form.reset();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    updateCopyrightYear();
    setupOpportunityFilters();
    setupOpportunityDetails();
    setupInterestForm();
});