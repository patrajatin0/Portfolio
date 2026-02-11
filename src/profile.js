
const theme = document.getElementById("theme")
const navigate = document.getElementById("navigate")
const bgtheme = document.getElementById("bgtheme")

theme.addEventListener("click", function () {


    if (navigate.style.marginLeft === "auto" && navigate.innerText === "☀️" && bgtheme.style.backgroundColor === "white" && theme.style.backgroundColor === "white") {
        navigate.style.marginLeft = "0"
        navigate.innerText = "🌙"
        theme.style.backgroundColor = "black"
        bgtheme.style.backgroundColor = "black"


    } else {
        navigate.style.marginLeft = "auto"
        navigate.innerText = "☀️"
        bgtheme.style.backgroundColor = "white"
        theme.style.backgroundColor = "white"


    }

})

const skill = document.getElementById("skill")
const skillUpdate = document.getElementById("skillupdate")
skill.addEventListener("click", function () {

    if (skillUpdate.style.display === "block") {
        skillUpdate.style.display = "none"
    } else {
        skillUpdate.style.display = "block"
    }


})

const experience = document.getElementById("experience")
const expreienceUpdate = document.getElementById("expreienceUpdate")

experience.addEventListener("click", function () {
    if (expreienceUpdate.style.display === "block") {
        expreienceUpdate.style.display = "none"
    } else {
        expreienceUpdate.style.display = "block"
    }
})
const updates = document.getElementById("updates")
const newUpdates = document.getElementById("newUpdates")
updates.addEventListener("click", function () {
    if (newUpdates.style.display === "block") {
        newUpdates.style.display = "none"
    } else {
        newUpdates.style.display = "block"
    }
})

