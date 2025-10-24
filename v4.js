

// Iterations

const iterationArr = ['bb', '343', 'a;fdj,', 1000, 33];

// forEach()

function printList(arr) {
    arr.forEach((val, i) => {
        console.log(`Index at : ${i} : ${val}`);
    })
}


// map() -> altering original array


function emptyArr(arr) {
    let copyArr = structuredClone({arr});
    return copyArr.arr.map((val => ['t1', val = null]))
} // [ null, null, null, null, null ]

// console.log('Empty arr :', emptyArr(iterationArr));


// flatMap() -> similar to map but added a new array element

function constructNew(arr) {
    let copyArr = structuredClone({arr});

    return copyArr.arr.flatMap((x) => [' -> ', x, x = null]);
}

// console.log('Flat map :: ', constructNew(iterationArr))





// arr.filter((val, index, arr) => {}) -> creates new array that passes the test function 

function selectNum (input) {
    return input.filter((val) => /\d+/.test(val.toString())).map(val => +val);
}


// console.log('Select num :: ', selectNum([1, 3, 4, 'g', '5']));



const libs = [
    'aaa',
    'bdbd',
    'wer3423',
    'abc',
    'afg',
    'ahj',
    'anaconda',
    'anacond',
    'anaco',
    'anaca'
]


let input = 'anaconda';

// input needs to be sanitize before converting into regex





function filterSearch(input, keyword) {
    return input.filter(val => {
        let pattern = new RegExp(val);
        if(pattern.test(keyword)) return val;
    })

    
}

// console.log('Search result : ', filterSearch(libs, input));

// let nums = '5'
// console.log(typeof nums.toString())




//  arr.reduce() -> runs function in every element of array 
// arr.reduceRight() -> similar to reduce but start to read at right to left
const numbers = [45, 4, 9, 16, 25];
// let sum = numbers.reduce(myFunction, (value) => value + 100); // arr  .reduce(fn, initial/ added to the first value)

// make it more flexible 
function myFunction(first, value, index, array) { 
    // let total = first + value;
    // console.log(total);
    // return total;
    if(index === 0) {
    const fnVal = first(value);
    console.log('Res in fn :: ', fnVal);
    }

    console.log('Res in fn :: ', value);


    
    // return first + value;
}


// console.log('Result sum ::', sum);


const letters = ['great', 'good', 'nice', 'amazing', 'lol'];

let inputExperiment = 'Intelligence';



// make a initial random point with any character


function generateRandomString(input) {
    return input.split('').sort(() => 0.5 - Math.random()).join('')
}
let summary = letters.reduce(concat, generateRandomString);

function concat(first, value, index) {
    let randomString;
    if(index === 0) {
     randomString = first(inputExperiment);
    }
    if(randomString) return randomString + '-> ' + value + ' index :: ' + index

    return first + '-> ' +  value;
}
 
// console.log('Summary :: ', summary);






// every() -> check an array if passes a test function, all element must passed test to return true otherwise false
// const numbers = [45, 4, 9, 16, 25];

let bool = numbers.every(val => val > 2);

// console.log('All is higher than 2 : ', bool);


// some() -> test function in element is should pass atleast 1 to return true


let someResult = numbers.some((val, index) => { // wrong, some() method just check if there is a return value it return true
    // otherwise return null it return false
    if(val === 4) {
       return  [val === 4, index]; // result :: true, not [true, index] 
    }
}); 

// let [is_exist, index] = someResult;
// console.log(someResult)
// console.log('Is exist ? :: ', is_exist, ' at index :: ', index);



// Array.from() 
// all iterable object with length property

const testObj = {
    length : 10
}

const resArrayFrom = Array.from(testObj, () => Math.floor(Math.random() * 10));

console.log(resArrayFrom);



// keys()  -> returns an array iterator object with the keys of array

let returnKeys = ["Banana", "Orange", "Apple", "Mango"];
// let keys = returnKeys.keys() // Iterator object

// let text = ''
// for(let x of keys) { // each key value is index
//     text += x;
//     console.log('Value :: ', returnKeys[x])
// }





// entries() -> return an array iterator object with key/value pairs


// Spread ... -> let you separate an array element 

// Rest -> make the separed

// arguments -> is a iterator with key value pair, may be related to them


function testArgs(n1, n2, n3, n4){
    console.log('Args list :: ', arguments);
}

function args(ar) {
    console.log('Arg from arg :: ', ...ar);
}


// Spread

let ars = ['a'];

let ars2 = [1, 2, 3, 4];

let newArr = [...ars, ...ars2];

console.log('New arr : ', ...newArr);

let [alphabet, ...numeric] = newArr;

// Rest -> converting a pieces of array elements back into array;
console.log('ALphabet :: ', alphabet, 'Numeric :: ', numeric);



