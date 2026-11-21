
// ===== Array of Temple Objects =====
const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    },

    // Three additional temple objects
    {
        templeName: "Salt Lake Utah",
        location: "Salt Lake City, Utah, United States",
        dedicated: "1893, April, 6",
        area: 253015,
        imageUrl: new URL("images/saltlake_utah-temple.jpg", window.location.href).href
    },
    {
        templeName: "Rome Italy",
        location: "Rome, Italy",
        dedicated: "2019, March, 10",
        area: 41010,
        imageUrl: new URL("images/rome-italy-temple.jpg", window.location.href).href
    },
    {
        templeName: "Frankfurt Germany",
        location: "Friedrichsdorf, Germany",
        dedicated: "1987, August, 28",
        area: 24170,
        imageUrl: new URL("images/frankfurt-gemany-tempel.jpg", window.location.href).href
    }
];

// ===== Select HTML Elements =====
const templeContainer = document.querySelector("#temple-container");
const pageTitle = document.querySelector("#page-title");

// ===== Display Temple Cards =====
function displayTemples(templeList) {
    templeContainer.innerHTML = "";

    templeList.forEach((temple) => {
        const card = document.createElement("figure");

        const name = document.createElement("h2");
        name.textContent = temple.templeName;

        const location = document.createElement("p");
        location.innerHTML = `<span>Location:</span> ${temple.location}`;

        const dedicated = document.createElement("p");
        dedicated.innerHTML = `<span>Dedicated:</span> ${temple.dedicated}`;

        const area = document.createElement("p");
        area.innerHTML = `<span>Size:</span> ${temple.area} sq ft`;

        const image = document.createElement("img");
        image.src = temple.imageUrl;
        image.alt = temple.templeName;
        image.loading = "lazy";
        image.width = 400;
        image.height = 250;

        card.appendChild(name);
        card.appendChild(location);
        card.appendChild(dedicated);
        card.appendChild(area);
        card.appendChild(image);

        templeContainer.appendChild(card);
    });
}

// ===== Filter Temples =====
function filterTemples(filter) {
    let filteredTemples = temples;

    switch (filter) {
        case "old":
            filteredTemples = temples.filter((temple) => {
                return Number(temple.dedicated.split(",")[0]) < 1900;
            });
            pageTitle.textContent = "Old Temples";
            break;

        case "new":
            filteredTemples = temples.filter((temple) => {
                return Number(temple.dedicated.split(",")[0]) > 2000;
            });
            pageTitle.textContent = "New Temples";
            break;

        case "large":
            filteredTemples = temples.filter((temple) => {
                return temple.area > 90000;
            });
            pageTitle.textContent = "Large Temples";
            break;

        case "small":
            filteredTemples = temples.filter((temple) => {
                return temple.area < 10000;
            });
            pageTitle.textContent = "Small Temples";
            break;

        default:
            pageTitle.textContent = "Home";
    }

    displayTemples(filteredTemples);
}

// ===== Navigation Menu =====
function setupNavigation() {
    const navLinks = document.querySelectorAll("#primary-nav a");

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();

            const filter = link.dataset.filter;
            filterTemples(filter);

            // Close mobile navigation after selecting an option
            const nav = document.querySelector("#primary-nav");
            const menuButton = document.querySelector("#menu");

            nav.classList.remove("open");
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}

// ===== Footer: Current Year and Last Modified =====
function setFooterDates() {
    const yearSpan = document.querySelector("#currentyear");
    const modifiedSpan = document.querySelector("#lastModified");

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    if (modifiedSpan) {
        modifiedSpan.textContent = document.lastModified;
    }
}

// ===== Hamburger Menu =====
function setupHamburgerMenu() {
    const menuButton = document.querySelector("#menu");
    const nav = document.querySelector("#primary-nav");

    if (!menuButton || !nav) {
        return;
    }

    menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");

        menuButton.textContent = isOpen ? "X" : "☰";
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth >= 768) {
            nav.classList.remove("open");
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        }
    });
}

// ===== Run Everything =====
displayTemples(temples);
setupNavigation();
setupHamburgerMenu();
setFooterDates();
