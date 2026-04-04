'use strict'

// general

document.body.style.margin = '20px';

function printMessage(message) {
    console.log(message);
}

/*
function printObjectArray(array) {
    array.forEach((item, index) => {
        printMessage(`${index}.`);
        printObject(item);
    });
}*/

/*
function printObject(obj) {
    for (let key in obj) {
        if (Array.isArray(obj[key])) {
            printMessage(`\t${key}:`);
            printMessage(obj[key].join(", "));
        } else {
            printMessage(`\t${key}: ${obj[key]}`);
        }
    }
}*/

// test

/*
let timerId = setInterval(() => alert('tick'), 2000);
setTimeout(() => { clearInterval(timerId); alert('stop'); }, 5000);
*/
/*
let timerId = setTimeout(function tick() {
    alert('tick');
    timerId = setTimeout(tick, 2000);
}, 2000);
*/
/*
document.body.style.display = "none";
setTimeout(() => document.body.style.display = "", 1000);
*/

