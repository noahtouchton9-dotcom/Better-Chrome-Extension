const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-bar');
const siteAddBtn = document.getElementById("plusSiteBtn");
const sitesContainer = document.getElementById("sites");

let sites = JSON.parse(localStorage.getItem("sites")) || [];

putSites();

searchBtn.addEventListener('click', performSearch);

searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        performSearch(event);
    }
});

siteAddBtn.addEventListener("click", () => {
    let siteName = prompt("Enter your new site:");
    let siteUrl = prompt("What's the URL?:");
    if (!siteName || !siteUrl) return;
    
    if (!siteUrl.startsWith("http://") && !siteUrl.startsWith("https://")) {
        siteUrl = "https://" + siteUrl;
    }
    
    sites.push({ name: siteName, url: siteUrl });
    localStorage.setItem("sites", JSON.stringify(sites));
    putSites();
});

function putSites() {
    document.querySelectorAll(".custom-site").forEach(el => el.remove());
    sites.forEach((site) => {
        const a = document.createElement("a");
        a.href = site.url;
        a.textContent = site.name;
        a.className = "custom-site";
        sitesContainer.insertBefore(a, siteAddBtn);
    });
}

function performSearch(event) {
    if (event) event.preventDefault();
    const searchValue = searchInput.value.trim();
    
    if (searchValue) {
        const googleSearchUrl = `https://google.com{encodeURIComponent(searchValue)}`;
        window.location.href = googleSearchUrl;
    }
}