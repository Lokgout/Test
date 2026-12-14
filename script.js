const box1 = document.getElementById("box1")
const box2 = document.getElementById("box2")
const box3 = document.getElementById("box3")
const res = document.getElementById("res")

const startBtn = document.getElementById("startBtn")
const checkBtn = document.getElementById("checkBtn")
const out = document.getElementById("out")

const tape1 = document.getElementById("tape1")
const tape2 = document.getElementById("tape2")
const tape3 = document.getElementById("tape3")

const w1 = document.querySelectorAll(".slot-window")[0]
const w2 = document.querySelectorAll(".slot-window")[1]
const w3 = document.querySelectorAll(".slot-window")[2]

let d1 = 0
let d2 = 0
let d3 = 0

let timer
let timeLeft = 90

function up_1() {
    d1--
    if (d1 < 0) {
        d1 = 9
    }
    tape1.style.transform = "translateY(-" + (d1 * 80) + "px)"
    w1.classList.remove("correct", "wrong")
}

function down_1() {
    d1++
    if (d1 > 9) {
        d1 = 0
    }
    tape1.style.transform = "translateY(-" + (d1 * 80) + "px)"
    w1.classList.remove("correct", "wrong")
}

function up_2() {
    d2--
    if (d2 < 0) {
        d2 = 9
    }
    tape2.style.transform = "translateY(-" + (d2 * 80) + "px)"
    w2.classList.remove("correct", "wrong")
}

function down_2() {
    d2++
    if (d2 > 9) {
        d2 = 0
    }
    tape2.style.transform = "translateY(-" + (d2 * 80) + "px)"
    w2.classList.remove("correct", "wrong")
}

function up_3() {
    d3--
    if (d3 < 0) {
        d3 = 9
    }
    tape3.style.transform = "translateY(-" + (d3 * 80) + "px)"
    w3.classList.remove("correct", "wrong")
}

function down_3() {
    d3++
    if (d3 > 9) {
        d3 = 0
    }
    tape3.style.transform = "translateY(-" + (d3 * 80) + "px)"
    w3.classList.remove("correct", "wrong")
}

document.getElementById("up1").addEventListener("click", up_1)
document.getElementById("down1").addEventListener("click", down_1)
document.getElementById("up2").addEventListener("click", up_2)
document.getElementById("down2").addEventListener("click", down_2)
document.getElementById("up3").addEventListener("click", up_3)
document.getElementById("down3").addEventListener("click", down_3)

function start() {
    box1.style.display = "none"
    box2.style.display = "flex"
    box_timer.style.display = "flex"
    out.style.display = "block"

    timer = setInterval(() => {
        timeLeft--

        let minutes = Math.floor(timeLeft / 60)
        let seconds = timeLeft % 60
        if (seconds < 10) {
            seconds = "0" + seconds
        }

        out.textContent = minutes + ":" + seconds

        if (timeLeft <= 0) {
            clearInterval(timer)
            box2.style.display = "none"
            out.style.display = "none"
            box3.style.display = "flex"
            res.textContent = "уууу бездарь"
        }
    }, 1000)
}

startBtn.addEventListener("click", start)

function check() {
    if (d1 == 5) {
        w1.classList.add("correct")
        w1.classList.remove("wrong")
    } else {
        w1.classList.add("wrong")
        w1.classList.remove("correct")
    }

    if (d2 == 8) {
        w2.classList.add("correct")
        w2.classList.remove("wrong")
    } else {
        w2.classList.add("wrong")
        w2.classList.remove("correct")
    }

    if (d3 == 1) {
        w3.classList.add("correct")
        w3.classList.remove("wrong")
    } else {
        w3.classList.add("wrong")
        w3.classList.remove("correct")
    }

    if (d1 == 5 && d2 == 8 && d3 == 1) {
        clearInterval(timer)
        box2.style.display = "none"
        out.style.display = "none"
        box3.style.display = "block"
        res.textContent = "молодец йоу, победа!"
    }
}

checkBtn.addEventListener("click", check)