import { randomArray } from "./input.js";
// arrays method

// length(), toString(), at()

// get the length of an array and object
// convert it into string
// get an element from array



// methods

// length(), toString(), at(), join(), pop(), push(), shift(), unshift(),
// delete(), concat(), copyWithin(), flat(), slice(), splice(), toSpliced(),


// diversion - 1  length 4

// length() -> get the length of an array, counting starting from 1, index = length - 1;
// toString() -> a diversion between arr and str, using string method we could have many application
// at() -> return an element using index
// join() -> separator using string arg

// diversion - 2  length 4

// pop() -> removing the last index value of array and return it 
// push() -> inserting a new value incrementing the length of array pushing after the lastindex
// shift -> removing the elemeent with index 0 in array
// unshift();

// push | unshift && pop | shift


// task 1
// make a seperator -
// remove the certain part of array using index
// new array



// diversion 3 - length 5

// delete(), -> carefull to use delete, it leaves a hole in array, instead use shift();
// concat(), -> merging existing array into another
// copyWithin() -> duplicate elements insidex
// flat -> convert n dimension -> n -1 dimensions


// diversion 4 -> length 4

// slice(endIndex) -> return new array and slice a part of array at position 
// splice(start, deleteCount, ...args) -> add new items in array at certain position
// toSplice(start, deleteCount, ...args); returns array and add new items in array at certain position


const testArr1 = [1, 2, 3];
console.log('Res :: ', testArr1.splice(testArr1.length, [0, 4, 5, 6]));
console.log('Res2 ->', testArr1);


function drains(input, type) {

    let newArr = structuredClone({arr : input });

    newArr.arr.forEach(() => {
        if((type === 'pop') && (input.length > 0)) {
            input.pop();
        }        
        else {
            input.shift();
        }
    })

    return input;
}
function formattedStr(input, value) {
    // value.forEach((val) => {
    //     input.push(val);
    // })
    input.push(...value);
    return input.join(' -> ');

}

function mergeArr(input, value) {
    return input.concat(value);
}
// console.log('Concat :: ', mergeArr(randomArray, [/\d+/]));


function findDuplicates(input, newValue, at, index) {
    let newArr = input.concat(newValue);

    newArr.copyWithin(at, index);

    // already goods
    // but try using some searching method
        if(newArr.at(at) === newArr.at(index)) return 'Working duplicates' + newArr.at(at) + ' -> ' + newArr.at(index);   
        else return 'Nah'    
}


// console.log('Existing arr : ', randomArray);

// console.log('Res duplicates :: ', findDuplicates(randomArray, [1, 2, 34], 3, 2));


// function task1 (input, index){
//     const output = {};

//     output.length = input.length;
//     output.stringValue = input.toString();
//     output.elemIndex = input.at(index);

//     return output;
// } 

// function task2 (input, value) {
//     let output = {};

//     output.formattedString = input.join(' - ');
//     output.extractedValue = input.pop();

//     input.push(value);
//     output.newArr = input.toString();

//     return output;
// }

// console.log('Result ::', task2(randomArray, "hello world" ));


// pop

// console.log('Before :: ', randomArray);

// let extractedValue = randomArray.pop(); // sunset88

// console.log('After :: ', randomArray, ' -> ', extractedValue);

// console.log('Result :: ', drainArrPop(randomArray));

// console.log('Result ::', drains(randomArray, 'shift'))

// console.log('Format result :: ', formattedStr(randomArray, ['hello', 'goodmorning', 'goodevening']))


// merge an n of generated array to an existing array
// combined in single dimension

function generateArray(n) {
    return Array.from({length : n}, () => Math.floor(Math.random() * 10));
}

function generatedNewArr(input, length, n) {
    const outputArr = () => {
        while(n > 0) {
            let newArr = generateArray(length);
            input.push(newArr);
            --n;
        }
        return input;
    }
    return outputArr().flat();
}

// console.log('Res generated :: ', generatedNewArr([0, 0], 7, 4));