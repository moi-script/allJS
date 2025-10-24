const library = [
    { title: "Atomic Habits", author: "James Clear", year: 2018, available: true, rating: 4.8 },
    { title: "Deep Work", author: "Cal Newport", year: 2016, available: false, rating: 4.5 },
    { title: "Clean Code", author: "Robert Martin", year: 2008, available: true, rating: 4.7 },
    { title: "You Don’t Know JS", author: "Kyle Simpson", year: 2014, available: true, rating: 4.3 },
    { title: "The Pragmatic Programmer", author: "Andy Hunt", year: 1999, available: false, rating: 4.6 }
];



// Return a new array of just the book titles in alphabetical order (don’t modify original array).

function bookTitleList(input) {
    let newArr = structuredClone({ input });

    return newArr.input.map(value => {
        return value.title;
    }).sort();
}

// console.log('Book Titles ::', bookTitleList(library))


// Get a new array of only the available books, sorted by rating (highest → lowest).



function ratingList(input) {
    let newArr = structuredClone({ input });

    return newArr.input.filter(val => {
        if (val.available) {
            return true;
        }
    }).sort((a, b) => b.rating - a.rating)
}

// console.log('Rating list :: ', ratingList(library))






// Find the average rating of all books using reduce().

function bookRatings(input) {
    return input.reduce((total, value, index) => {
       return total + value.rating;
    }, 0) / input.length;
}

// console.log('Res ---> ', bookRatings(library));


// Check if there is at least one book by "Cal Newport" (some()).

function nameCheck(input, name) {
    return input.some(val => val.author === name);
}

// console.log('Name check :: ', nameCheck(library, 'Cal Newport'))





// Return the first available book published after 2010 (find()).


function after_published_year(input, year){
    return input.sort((a, b) => a.year - b.year).find(val => {
        if((val.year > year) && val.available) return val.title;
    });
}


// console.log('Book after 2010 ::', after_published_year(library, 2010));
// Remove all unavailable books from the array (return a new array).


function removeUnavailableBook(input) {
    return input.filter(val => val.available).map(val => val);
}





// console.log('Available value :: ', removeUnavailableBook(library));


// Replace the rating of "Clean Code" with 5.0 (return a new array with updated book).


function changeBookRating(input, bookName, newRating) {
    let newArr = structuredClone({input});
    return newArr.input.map(val => {
        if(val.title === bookName) {
            val.rating = newRating;
            return val;
        } 
        return val;
    })
}


// console.log('New book :: ', changeBookRating(library, 'Clean Code', 5.0));
