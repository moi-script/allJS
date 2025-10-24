const movies = [
  { title: "Inception", genre: "Sci-Fi", year: 2010, rating: 8.8, watched: true },
  { title: "The Matrix", genre: "Sci-Fi", year: 1999, rating: 8.7, watched: false },
  { title: "Interstellar", genre: "Sci-Fi", year: 2014, rating: 8.6, watched: true },
  { title: "Parasite", genre: "Thriller", year: 2019, rating: 8.6, watched: true },
  { title: "Whiplash", genre: "Drama", year: 2014, rating: 8.5, watched: false },
  { title: "The Dark Knight", genre: "Action", year: 2008, rating: 9.0, watched: true }
];

// Return a new collection of only the movie titles, sorted from newest to oldest.

function movieTitle(input) {
    return [...input].sort((a, b) =>b.year -  a.year ).map(val => val.title);
}

// console.log('Movies :: ', movieTitle(movies));

// Return all movies with a rating greater than 8.6, but only their title and rating.


function movieRating(input) {
    // dont need to use structureClone, filter already return new array

    return input.filter(val => val.rating > 8.6).map((val) => {
        return {title : val.title, rating : val.rating }
    })
}

// console.log('Movie rating :: ', movieRating(movies));

// Find the first movie that is unwatched and has a rating of 8.5 or higher.

function unWatchMovie(input) {

    // return input.filter(val => !val.watched).find((val) => val.rating >= 8.5);

    // can be simplify by condition
    return input.filter(val => !val.watched && val.rating >= 8.5);
}

// console.log('Unwatched movie :: ', unWatchMovie(movies));


// Count how many movies have been watched and how many have not.

function visitMovies(input) {
    let activities = {
        watched : 0,
        unwatch : 0,
    };
    input.forEach((val) => {
        if(val.watched) {
            activities.watched += 1;
        } else {
            activities.unwatch += 1;
        }
    })

    return activities;
}
console.log('Movies status :: ', visitMovies(movies));

// more suitable when doing reduce 

function visitedMovies (input) {
    return input.reduce((acc, val) => {
        acc.watched ? acc.watched++ : val.unwatch++
    }, {watched : 0, unwatch : 0});
}


console.log('New version :: ', visitMovies(movies));




// Remove all movies released before 2010 and return a new collection.

function newestMovie(input) {
    return input.filter(val => val.year > 2010);
}

// console.log('Newest movie :: ', newestMovie(movies));




// Replace the rating of "Whiplash" with 9.2 and return a new collection with that update applied.

function changeRating(input, movie, newRating) {

    // safe but not immutable
    // return newArr.map(val => {
    //     if(val.title === movie) {
    //         val.rating = newRating
    //         return val;
    //     }
    //     else return val;
    // })
    return input.map(val => {
       return val.title === movie ? {...val, rating : newRating} : val;
    })
}

console.log('New rating :: ', changeRating(movies, 'Whiplash', 9.2));




// Check if every movie has a rating above 8.0.

function highRating(input) {
    return input.every(val => val.rating > 8.0)
}

// console.log('High rating :: ', highRating(movies))
// Check if there is at least one movie in the "Drama" genre.


function findGenre(input, genre) {
    return input.some(val => val.genre === genre)
}

console.log('Find Genre :: ', findGenre(movies, 'Drama'))
