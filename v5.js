
// Array 
// new or without 
// Array.from();

// 

// console.log('Array :: ', new Array(3));


function generateArray(length) {
    return Array.from(new Array(length), () => (Math.floor(Math.random() * 10)) )
} 

// console.log('Generated array :: ', generateArray(4))


// filled array 
// fill()
// const arrs = new Array(10).fill(10); 


// const arrs2 = new Array("a", 'b', 'c', 'd');
// console.log('Ars2 :: ', arrs2);



// static methods

// from() --> creates new shallow copy of array from any iterables [Map, Sets]
// syntax = Array.from(items, mapFn, thisArg) 
// mapFn -> the map function in Array prototype

// {name : 'john', length :10}
let arrsa = Array.from([1, 2, 3, 4], (val, index) => {
    // needs a return value;
    return val * 10;
} )

// console.log(arrsa);


// testing array like object

function testArr() {
    return Array.from(arguments);
}


// console.log('List :: ', testArr(1, 2, 3, 4));




// delve into more advance topic, ES6 species pattern




// NotArray 

// this creates subclass array creation dynamically
function NotArray(length) {
    console.log('Length :: ', length);
    this.newProps = 'Hello';
}

const arr = Array.from.call(NotArray, [10, 20, 30]);
// let C = this;

console.log('Arr :: ', arr); //  NotArray { '0': 10, '1': 20, '2': 30, newProps: 'Hello', length: 3 }
console.log('Not array :: 0 :: ', arr['0']);




// Array.fromAsync();

async function * test(input) {
    for(let i =0; i<5; i++) {
        yield new Promise((res) => setTimeout(() => {res({value : input + i})}, i * 100));
    }
}
const generated = test(3);

async function printList(list) {
    for await (const res of list) {
        console.log(await res);
    }
}
// await printList(generated)

// console.log('Generator :: ', )

// console.log('test ::', test(10).next())



// Test Array.fromAsync


// const arsPromise = Array.fromAsync([Promise.resolve(1), Promise.resolve(1)], (val) => val + 10)
//                     .then(val => console.log('After a promise :: ', val));


// console.log('Ars promise :: ', arsPromise);


// Array.isArray()

// all following calls return true
Array.isArray([]);
Array.isArray([1]);
Array.isArray(new Array());
Array.isArray(new Array("a", "b", "c", "d"));
Array.isArray(new Array(3));
// Little known fact: Array.prototype itself is an array:
Array.isArray(Array.prototype);



// all following calls return false
Array.isArray();
Array.isArray({});
Array.isArray(null);
Array.isArray(undefined);
Array.isArray(17);
Array.isArray("Array");
Array.isArray(true);
Array.isArray(false);
Array.isArray(new Uint8Array(32));
// This is not an array, because it was not created using the
// array literal syntax or the Array constructor
Array.isArray({ __proto__: Array.prototype });

// do some task value :: created here 