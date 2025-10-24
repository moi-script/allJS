const students = [
    { id: 101, name: "Alice", grade: 85, passed: true },
    { id: 102, name: "Bob", grade: 42, passed: false },
    { id: 103, name: "Charlie", grade: 73, passed: true },
    { id: 104, name: "David", grade: 90, passed: true },
    { id: 105, name: "Eve", grade: 55, passed: false }
]
// Rank the students from highest to lowest grade.
function rankStudents(input) {
    return input.sort((a , b) => b.grade - a.grade)
}


// Extract only the names of students who passed.

function getPassed(input) {
    return input.filter((v) => v.passed);
}


// Find the student with the lowest grade.

function getLowest(input) {
    return input.sort((a, b) => a.grade - b.grade)[0];
}



// Calculate the average grade of all students.

function average(input) {
    return input.reduce((acc, val) => {
        let total = acc + val.grade;
        return total;
    }, 0) / input.length
}


// console.log('Average :: ', average(students));

// Check if all students passed.

function checkAllPassed(input) {
    return input.every(val => val.passed);
}

// Check if at least one student failed.


function checkFailed(input){
    return input.some(val => !val.passed)
}


// Create a new list that adds a new property status: "Honors" if grade ≥ 85, otherwise "Regular".

function property(input) {
    const honors = {
        Honors : [],
        Regular : []
    };
    input.forEach(val => {
        if(val.grade >= 85) honors.Honors.push(val.name);
        else honors.Regular.push(val.name);
    })

    return honors
}

console.log('Res :: ', property(students));

// Remove the student with id 103 from the array.

function extract(input){
    return input.filter((val) => val.id !== 103)
}

console.log('Extract res ::', extract(students));

// Find the index of the student named "Eve".

// Convert the final array of students into a single string with their names separated by commas.



// https://github.com/moi-script/allJS.git