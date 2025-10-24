const students = [
  { name: "Alice", scores: [80, 90, 100] },
  { name: "Bob", scores: [70, 60, 75] },
  { name: "Charlie", scores: [95, 100, 85] },
];

// Flatten all scores into one array (use flat() or flatMap()).


function allScores(input) {
  return input.map(val => val.scores).flat();

}



// Find the highest and lowest score (use Math.max(), Math.min() with the spread operator).

function findMaxScore(input) {
  return Math.max(...input);
}
function findLowestScore(input) {
  return Math.min(...input);

}

// Sort the students by their average score

function studentAverage(input) {

  // return average / input.length;
  return input.map((val, index) => {
    let average = val.scores.reduce(function (first, value) {
      return first + value;
    })
    return { name: val.name, average: Math.floor(average / val.scores.length) }
  }).sort((a, b) => b.average - a.average );
}



console.log('Student average in sort', studentAverage(students));

// Return a new array of just the names of students who have an average score above 80 (use filter(), map()).


function passedStudent(input) {
  return input.filter((val) => studentAverage(val.scores) > 80).map(val => val.name);
}

