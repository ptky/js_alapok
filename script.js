function kepcsere() {
    let kepSrc = document.getElementById("kep")
    console.log(kepSrc)
    let macska = "kepek/macska.avif"
    let horcsog = "kepek/horcsog.webp"
    console.log(kepSrc.src.endsWith("macska.avif"))
    if (kepSrc.src.endsWith("horcsog.webp")) {
        kepSrc.src = macska
        console.log(kepSrc)
    }
    else {
        kepSrc.src = horcsog
    }
}

function alertuzenet() {
    let txt = document.getElementById("szoveg").innerHTML
    alert(txt)
}

function bekezdescsere() {
    let szoveg = document.getElementById("szoveg2")
    szoveg.innerHTML = "nagyon tesztik a javascript, csak nehéz mert ilyen python és c# mix feelingje van.";
}
let help = 0
function elrejt() {
    let szoveg = document.getElementById("szoveg")
    if (help == 0) {
        szoveg.style.display = "none";
        help = 1
    }
    else {
        szoveg.style.display = "block";
        help = 0
    }
}

let start = false
let clicks = 0

function szamlalo() {
    darab = document.getElementById("darab")
    szoveg = document.getElementById("szamlaloszoveg")
    if (start == false) {
        szoveg.style.display = "block";
        darab.style.display = "block";
        start = true
        clicks+=1
        darab.innerHTML = clicks
    }
    else {
        clicks+=1
        darab.innerHTML = clicks
    }

}