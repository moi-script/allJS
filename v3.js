
// Sort

// Alphabet -> somehow work in numerical


// arr.sort(), sort alphabetically or numerical (default ascending)
// arr.toSorted() -> similar to sort(), but without altering array, it creates new arr instead


// arr.reverse() -> reverse the original array altering it
// arr.toReversed() -> reverse without altering original array 

let testRevers = [4, 1, 2, 3 ];

// console.log('Test revers :: ', testRevers.reverse());
// console.log('Test sort :: ', testRevers.sort());


// technique sort descend and ascend
function sortDescendingOrder(input) {
    return input.sort().reverse();
}

function sortArray(input, sortType) {
    let type = sortType.toLowerCase();
    return type === 'ascend' ?  input.sort((a, b) => a -b) : input.sort((a, b) => b - a);
}

// sort array random

function sortRandom(input) {
    return input.sort(() => 0.5 - Math.random())
}

// console.log('Descend :: ', sortDescendingOrder(testRevers))


// console.log('Ascend :: ', sortArray(testRevers, 'ascend'));
// console.log('Descend :: ', sortArray(testRevers, 'Descend'));
// console.log('Random sort :: ', sortRandom(testRevers));
// console.log('Random sort :: ', sortRandom(testRevers));


// The Fisher Yates Method - no needs to grind but it kinds of shuffles an array


// Math.min(...args) -> Find minimum value;
// Math.max(...args) -> Find minimum value;

console.log('Minimum :: ', Math.min(...testRevers));
console.log('Maximum :: ', Math.max(...testRevers));


// sorting Arrays of object

const arrayObj = [
    {name : 'John1', age : 10},
    {name : 'John2', age : 11},
    {name : 'John3', age : 12},
    {name : 'John4', age : 13},
]

// console.log('Sort object arr : ', arrayObj.sort((a, b) => b.age - a.age  ));
// console.log('revers object arr : ', arrayObj.sort((a, b) => a.age - b.age).reverse());






