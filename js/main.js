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

// news

const API_KEY = "7db688f7aeef4406b4b86e762fb21d0a";
const targetUrl = `https://newsapi.org/v2/top-headlines?country=us&pageSize=20&apiKey=${API_KEY}`;
const url = `https://allorigins.win{encodeURIComponent(targetUrl)}`;

async function fetchNews() {
  const container = document.getElementById('news-container');
  
  if (!container) {
    console.error('Element with ID #news-container not found.');
    return;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.status === 'ok') {
      container.innerHTML = '';

      data.articles.forEach(article => {
        const card = document.createElement('div');
        card.className = 'news-card';
        const imageUrl = article.urlToImage ? article.urlToImage : 'img/default/no-img.png';
        card.innerHTML = `
          <img src="${imageUrl}" alt="${article.title || 'News image'}">
          <h3>${article.title || 'No Title Available'}</h3>
          <p>${article.description || 'No description available for this article.'}</p>
          <a href="${article.url}" target="_blank" rel="noopener noreferrer">Read More</a>
        `;
        container.appendChild(card);
      });
    } else {
      container.innerHTML = `<p>Error fetching news: ${data.message}</p>`;
    }
  } catch (error) {
    console.error('Network error:', error);
    container.innerHTML = '<p>Failed to load news articles. Please try again later.</p>';
  }
}

fetchNews();
