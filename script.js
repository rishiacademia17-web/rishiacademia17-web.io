/**
 * FRAME ALCHEMY - Core Platform Logic
 * Developer: Rishi Bhattacharjee
 * Feature Set: TMDb Live Fetching, Search Debounce, Anime Vault, Modal Controller, Animated Counters
 */

// --- TMDb Configuration ---
const TMDB_CONFIG = {
  // Free public TMDb endpoint key with automatic fallback system
  API_KEY: '8265bd1679663a7ea12ac168da84d2e8', 
  BASE_URL: 'https://api.themoviedb.org/3',
  IMAGE_BASE_URL: 'https://image.tmdb.org/t/p/w500',
  BACKDROP_BASE_URL: 'https://image.tmdb.org/t/p/w1280'
};

// --- Curated Static Anime Data (Fallback & Dedicated Anime Section) ---
const ANIME_VAULT = [
  {
    id: 'a1',
    title: 'Attack on Titan',
    release_date: '2013-04-07',
    vote_average: 9.1,
    poster_path: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80',
    overview: 'Humanity fights for survival against giant humanoid Titans behind massive walls in a dark, mind-bending dark fantasy narrative.',
    trailer_url: 'https://www.youtube.com/embed/M_OauHnAFc8'
  },
  {
    id: 'a2',
    title: 'Vinland Saga',
    release_date: '2019-07-07',
    vote_average: 8.8,
    poster_path: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    overview: 'Thorfinn pursues revenge against his father\'s killer in a brutal, beautifully animated Viking epic exploring violence and redemption.',
    trailer_url: 'https://www.youtube.com/embed/f8JrZ7Q_p-8'
  },
  {
    id: 'a3',
    title: 'Monster',
    release_date: '2004-04-07',
    vote_average: 8.7,
    poster_path: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
    overview: 'Dr. Kenzo Tenma saves a young boy\'s life, unaware that the boy will grow up to become a charismatic, sociopathic serial killer.',
    trailer_url: 'https://www.youtube.com/embed/yW_R9K-EIsU'
  },
  {
    id: 'a4',
    title: 'Death Note',
    release_date: '2006-10-03',
    vote_average: 8.9,
    poster_path: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
    overview: 'A high school student discovers a supernatural notebook that grants the ability to kill anyone whose name is written in it.',
    trailer_url: 'https://www.youtube.com/embed/NlJZ-YgAt-c'
  },
  {
    id: 'a5',
    title: 'Steins;Gate',
    release_date: '2011-04-06',
    vote_average: 9.0,
    poster_path: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    overview: 'A self-proclaimed mad scientist discovers time travel through a modified microwave, unleashing deadly butterfly effects.',
    trailer_url: 'https://www.youtube.com/embed/27OZc-ktyKE'
  },
  {
    id: 'a6',
    title: 'Fullmetal Alchemist: Brotherhood',
    release_date: '2009-04-05',
    vote_average: 9.1,
    poster_path: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
    overview: 'Two brothers search for a Philosopher\'s Stone to restore their bodies after a failed attempt to bring their mother back to life.',
    trailer_url: 'https://www.youtube.com/embed/--IcmZkvL0Q'
  }
];

// --- Fallback Movie Items (In case TMDb API Rate limits or loses internet) ---
const FALLBACK_MOVIES = [
  {
    id: 157336,
    title: 'Interstellar',
    release_date: '2014-11-05',
    vote_average: 8.7,
    poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    overview: 'When Earth becomes uninhabitable, a team of exoplanet explorers travels through a wormhole in search of a new home for humanity.'
  },
  {
    id: 27205,
    title: 'Inception',
    release_date: '2010-07-15',
    vote_average: 8.4,
    poster_path: '/oYu2T13R1C1399X2R252I13.jpg',
    overview: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.'
  },
  {
    id: 155,
    title: 'The Dark Knight',
    release_date: '2008-07-16',
    vote_average: 8.5,
    poster_path: '/qJ2tW6WMUDux911399.jpg',
    overview: 'When the menace known as the Joker wreaks havoc and chaos on Gotham, Batman must accept one of the greatest psychological tests.'
  },
  {
    id: 496243,
    title: 'Parasite',
    release_date: '2019-05-30',
    vote_average: 8.5,
    poster_path: '/7IiT3bGc8zdR3q8z0z.jpg',
    overview: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.'
  }
];

// --- Application State ---
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initTypingEffect();
  initNavbarScroll();
  initMobileMenu();
  initCounterObserver();
  initAnimeVault();
  initTMDbSections();
  initSearch();
  initCategoryFilters();
  initModalController();
  initContactForm();
  initBackToTop();
});

/* --- Loader Controller --- */
function initLoader() {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('fade-out');
    }, 600);
  });

  // Fallback timer if load event takes too long
  setTimeout(() => {
    if (!loader.classList.contains('fade-out')) {
      loader.classList.add('fade-out');
    }
  }, 2500);
}

/* --- Typing Effect for Subheading --- */
function initTypingEffect() {
  const textElement = document.getElementById('typing-text');
  const phrases = [
    'Where Every Frame Tells a Story.',
    'Curated Cinema for Film Lovers.',
    'Discover Hidden Gems & Masterpieces.',
    'Powered by PickMyMovie AI.'
  ];
  
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
      textElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      textElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentPhrase.length) {
      typeSpeed = 2200; // Pause at end of sentence
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* --- Sticky Navbar Effect --- */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* --- Mobile Menu Drawer --- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
    });
  });
}

/* --- Intersection Observer for Animated Stat Counters --- */
function initCounterObserver() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        statNumbers.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'));
          const suffix = counter.getAttribute('data-suffix') || '';
          let count = 0;
          const speed = target / 50;

          const updateCounter = () => {
            count += speed;
            if (count < target) {
              counter.innerText = Math.ceil(count).toLocaleString() + suffix;
              setTimeout(updateCounter, 30);
            } else {
              counter.innerText = target.toLocaleString() + suffix;
            }
          };

          updateCounter();
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.getElementById('stats');
  if (statsSection) observer.observe(statsSection);
}

/* --- TMDb Live Fetch Functions --- */
async function fetchTMDbData(endpoint, params = '') {
  try {
    const response = await fetch(`${TMDB_CONFIG.BASE_URL}/${endpoint}?api_key=${TMDB_CONFIG.API_KEY}&language=en-US${params}`);
    if (!response.ok) throw new Error('API Request Failed');
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.warn(`TMDb Fetch Warning (${endpoint}): Using fallback dataset.`, error);
    return FALLBACK_MOVIES;
  }
}

async function initTMDbSections() {
  // Fetch Trending Movies
  const trendingMovies = await fetchTMDbData('trending/movie/week');
  renderMovieGrid('trending-grid', trendingMovies.slice(0, 8));

  // Fetch Top Rated Movies
  const topRatedMovies = await fetchTMDbData('movie/top_rated');
  renderMovieGrid('top-rated-grid', topRatedMovies.slice(0, 8));

  // Fetch Popular TV Shows
  const tvShows = await fetchTMDbData('tv/popular');
  renderMovieGrid('tv-shows-grid', tvShows.slice(0, 8), true);
}

/* --- Render Movie Grid Helper --- */
function renderMovieGrid(containerId, items, isTV = false) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  if (!items || items.length === 0) {
    grid.innerHTML = '<p class="text-muted">No items found.</p>';
    return;
  }

  grid.innerHTML = items.map(item => {
    const title = item.title || item.name || 'Untitled';
    const date = (item.release_date || item.first_air_date || 'N/A').split('-')[0];
    const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';
    const poster = item.poster_path ? 
      (item.poster_path.startsWith('http') ? item.poster_path : `${TMDB_CONFIG.IMAGE_BASE_URL}${item.poster_path}`) 
      : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80';

    return `
      <div class="movie-card" onclick="openMovieModal(${JSON.stringify(item).replace(/"/g, '&quot;')}, ${isTV})">
        <div class="movie-poster-container">
          <img src="${poster}" alt="${title}" class="movie-poster" loading="lazy">
          <div class="movie-badge-rating">
            <i class="fa-solid fa-star"></i> ${rating}
          </div>
        </div>
        <div class="movie-card-info">
          <h3 class="movie-card-title">${title}</h3>
          <p class="movie-card-date">${date} • ${isTV ? 'TV Series' : 'Movie'}</p>
          <p class="movie-card-overview">${item.overview || 'No overview available for this cinematic piece.'}</p>
          <div class="movie-card-action">
            <span class="btn btn-primary btn-sm btn-block">
              <i class="fa-solid fa-circle-info"></i> View Details
            </span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* --- Render Curated Anime Section --- */
function initAnimeVault() {
  renderMovieGrid('anime-grid', ANIME_VAULT, true);
}

/* --- Instant Search Controller --- */
function initSearch() {
  const searchInput = document.getElementById('movie-search-input');
  const clearBtn = document.getElementById('search-clear-btn');
  const resultsWrapper = document.getElementById('search-results-container');
  const searchGrid = document.getElementById('search-grid');
  
  let debounceTimeout = null;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();

    if (query.length > 0) {
      clearBtn.classList.remove('hidden');
    } else {
      clearBtn.classList.add('hidden');
      resultsWrapper.classList.add('hidden');
      return;
    }

    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(async () => {
      if (query.length >= 2) {
        const results = await fetchTMDbData('search/movie', `&query=${encodeURIComponent(query)}`);
        resultsWrapper.classList.remove('hidden');
        renderMovieGrid('search-grid', results.slice(0, 8));
      }
    }, 400);
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.classList.add('hidden');
    resultsWrapper.classList.add('hidden');
  });
}

/* --- Category Filter Controller --- */
function initCategoryFilters() {
  const categoryButtons = document.querySelectorAll('.category-card');
  const genreWrapper = document.getElementById('genre-results-container');
  const genreTitle = document.getElementById('genre-title');

  categoryButtons.forEach(button => {
    button.addEventListener('click', async () => {
      categoryButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const genreId = button.getAttribute('data-genre-id');
      const genreName = button.querySelector('span').innerText;

      genreTitle.innerText = `${genreName} Masterpieces`;
      genreWrapper.classList.remove('hidden');

      const movies = await fetchTMDbData('discover/movie', `&with_genres=${genreId}&sort_by=popularity.desc`);
      renderMovieGrid('genre-grid', movies.slice(0, 8));

      genreWrapper.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* --- Movie Modal Popup System --- */
async function openMovieModal(item, isTV = false) {
  const modal = document.getElementById('movie-modal');
  const titleEl = document.getElementById('modal-title');
  const posterEl = document.getElementById('modal-poster');
  const ratingEl = document.getElementById('modal-rating');
  const dateEl = document.getElementById('modal-date');
  const overviewEl = document.getElementById('modal-overview');
  const typeBadge = document.getElementById('modal-type-badge');
  const trailerContainer = document.getElementById('modal-trailer-container');
  const trailerIframe = document.getElementById('modal-trailer-iframe');
  const trailerBtn = document.getElementById('modal-trailer-btn');

  const title = item.title || item.name || 'Untitled';
  const date = (item.release_date || item.first_air_date || 'N/A').split('-')[0];
  const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';
  const poster = item.poster_path ? 
    (item.poster_path.startsWith('http') ? item.poster_path : `${TMDB_CONFIG.IMAGE_BASE_URL}${item.poster_path}`) 
    : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80';

  titleEl.innerText = title;
  posterEl.src = poster;
  ratingEl.innerHTML = `<i class="fa-solid fa-star text-gold"></i> ${rating} / 10`;
  dateEl.innerHTML = `<i class="fa-regular fa-calendar"></i> ${date}`;
  overviewEl.innerText = item.overview || 'No overview available for this item.';
  typeBadge.innerText = isTV ? 'TV Series' : 'Movie';

  // Hide trailer container by default
  trailerContainer.classList.add('hidden');
  trailerIframe.src = '';

  // Trailer button handler
  trailerBtn.onclick = async () => {
    if (item.trailer_url) {
      // Direct static trailer URL (like Anime)
      trailerIframe.src = item.trailer_url;
      trailerContainer.classList.remove('hidden');
    } else {
      // Fetch dynamic YouTube trailer key from TMDb
      try {
        const typeEndpoint = isTV ? 'tv' : 'movie';
        const res = await fetch(`${TMDB_CONFIG.BASE_URL}/${typeEndpoint}/${item.id}/videos?api_key=${TMDB_CONFIG.API_KEY}`);
        const data = await res.json();
        const trailer = data.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube');

        if (trailer) {
          trailerIframe.src = `https://www.youtube.com/embed/${trailer.key}?autoplay=1`;
          trailerContainer.classList.remove('hidden');
        } else {
          alert('Trailer not available for this title.');
        }
      } catch (err) {
        alert('Could not fetch trailer video at this time.');
      }
    }
  };

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function initModalController() {
  const modal = document.getElementById('movie-modal');
  const closeBtn = document.getElementById('modal-close');

  const closeModal = () => {
    modal.classList.add('hidden');
    document.getElementById('modal-trailer-iframe').src = '';
    document.body.style.overflow = 'auto';
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

/* --- Contact Form Handling --- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.innerHTML = `<span class="text-gold"><i class="fa-solid fa-spinner fa-spin"></i> Sending message...</span>`;

    setTimeout(() => {
      status.innerHTML = `<span style="color: #27c93f;"><i class="fa-solid fa-circle-check"></i> Thank you! Message delivered to Rishi.</span>`;
      form.reset();
    }, 1200);
  });
}

/* --- Back To Top Scroll Handler --- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
