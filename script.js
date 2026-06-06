/* ═══════════════════════════════════════ */
/* TIME DISPLAY ELEMENTS */
/* ═══════════════════════════════════════ */

let hrs = document.getElementById("hours");
let mnts = document.getElementById("minutes");
let scnds = document.getElementById("seconds");
let prds = document.getElementById("periods");
let dots1 = document.getElementById("dots");
let dots2 = document.getElementById("dots2");

/* ═══════════════════════════════════════ */
/* DATE DISPLAY ELEMENTS */
/* ═══════════════════════════════════════ */

let dateDay = document.getElementById("date-day");
let dateMonth = document.getElementById("date-month");
let dateYear = document.getElementById("date-year");
let dayName = document.getElementById("day-name");
let monthName = document.getElementById("month-name");

/* ═══════════════════════════════════════ */
/* DAYS AND MONTHS ARRAYS */
/* ═══════════════════════════════════════ */

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June", 
                "July", "August", "September", "October", "November", "December"];

/* ═══════════════════════════════════════ */
/* TIME UPDATE FUNCTION */
/* ═══════════════════════════════════════ */

const time = () => {
    let h = new Date().getHours();
    let m = new Date().getMinutes();
    let s = new Date().getSeconds();
    let ampm = (h >= 12) ? "PM" : "AM";

    if (h > 12) {
        h = h - 12;
    } else if (h === 0) {
        h = 12;
    }

    h = (h < 10) ? "0" + h : h;
    m = (m < 10) ? "0" + m : m;
    s = (s < 10) ? "0" + s : s;

    hrs.innerHTML = h;
    mnts.innerHTML = m;
    scnds.innerHTML = s;
    prds.innerHTML = ampm;
};

/* ═══════════════════════════════════════ */
/* DATE UPDATE FUNCTION */
/* ═══════════════════════════════════════ */

const updateDate = () => {
    let today = new Date();
    let day = today.getDate();
    let month = today.getMonth() + 1;
    let year = today.getFullYear();
    let dayOfWeek = today.getDay();
    let monthOfYear = today.getMonth();

    // Add leading zero if needed
    day = (day < 10) ? "0" + day : day;
    month = (month < 10) ? "0" + month : month;

    // Update date elements
    dateDay.innerHTML = day;
    dateMonth.innerHTML = month;
    dateYear.innerHTML = year;

    // Update day and month names
    dayName.innerHTML = days[dayOfWeek];
    monthName.innerHTML = months[monthOfYear];
};

/* ═══════════════════════════════════════ */
/* START CLOCK AND DATE */
/* ═══════════════════════════════════════ */

time();
updateDate();
setInterval(time, 1000);


let h = 4;
let n = 4;
let s = h+n;
console.log(s);
let hello ="hello duniya";
console.log(hello);