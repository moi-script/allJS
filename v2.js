import { randomArray } from "./input.js";

// search
// indexOf() - array.indexOf(item, start) // start -> where to start counting, returns an index of first occurence
// export const randomArray = [
//     "apple42",
//     bio,
//     newArr,
//     340444,
//     "42stars",
//     "blueSky",
//     "zebra99",
//     "sunset88"
// ];

function getSunset(arr, item, start) {
    return arr.indexOf(item, start);
}

console.log('Res index of sunset :: ', getSunset(randomArray, 'sunset88', null))




// lastIndexOf() -> similar to lastIndexOF(), but returns a last occurences

const testArr = [1, 3, 4, 10, 10, 10];

// console.log('Test arr : ', testArr.lastIndexOf(10));



// includes() -> return boolean if items is existed or not

// console.log('Does include 10 :: ', testArr.includes(10));
// console.log('Does include 5 :: ', testArr.includes(5));

// find() -> return a first element value that passes function test
let pass = 10;
const resElement = testArr.find((val, index) => {
    if(val === pass) return val;
})

// findLast()  -> start to search at the last element, return element value that passes function test;


// console.log('Find pass :: ', resElement)


// findIndex() -> return an index of element in fist occurence that first passes function test
// findLastIndex() -> similart to findIndex but return in last occurences

const indexElement = testArr.findIndex((val) => {
    if(val === pass) return val;
})

console.log('Index of element for pass :: ', indexElement);




