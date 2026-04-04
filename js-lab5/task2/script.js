'use strict'

let redColor = 'red';
let yellowColor = 'yellow';
let greenColor = 'green';
let noColor = 'black';

let circles = document.getElementsByClassName("circle");
let redLight = document.getElementsByClassName("red-light")[0];
let yellowLight = document.getElementsByClassName("yellow-light")[0];
let greenLight = document.getElementsByClassName("green-light")[0];
let trafficLight = document.getElementsByClassName("traffic-light")[0];
let menu = document.getElementsByClassName("menu")[0];
let menuElems = document.getElementsByClassName("menu-elem");
let setRedBtn = document.getElementsByClassName("set-red-btn")[0];
let setYellowBtn = document.getElementsByClassName("set-yellow-btn")[0];
let setGreenBtn = document.getElementsByClassName("set-green-btn")[0];
let toggleBtn = document.getElementsByClassName("toggle-btn")[0];
let textElements = document.getElementsByClassName("text-elem");
let textElemRed = textElements[0];
let textElemYellow = textElements[1];
let textElemGreen = textElements[2];
let infoElem = document.getElementsByClassName("info-elem")[0];

let isRunning = true;

trafficLight.style.width = '100px';
trafficLight.style.margin = '50px auto';

for (let elem of circles) {
    elem.style.border = '1px solid #000';
    elem.style.borderRadius = '50%';
    elem.style.width = '100px';
    elem.style.height = '100px';
    elem.style.backgroundColor = noColor;
}

menu.style.width = '100px';
menu.style.margin = '0 auto';
for (let elem of menuElems) {
    elem.style.marginTop = '10px';
}

setRedBtn.style.boxShadow = '10px 5px 5px red';
setYellowBtn.style.boxShadow = '10px 5px 5px yellow';
setGreenBtn.style.boxShadow = '10px 5px 5px green';

for (let elem of textElements) {
    elem.style.margin = '5px';
    elem.style.textAlign = 'center';
    elem.style.visibility = 'hidden';
}

infoElem.style.textAlign = 'center';
infoElem.style.marginTop = '40px';

let light = {
    red: 1,
    yellowForward: 2,
    green: 3,
    yellowBlink: 4,
}

let lightTime = {
    red: 500,
    yellowForward: 300,
    yellowBlink: 50,
    green: 700,
}

//let currentDelay = 0;
let currentLight = light.red;
let timerId = setTimeout(setRedLight, 0);

function setRedLight() {
    // -> red
    currentLight = light.red;
    redLight.style.backgroundColor = redColor;
    yellowLight.style.backgroundColor = noColor;
    greenLight.style.backgroundColor = noColor;
    textElemRed.style.visibility = 'visible';
    textElemYellow.style.visibility = 'hidden';
    textElemGreen.style.visibility = 'hidden';
    infoElem.innerHTML = 'RED<br/>(Stop, do not proceed)';
    //currentDelay = lightTime.red;
    timerId = setTimeout(setYellowLight, lightTime.red);
}

function setYellowLight() {
    // -> yellow
    currentLight = light.yellowForward;
    redLight.style.backgroundColor = noColor;
    yellowLight.style.backgroundColor = yellowColor;
    textElemYellow.style.visibility = 'visible';
    textElemRed.style.visibility = 'hidden';
    infoElem.innerHTML = 'YELLOW<br/>(Get ready to proceed, but do not proceed yet)';
    //currentDelay = lightTime.yellowForward;
    timerId = setTimeout(setGreenLight, lightTime.yellowForward);
}

function setGreenLight() {
    // -> green
    currentLight = light.green;
    yellowLight.style.backgroundColor = noColor;
    greenLight.style.backgroundColor = greenColor;
    textElemYellow.style.visibility = 'hidden';
    textElemGreen.style.visibility = 'visible';
    infoElem.innerHTML = 'GREEN<br/>(Proceed)';
    //currentDelay = lightTime.green;
    timerId = setTimeout(setYellowBlinkingLight, lightTime.green);
}

function setYellowBlinkingLight() {
    currentLight = light.yellowBlink;
    greenLight.style.backgroundColor = noColor;
    yellowLight.style.backgroundColor = yellowColor;
    textElemGreen.style.visibility = 'hidden';
    textElemYellow.style.visibility = 'visible';
    infoElem.innerHTML = 'YELLOW<br/>(Stop, unless it is unsafe to do so)';
    // start blinking
    //currentDelay = lightTime.yellowBlink;
    timerId = setTimeout(() => {
        yellowLight.style.backgroundColor = noColor;
        //currentDelay = lightTime.yellowBlink;
        timerId = setTimeout(() => {
            yellowLight.style.backgroundColor = yellowColor;
            //currentDelay = lightTime.yellowBlink;
            timerId = setTimeout(() => {
                yellowLight.style.backgroundColor = noColor;
                //currentDelay = lightTime.yellowBlink;
                timerId = setTimeout(() => {
                    yellowLight.style.backgroundColor = yellowColor;
                    //currentDelay = lightTime.yellowBlink;
                    timerId = setTimeout(() => {
                        // -> red
                        yellowLight.style.backgroundColor = noColor;
                        //currentDelay = lightTime.yellowBlink;
                        timerId = setTimeout(setRedLight, lightTime.yellowBlink);
                    }, lightTime.yellowBlink);
                }, lightTime.yellowBlink);
            }, lightTime.yellowBlink);
        }, lightTime.yellowBlink);
    }, lightTime.yellowBlink);
}

function nextLight() {
    clearTimeout(timerId);
    switch (currentLight) {
        case light.red:
            timerId = setTimeout(setYellowLight, 0);
            break;
        case light.yellowForward:
            timerId = setTimeout(setGreenLight, 0);
            break;
        case light.green:
            timerId = setTimeout(setYellowBlinkingLight, 0);
            break;
        case light.yellowBlink:
            timerId = setTimeout(setRedLight, 0);
            break;
        default:
            break;
    }
}

function setLength(color) {
    if (color === 'yellow') {
        let blinkName = 'yellowBlink';
        let forwardName = 'yellowForward';
        lightTime[forwardName] = prompt('Set new length for ' + color + ' color', lightTime[forwardName]);
        lightTime[blinkName] = lightTime[forwardName] / 6;
    } else {
        lightTime[color] = prompt('Set new length for ' + color + ' color', lightTime[color]);
    }
}

function toggleTrafficLight() {
    if (isRunning) {
        clearTimeout(timerId);
        toggleBtn.innerHTML = "resume";
        isRunning = false;
    } else {
        nextLight();
        toggleBtn.innerHTML = "pause";
        isRunning = true;
    }
}
