const API_KEY = 'api_key=c4087a8d32e4823564ce680643ac8abf';
const BASE_URL = 'https://api.themoviedb.org/3';
const API_URL = BASE_URL + '/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc&' + API_KEY;
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const hamburgerMenu = document.querySelector('.hamburger-menu');
const offScreenMenu = document.querySelector('.off-screen-menu');
const brightnessButtonMobile = document.querySelector('#brightnessButton-mobile');
const brightnessButtonDesktop = document.querySelector('#brightnessButton-desktop');
const body = document.body;



getMoviesData(API_URL)
// 1.create the function getMoviesData(url)
function getMoviesData(url) {
  fetch(url)
    .then(res => res.json())
    .then(data => {
      console.log(data.results)
      showMovies(data.results)
    })
}

// 2.create the function showMovies(data)
function showMovies(data) {
  main.innerHTML = "";

  data.forEach(movie => {
    const { title, poster_path, overview } = movie;
    const movieEl = document.createElement('div');
    movieEl.classList.add('movie');
    movieEl.innerHTML = `
      <img src="${IMG_URL + poster_path}" alt="${title}">

        <div class="movie-info">
          <h4 id="title">${title}</h4>
          <button class="btn-overview">overview</button>
        </div>

        <div class="overview">
          <p>
            ${overview}
          </p>
        </div>
    `
    main.appendChild(movieEl)
  })

  // 3. Open/Close overviews
  const buttons = document.querySelectorAll('.btn-overview');

  buttons.forEach(btn => {
    btn.addEventListener('click', function () {
      const movieDiv = btn.closest('.movie');
      const overview = movieDiv.querySelector('.overview');
      overview.style.transform = 'translateY(0)';
      overview.style.transition = '0.5s ease';

      const overviews = document.querySelectorAll('.overview');

      overviews.forEach(overview => {
        overview.addEventListener('click', function () {
          // const movieDiv = overview.closest('.movie');
          // const overview = movieDiv.querySelector('.overview');
          overview.style.transform = 'translateY(101%)'
        })
      })
    })
  })
}

hamburgerMenu.addEventListener('click', () => {
  hamburgerMenu.classList.toggle('active');
  offScreenMenu.classList.toggle('active');
})

brightnessButtonMobile.addEventListener('click', () => {
  body.classList.toggle('light-mode');
})

brightnessButtonDesktop.addEventListener('click', () => {
  body.classList.toggle('light-mode');
})

// window.addEventListener('scroll', () =>  {
//   if (window.scrollY == 200) {
//     header.classList.toggle('active');
//   }
// })

// function myFunction() {
//   btnOverview.addEventListener("click", function () {
//     alert("Button clicked!");
//   });
// }

// myFunction()

// const movieImage = document.querySelector('.movie img')

// // Popular Movie API
// function getPopularMovie() {
//   const popularMovie = {
//     method: 'GET',
//     headers: {
//       accept: 'application/json',
//       Authorization: 'Bearer c4087a8d32e4823564ce680643ac8abf'
//     }
//   };

//   fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', popularMovie)
//     .then(res => res.json())
//     .then(res => console.log(res))
//     .catch(err => console.error(err));
// }

// function getPosterImage() {

// }
