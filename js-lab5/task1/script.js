'use strict'

// default data
let bgOn = 'DarkSlateGrey';
let bgOff = 'azure';

let lampStreet = {
    on: "url('../assets/task1/street-on.png')",
    off: "url('../assets/task1/street-off.png')",
    isSmooth: false,
}

let lampBulb = {
    on: "url('../assets/task1/bulb-on.png')",
    off: "url('../assets/task1/bulb-off.png')",
    isSmooth: true,
}

const lampEnergySaving = {
    on: "url('../assets/task1/energy-saving-on.png')",
    off: "url('../assets/task1/energy-saving-off.png')",
    isSmooth: true,
}

const obj = {...lampEnergySaving}

console.log(obj.on)

lampEnergySaving.on = '';

console.log(obj.on)

let lampLed = {
    on: "url('../assets/task1/led-on.png')",
    off: "url('../assets/task1/led-off.png')",
    isSmooth: false,
}

let lampTypes = new Map();
lampTypes.set(0, lampStreet);
lampTypes.set(1, lampBulb);
lampTypes.set(2, lampEnergySaving);
lampTypes.set(3, lampLed);

const lamp = document.getElementsByClassName("lamp")[0];// js-lamp
let menu = document.getElementsByClassName("menu")[0];
let menuElems = document.getElementsByClassName("menu-elem");
let buttonToggle = document.getElementsByClassName("toggle-btn")[0];
let buttonBrightness = document.getElementsByClassName("lamp-brightness-btn")[0];
//let container = document.getElementsByClassName("container")[0];

let lampOn = false;
let currentLampNumber = 0;
let currentLampOn;
let currentLampOff;
resetToCurrentLampData();

var timerId = null;
let timerOn = () => {
    return setTimeout(toggleLamp,2000);
};
document.addEventListener('mousemove', (event) => {
    if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
    }
});

function resetToCurrentLampData() {
    currentLampOn = lampTypes.get(currentLampNumber).on;
    currentLampOff = lampTypes.get(currentLampNumber).off;
    if (lampOn) {
        lamp.style.backgroundImage = currentLampOn;
        document.body.style.backgroundColor = bgOn;
        buttonToggle.innerHTML = 'turn OFF';
    } else {
        lamp.style.backgroundImage = currentLampOff;
        document.body.style.backgroundColor = bgOff;
        buttonToggle.innerHTML = 'turn ON';
    }
    // regardless brightness
    lamp.style.opacity = '1';
    if (lampTypes.get(currentLampNumber).isSmooth && lampOn) {
        buttonBrightness.disabled = false;
    } else {
        buttonBrightness.disabled = true;
    }
}

document.body.style.backgroundColor = bgOff;

menu.style.width = '100px';
menu.style.margin = '0 auto';
for (let elem of menuElems) {
    elem.style.marginTop = '10px';
}

lamp.style.backgroundImage = currentLampOff;

lamp.style.width = '300px';
lamp.style.height = '300px';
lamp.style.margin = '0 auto';
lamp.style.padding = '60x';
lamp.style.display = 'flex';
lamp.style.alignItems = 'center';

lamp.style.backgroundColor = 'transparent';
lamp.style.backgroundRepeat = 'no-repeat';
lamp.style.backgroundSize = 'cover';

function toggleLamp() {
    lampOn = !lampOn;
    resetToCurrentLampData();
    if (lampOn) {
        timerId = timerOn();
    }
}

function changeLamp() {
    currentLampNumber = (currentLampNumber + 1) % lampTypes.size;
    lampOn = false;
    resetToCurrentLampData();
}

function setLampBrightness() {
    lamp.style.opacity = prompt('number from 0 to 1 to set brightness', '0.5');
}
