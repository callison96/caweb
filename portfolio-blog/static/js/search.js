// Search functionality using Fuse.js
(function() {
  'use strict';

  let fuse = null;
  let searchIndex = [];
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const searchOverlay = document.getElementById('search-overlay');

  // Initialize search when search input is focused
  if (searchInput) {
    searchInput.addEventListener('focus', initSearch);
    searchInput.addEventListener('input', performSearch);
  }

  // Close search on overlay click
  if (searchOverlay) {
    searchOverlay.addEventListener('click', closeSearch);
  }

  // Close search on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('active')) {
      closeSearch();
    }
  });

  async function initSearch() {
    if (fuse) return; // Already initialized

    try {
      // Fetch search index
      const response = await fetch('/index.json');
      searchIndex = await response.json();

      // Initialize Fuse.js
      const fuseOptions = {
        keys: [
          { name: 'title', weight: 0.4 },
          { name: 'content', weight: 0.3 },
          { name: 'summary', weight: 0.2 },
          { name: 'tags', weight: 0.05 },
          { name: 'categories', weight: 0.05 },
          { name: 'technologies', weight: 0.05 }
        ],
        includeScore: true,
        threshold: 0.4,
        ignoreLocation: true,
        minMatchCharLength: 2
      };

      fuse = new Fuse(searchIndex, fuseOptions);
    } catch (error) {
      console.error('Failed to load search index:', error);
    }
  }

  function performSearch() {
    const query = searchInput.value.trim();

    if (query.length < 2) {
      hideSearchResults();
      return;
    }

    const results = fuse.search(query);
    displaySearchResults(results);
  }

  function displaySearchResults(results) {
    if (results.length === 0) {
      searchResults.innerHTML = '<div class="search-no-results">No results found</div>';
      showSearchResults();
      return;
    }

    const resultsHTML = results.slice(0, 10).map(result => {
      const item = result.item;
      const section = item.section === 'blog' ? 'Blog' : 'Portfolio';
      const sectionClass = item.section === 'blog' ? 'blog' : 'portfolio';
      const date = new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      
      return `
        <a href="${item.permalink}" class="search-result-item">
          <div class="search-result-header">
            <span class="search-result-section ${sectionClass}">${section}</span>
            <span class="search-result-date">${date}</span>
          </div>
          <h3 class="search-result-title">${item.title}</h3>
          <p class="search-result-summary">${truncate(item.summary, 150)}</p>
        </a>
      `;
    }).join('');

    searchResults.innerHTML = resultsHTML;
    showSearchResults();
  }

  function showSearchResults() {
    searchResults.classList.add('active');
    searchOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function hideSearchResults() {
    searchResults.classList.remove('active');
    searchOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function closeSearch() {
    hideSearchResults();
    searchInput.value = '';
  }

  function truncate(str, length) {
    if (!str) return '';
    if (str.length <= length) return str;
    return str.substring(0, length) + '...';
  }
})();
