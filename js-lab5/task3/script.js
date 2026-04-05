'use strict'

// general init
let sectionWrapper = document.getElementsByClassName("section-wrapper")[0];
let wrapper = document.getElementsByClassName("wrapper")[0];
let blocks = document.getElementsByClassName("block");
let blockHeaders = document.getElementsByClassName("block-header");

// clock init
let clock = document.getElementsByClassName("clock")[0];
let clockRow = document.getElementsByClassName("clock-row")[0];
let clockNumbers = document.getElementsByClassName("clock-number");
let clockHours = document.getElementsByClassName("clock-hours")[0];
let clockMinutes = document.getElementsByClassName("clock-minutes")[0];
let clockSeconds = document.getElementsByClassName("clock-seconds")[0];

// timer init
let timerYears = document.getElementsByClassName("timer-years")[0];
let timerMonths = document.getElementsByClassName("timer-months")[0];
let timerDays = document.getElementsByClassName("timer-days")[0];
let timerHours = document.getElementsByClassName("timer-hours")[0];
let timerMinutes = document.getElementsByClassName("timer-minutes")[0];
let timerSeconds = document.getElementsByClassName("timer-seconds")[0];

let timerYearsValue = document.getElementsByClassName("timer-years-value")[0];
let timerMonthsValue = document.getElementsByClassName("timer-months-value")[0];
let timerDaysValue = document.getElementsByClassName("timer-days-value")[0];
let timerHoursValue = document.getElementsByClassName("timer-hours-value")[0];
let timerMinutesValue = document.getElementsByClassName("timer-minutes-value")[0];
let timerSecondsValue = document.getElementsByClassName("timer-seconds-value")[0];

let timerInput = document.getElementsByClassName("set-timer-input")[0];
let timerStopped = document.getElementsByClassName("timer-stopped")[0];

// calendar init
let calendarInput = document.getElementsByClassName("calendar-input")[0];
let calendarAnswer = document.getElementsByClassName("calendar-answer")[0];

// general style
sectionWrapper.style.display = 'flex';
sectionWrapper.style.flexDirection = 'column';
sectionWrapper.style.margin = '0 10%';
sectionWrapper.style.padding = '20px';

wrapper.style.display = 'flex';
wrapper.style.flexWrap = 'wrap';
wrapper.style.alignContent = 'space-between';
wrapper.style.justifyContent = 'center';
wrapper.style.alignSelf = 'center';
wrapper.style.gap = '20px';
wrapper.style.maxWidth = '1500px';

for (let elem of blocks) {
    elem.style.padding = '10px';
    elem.style.width = '400px';
    elem.style.height = '400px';
    elem.style.border = 'solid lightGreen';
    elem.style.borderRadius = '10px';
    elem.style.position = 'relative';
    elem.style.backgroundColor = 'azure';
}

for (let elem of blockHeaders) {
    elem.style.margin = '10px';
    elem.style.padding = '10px';
    elem.style.textAlign = 'center';
}

// clock style
clock.style.width = '400px';
clock.style.height = '150px';
//clock.style.border = 'solid 1px black';

clockRow.style.fontSize = '50px';

for (let elem of clockNumbers) {
    elem.style.textAlign = 'center';
}

// timer style
timerStopped.style.visibility = 'hidden';

// clock functionality
setInterval(() => {
    let dateNow = new Date(Date.now());
    let hNow = dateNow.getHours();
    let mNow = dateNow.getMinutes();
    let sNow = dateNow.getSeconds();
    if (hNow < 10) {
        hNow = "0" + hNow;
    }
    clockHours.innerHTML = hNow.toString();
    if (mNow < 10) {
        mNow = "0" + mNow;
    }
    clockMinutes.innerHTML = mNow.toString();
    if (sNow < 10) {
        sNow = "0" + sNow;
    }
    clockSeconds.innerHTML = sNow.toString();
}, 1000);

// timer functionality
function setTimer() {
    showTimerFields();
    let dateInputted = new Date(timerInput.value);

    setTimeout(function run() {
        //showTimerFields();
        let difference = dateInputted - Date.now();
        if (difference < 0) {
            hideTimerFields();
        } else {
            //let dateNow = new Date(Date.now());

            let secondsDiff = difference / 1000;
            let minDiff = secondsDiff  / 60;
            let hourDiff = minDiff / 60;
            let daysDiff = hourDiff / 24;
            let monthDiff = daysDiff / 30;
            let yearDiff = monthDiff / 12;

            timerYearsValue.innerHTML = Math.floor(yearDiff).toString();
            timerMonthsValue.innerHTML = (Math.floor(monthDiff) % 12).toString();
            timerDaysValue.innerHTML = (Math.floor(daysDiff) % 30).toString();
            timerHoursValue.innerHTML = (Math.floor(hourDiff) % 24).toString();
            timerMinutesValue.innerHTML = (Math.floor(minDiff) % 60).toString();
            timerSecondsValue.innerHTML = (Math.floor(secondsDiff) % 60).toString();

            setTimeout(run);
        }
    });
}

function showTimerFields() {
    timerStopped.style.visibility = 'hidden';

    timerYears.style.visibility = 'visible';
    timerMonths.style.visibility = 'visible';
    timerDays.style.visibility = 'visible';
    timerHours.style.visibility = 'visible';
    timerMinutes.style.visibility = 'visible';
    timerSeconds.style.visibility = 'visible';
}

function hideTimerFields() {
    timerYears.style.visibility = 'hidden';
    timerMonths.style.visibility = 'hidden';
    timerDays.style.visibility = 'hidden';
    timerHours.style.visibility = 'hidden';
    timerMinutes.style.visibility = 'hidden';
    timerSeconds.style.visibility = 'hidden';

    timerStopped.style.visibility = 'visible';
}

// calendar functionality
function calculateTimeToDate() {
    let dateInputted = new Date(calendarInput.value);
    let dateNow = new Date(Date.now());
    let diffDte = new Date(dateInputted - dateNow);
    calendarAnswer.innerHTML = `${diffDte.getMonth()} month(s) <br/><br/> ${diffDte.getDate()} day(s)`;
}
