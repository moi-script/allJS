
const employees = [
  { name: "Alice", department: "Engineering", salary: 70000, years: 5, remote: true },
  { name: "Bob", department: "Engineering", salary: 85000, years: 8, remote: false },
  { name: "Charlie", department: "HR", salary: 50000, years: 3, remote: true },
  { name: "Diana", department: "Marketing", salary: 60000, years: 4, remote: false },
  { name: "Ethan", department: "Engineering", salary: 95000, years: 10, remote: true },
  { name: "Fiona", department: "HR", salary: 52000, years: 2, remote: false }
];



// Return a new array of employees who are remote, sorted by salary (highest first).

function remoteEmployees(input) {
  return input.filter(({ remote }) => remote === true)
    .sort((a, b) => b.salary - a.salary)
}

// console.log('Test 1 ::', remoteEmployees(employees))

// Group employees by department and return an object where keys are departments and values are arrays of employee names.


function groupDepartment(input) {
  // get list arr of key/pair value each item
  // create object out of departments
  // get a list of departments
  // get an index of department name to push where the name of employee

  const departmentObject = input.reduce((acc, value) => {
    const entriesList = Object.entries(value);

    entriesList.forEach(val => {
      if (val[0] === 'department') acc[val[1]] = [];
    })

    return acc;
  }, {})

  const sortNames = (input, departmentObject) => {
    for (const x of input) {
      // const keys = Object.keys(departmentObject);
      // console.log('Keys result ::', keys);
      // const index = keys.indexOf(x.department);

      // if (x.department === keys[index])
      departmentObject[x.department].push(x.name);
    }
    return departmentObject;
  }
  return sortNames(input, departmentObject);
}



// [[department :'Engineering'], [salary : 20000], []];
// ['engineering', 'HR', 'Marketing']


// console.log('Department :: ', groupDepartment(employees));
// console.log('Entries :: ', Object.entries({name : 'Jogn', age : 20, gender : 'Male'}))

// Find the employee with the highest salary and return their full object.


function highestSalary(input) {
  return input.toSorted((a, b) => b.salary - a.salary)[0];
}

// Create a new array of objects where each object has { name, yearlyBonus },

// where yearlyBonus is 10% of salary × years worked.

// test reduce()
// function employeeSalarayBonus(input) {
//   const employeeBonus = (input) => {
//     return input.reduce((acc, value) => {

//       const bonus = bonusSalaray(value.salary, value.years);
//       // acc.names = value.name;
//       // acc.yearlyBonus = value.bonus;
//       acc.push({names : value.name, yearlyBonus : bonus});
//       return acc;
//     }, [])
//   }
//   const bonusSalaray = (salary, year) => {
//     return (salary * 0.10) * year;
//   }
//   return  employeeBonus(input);
// }

// // console.log('Salary bonus :: ', employeeSalarayBonus(employees));

// // demo 

// function summation(input) {
//   return input.reduce((acc, value, index) => {
//     console.log('Acc :: ', acc, 'index :: ', index);
//     return acc;
//   })
// }

// console.log('Sum : ', summation([10, 20, 30]));


function testReduce(input) {
  return input.reduce((acc, value, index) => {
    console.log('Acc :: ', acc, 'value :: ', value, 'index :: ', index)

    return acc
  }, { name: '', salary: 0 })
}

// testReduce(employees);


// Return the average salary per department as an object like:

// { Engineering: 83333.33, HR: 51000, Marketing: 60000 }




function averageSalary(input) {

  const salaryObject = input.reduce((acc, value) => {
    const entriesList = Object.entries(value);

    entriesList.forEach(val => {
      if (val[0] === 'department') acc[val[1]] = [];
    })

    return acc;
  }, {})


  const salaries = (input, salaryList) => {
    input.forEach(val => {
      salaryList[val.department].push(val.salary);
    })
    for (const x in salaryList) {
      let averageTotal = salaryList[x].reduce((acc, value) => {
        return acc + value;
      })
      salaryList[x] = ((averageTotal / x.length));
    }
  }

  // console.log('Salary object :: ', salaryObject)
  // console.log('Salary list ::  ', salaries(input, salaryObject))
  return salaries(input, salaryObject);


}


// averageSalary(employees);




// Generate a string of all employee names, separated by commas, in alphabetical order.

function generateEmployees(input) {
  return [...input].map(({ name }) => name)
    .sort()
    .join(',')
}

// console.log(generateEmployees(employees));




