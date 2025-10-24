


function randomConfigNumber(length){
    return Array.from({length : length}, () => {
        let num = Math.floor(Math.random() * 99);

        if(num % 2 === 0) {
            return  Math.pow(num, 2);
        } else {
            return Math.pow(num, 3);
        }
    })
} 

console.log('Result :: ', randomConfigNumber(10));