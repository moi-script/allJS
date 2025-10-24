let groceries = ["apple", "banana", "milk", "egg", "bread"];



// Add "butter" to the start and "cheese" to the end .

function addLastItems(input) {
    let newArr = structuredClone({input});
    newArr.input.push('cheese');
    newArr.input.unshift('butter');
    
    return newArr;
}

// Remove the first and last item 

function removeLastItems(input) {
    let newArr = structuredClone({input});
    newArr.input.pop();
    newArr.input.shift();

    return newArr;
}




// Delete "milk" from the array 


function deleteItem(input, item) {
    let newArr = structuredClone({input})
    delete input[newArr.input.indexOf(item)];
    return newArr;
}


// Insert "coffee" and "tea" after "bread"

function insertItems(input, after, item1, item2) {
    console.log('Bread pos ;: ', input.indexOf(after));
    return input.toSpliced(input.indexOf(after) + 1, 0, item1, item2);
} 


console.log('res :: ', insertItems(groceries, 'bread', 'coffee', 'tea', ));
// Return a new reversed array without modifying the original one 

function reverseArr(input) {
    return input.toReversed();
} 


// Check if "egg" is still in the list

function checkEgg(input, item) {
    return input.includes(item);
}

