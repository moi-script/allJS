const scores = [75, 88, 92, 67, 81];

// includes()
// indexOf(), lastIndexOf()
// find('value');
// findIndex()
// some()
// every()
// reduce()
// filter()



const isEveryonePassed = (grades) => {
    return grades.every(val => val >= 70);
}




const users = [
  { id: 1, name: 'Moises', role: 'student' },
  { id: 2, name: 'Anna', role: 'admin' },
  { id: 3, name: 'Paul', role: 'student' },
  { id: 4, name: 'nana', role: 'admin' },
  { id: 5, name: 'bala', role: 'admin' },
  { id: 6, name: 'lala', role: 'admin' },
  { id: 7, name: 'nena', role: 'admin' },

];

// Find the first user who is an admin and return the whole object.


const adminInfo = (users) => {
    return users.find(val => val.role === 'admin')
}


const allAdminInfo = (users) => {
    let newObject = {};

    let rolesList = ['student', 'admin'];

    rolesList.forEach((val) => {
        console.log('Role ::  ;: ', val)
        newObject[val] = users.filter(roles => roles.role === val);
    })

    // console.log('New object :: ', newObject)

    return newObject;
}


// console.log('Admin res :: ', allAdminInfo(users));



const seats = ['taken', 'taken', 'free', 'taken', 'free'];


//Find the index of the first available seat.



function firstSeat(seats) {
    return seats.findIndex(seat => seat === 'free');
}

function lastSeat(seats) {
    return seats.findLastIndex(seat => seat === 'free');
}




const products = [
  { name: 'Milk', expired: true },
  { name: 'Bread', expired: false },
  { name: 'Cheese', expired: true }
];


// Get all products that are expired.



function getExpiredProducts (products) {
    return products.filter(val => val.expired)
}

// console.log('Expired products :: ', getExpiredProducts(products))


const ids = [101, 202, 303, 101, 404];

//Check if there are any duplicate IDs in the list.


function checkDuplicate(input, item) {
    return input.filter(val => (val === item)).length > 0 ? true : false;
}


// console.log('Is there duplicate :: ', checkDuplicate(ids, 101)); 



const days = ['Monday', 'Tuesday', 'Friday', 'Saturday'];


//Check if either Saturday or Sunday is in the array.


function checkDays(days, dayCheck) {
    const [day1, day2] = dayCheck;
    return days.includes(days.find((val) => (val === day1) || (val === day2)))
}

// console.log('Is here :: ', checkDays(days, ['Saturday', 'Sunday']))


const numbers = [12, 5, -7, 20, -3];


// Find the first negative number in the array.


function findNegative(numbers) {
    return numbers.find((val) => val < 0);
}


// console.log("Neg num :: ", findNegative(numbers));

const nums = [2, 4, 8, 10];

function checkEven(nums) {
    return nums.every(val => val % 2 === 0);
}

// Check if all numbers are even.

console.log('Even number', checkEven(nums));





