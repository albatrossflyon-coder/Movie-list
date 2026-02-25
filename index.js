let allMovies = [];

document.addEventListener('DOMContentLoaded', () => {
  // Get all movie items
  const movieElements = document.querySelectorAll('.movie-item');
  
  // Extract movie data
  allMovies = Array.from(movieElements).map(movie => {
    const titleElement = movie.querySelector('h3');
    const imgElement = movie.querySelector('.movie-poster');
    return {
      element: movie,
      title: titleElement ? titleElement.textContent.trim() : '',
      image: imgElement ? imgElement.src : '',
      alt: imgElement ? imgElement.alt : ''
    };
  });

  // Setup event listeners
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  const filterBtn = document.getElementById('filterBtn');

  if (searchInput) searchInput.addEventListener('input', filterAndSort);
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      searchInput.value = '';
      filterAndSort();
    });
  }
  if (filterBtn) filterBtn.addEventListener('click', filterAndSort);

  // Initialize results on page load
  filterAndSort();
});

function filterAndSort() {
  const searchInput = document.getElementById('searchInput').value.toLowerCase();
  const sortValue = document.getElementById('sortSelect').value;

  // Filter movies by title
  let filteredMovies = allMovies.filter(movie => 
    movie.title.toLowerCase().includes(searchInput)
  );

  // Sort movies alphabetically
  if (sortValue === 'asc') {
    filteredMovies.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortValue === 'desc') {
    filteredMovies.sort((a, b) => b.title.localeCompare(a.title));
  }

  // Update results container with images ONLY if there's a search query
  const resultsContainer = document.getElementById('resultsContainer');
  resultsContainer.innerHTML = '';
  
  if (searchInput.trim() !== '') {
    filteredMovies.forEach(movie => {
      const resultItem = document.createElement('div');
      resultItem.className = 'result-item';
      const img = document.createElement('img');
      img.src = movie.image;
      img.alt = movie.alt;
      img.className = 'result-image';
      resultItem.appendChild(img);
      resultsContainer.appendChild(resultItem);
    });
  }

  // Update visibility and order in DOM
  const container = document.querySelector('.movies-container');
  
  // Hide all movies
  allMovies.forEach(movie => movie.element.classList.add('hidden'));

  // Show and reorder filtered movies
  filteredMovies.forEach(movie => {
    movie.element.classList.remove('hidden');
    container.appendChild(movie.element);
  });
}
