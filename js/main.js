const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-bar');

function performSearch() {
    const searchValue = searchInput.value.trim();
    if (searchValue) {
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchValue)}`;
        window.location.replace(searchUrl);
    }
}

searchBtn.addEventListener('click', performSearch);

searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        performSearch();
    }
});