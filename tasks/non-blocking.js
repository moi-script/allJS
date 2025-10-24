
// const chalk = require('./chalk');
import chalk from "chalk";

const tasksList = [asyncTask, syncTask, syncTask, asyncTask];
const processAsync = [];

function asyncTask(index, stats) {
    console.log('Task async :: ', stats);
    return new Promise((res) => {
        setTimeout(() => {
            let status = catchObject(false);
            res({ message: 'Hello', index: index, statusPromise: status })
        }, 3000);
    })
}

function catchObject(status) {
    let newStatus = {};
    newStatus.pending = status;
    return { pending: newStatus.pending };
}

function syncTask(index, status) {
    let newStatus = {stats : status};
    
    return { message: 'Hi', index: index, pending : !(newStatus.stats) }
}

function processTask(tasksList, processAsync) {
    let status = { pending: true };
    tasksList.forEach((tasks, index) => {
        let res = tasks(index, status.pending); 
        if(res.pending === false) {
            console.log(`Synchronous executed :: ${res.message}`);
        } else {
            processAsync.push(tasks(index, status));
        }

    })
    console.log(chalk.green('Asynchronous list right now :: '), processAsync);
  

}

processTask(tasksList, processAsync);

const testObjec = {
    test: tasksList[0],
    pending: true
}


// testObjec.test(0, testObjec.pending).then(val => console.log(val)).catch(err => console.log(err))


// setTimeout(() => {
//     testObjec.test = false;
// }, 3000);

// setTimeout(() => {
//     console.log('Test object :: ', testObjec);
// }, 4000);




// if(new Promise(res => setTimeout(() => {}, 500))){
//     console.log('Vluae promise in if');
// } 


