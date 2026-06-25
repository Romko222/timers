// task 1

let timeLeft = 60

const timer = setInterval(() => {
    timeLeft--

    console.log(`Залишилось: ${timeLeft} хв.`)

    if (timeLeft === 30) {
        alert("Залишилось менше половини часу!")
    }

    if (timeLeft === 0) {
        clearInterval(timer)
        alert("Час вийшов!")
    }
}, 60000)

// task 2 

const button = document.getElementById("startBtn")
const p = document.getElementById("p")

button.addEventListener("click", () => {
    p.textContent = " "
    button.disabled = true
    let timeLeftms = 30
    const timerms = setInterval(() => {
        timeLeftms--

        if (timeLeftms === 10) {
            p.textContent = "Залишилось 10 секунд!"
        }

        if (timeLeftms <= 0) {
            clearInterval(timerms)
            p.textContent = "Час вийшов!"
            button.disabled = false
        }
    }, 1000) // якщо віднімати кожну мілісекунду, то воно чомусь робить не за 30, а за 90 секунд
})