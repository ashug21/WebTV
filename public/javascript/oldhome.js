let darkMode = true;

function toggleDarkMode() {
  darkMode = !darkMode;
  document.getElementById('app').style.backgroundColor = darkMode ? 'black' : 'white';
  document.getElementById('app').style.color = darkMode ? 'white' : 'black';
}

function createSlider(sliderId, postersPerView = 7) {
  let page = 0;
  return (direction) => {
    const rail = document.getElementById(sliderId);
    const totalCards = rail.children.length;
    const maxPages = Math.ceil(totalCards / postersPerView);
    page += direction;
    if (page >= maxPages) page = 0;
    else if (page < 0) page = maxPages - 1;
    const shiftPercent = -(100 / postersPerView) * page * postersPerView;
    rail.style.transform = `translateX(${shiftPercent}%)`;
  };
}

const slideTrending = createSlider('trending-slider', 3);
const slideMovies = createSlider('english-slider');
const slideMovies1 = createSlider('hindi-slider');
const slideMovies2 = createSlider('british-slider');
const slideMovies3 = createSlider('american-slider');
const slideMovies4 = createSlider('scifi-slider');
const slideMovies5 = createSlider('european-slider');
const slideMovies6 = createSlider('suspense-slider');
const slideMovies7 = createSlider('binge-slider');
const slideMovies8 = createSlider('blockbuster-slider');

function slideCarousel(sliderId, direction) {
  const sliders = {
    'trending-slider': slideTrending,
    'english-slider': slideMovies,
    'hindi-slider': slideMovies1,
    'british-slider': slideMovies2,
    'american-slider': slideMovies3,
    'scifi-slider': slideMovies4,
    'european-slider': slideMovies5,
    'suspense-slider': slideMovies6,
    'binge-slider': slideMovies7,
    'blockbuster-slider': slideMovies8
  };
  sliders[sliderId](direction);
}

// Commented out axios call due to network restrictions
/*
axios.get("http://localhost:5000/")
  .then(res => {
    console.log("Response from backend:", res.data);
  })
  .catch(err => {
    console.error("Error:", err);
  });
*/


// new home.js

// let darkMode = true; // start in light mode
// let btn = document.getElementById("dark");
// let addToListbutton = document.getElementById("add-to-list-btn");

// function toggleDarkMode() {
//   darkMode = !darkMode;
  
//   if (darkMode) {
//     // Dark mode ON
//     btn.innerText = "Light Mode";
//     document.body.style.backgroundColor = 'black';
//     document.body.style.color = 'white';
//   } else {
//     // Light mode ON
//     btn.innerText = "Dark Mode";
//     document.body.style.backgroundColor = 'white';
//     document.body.style.color = 'black';
//   }
// }



// function createSlider(sliderId, postersPerView = 7) {
//   let page = 0;
//   return (direction) => {
//     const rail = document.getElementById(sliderId);
//     const totalCards = rail.children.length;
//     const maxPages = Math.ceil(totalCards / postersPerView);
//     page += direction;
//     if (page >= maxPages) page = 0;
//     else if (page < 0) page = maxPages - 1;
//     const shiftPercent = -(100 / postersPerView) * page * postersPerView;
//     rail.style.transform = `translateX(${shiftPercent}%)`;
//   };
// }







// const slideTrending = createSlider('trending-slider', 3);
// const slideMovies = createSlider('english-slider');
// const slideMovies1 = createSlider('hindi-slider');
// const slideMovies2 = createSlider('british-slider');
// const slideMovies3 = createSlider('american-slider');
// const slideMovies4 = createSlider('scifi-slider');
// const slideMovies5 = createSlider('european-slider');
// const slideMovies6 = createSlider('suspense-slider');
// const slideMovies7 = createSlider('binge-slider');
// const slideMovies8 = createSlider('blockbuster-slider');
// const addtoList = createSlider("my-list-slider");

// function slideCarousel(sliderId, direction) {
//   const sliders = {
//     'trending-slider': slideTrending,
//     'english-slider': slideMovies,
//     'hindi-slider': slideMovies1,
//     'british-slider': slideMovies2,
//     'american-slider': slideMovies3,
//     'scifi-slider': slideMovies4,
//     'european-slider': slideMovies5,
//     'suspense-slider': slideMovies6,
//     'binge-slider': slideMovies7,
//     'blockbuster-slider': slideMovies8,
//     'my-list-slider' : addtoList
//   };
//   sliders[sliderId](direction);
// }


// // Auto-slide trending section every 3 seconds back and forth
// let trendingDirection = 1; // 1 = forward, -1 = backward
// setInterval(() => {
//   const sliderTrack = document.getElementById('trending-slider');
//   const totalCards = sliderTrack.children.length;
//   const visibleCards = 3;

//   // Check if we reached either end
//   if (slideTrending.currentPage === undefined) slideTrending.currentPage = 0;

//   slideTrending.currentPage += trendingDirection;

//   if (slideTrending.currentPage >= Math.ceil(totalCards / visibleCards)) {
//     trendingDirection = -1; // reverse
//     slideTrending.currentPage = Math.ceil(totalCards / visibleCards) - 1;
//   } else if (slideTrending.currentPage < 0) {
//     trendingDirection = 1; // forward
//     slideTrending.currentPage = 0;
//   }

//   // Move slider
//   const shiftPercent = -(100 / visibleCards) * slideTrending.currentPage * visibleCards;
//   sliderTrack.style.transform = `translateX(${shiftPercent}%)`;
// }, 3000);

















// Commented out axios call due to network restrictions
/*
axios.get("http://localhost:5000/")
  .then(res => {
    console.log("Response from backend:", res.data);
  })
  .catch(err => {
    console.error("Error:", err);
  });
*/

