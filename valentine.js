// Starfield animation
var canvas = document.getElementById("starfield");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var context = canvas.getContext("2d", { willReadFrequently: true });
var stars = 500;
var colorrange = [300, 320, 340]; // Pink hues
var starArray = [];

function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Initialize stars with random opacity values
for (var i = 0; i < stars; i++) {
    var x = Math.random() * canvas.offsetWidth;
    var y = Math.random() * canvas.offsetHeight;
    var radius = Math.random() * 1.2;
    var hue = colorrange[getRandom(0, colorrange.length - 1)];
    var sat = getRandom(50, 100);
    var opacity = Math.random();
    starArray.push({ x, y, radius, hue, sat, opacity });
}

var baseFrame = context.getImageData(0, 0, window.innerWidth, window.innerHeight);

function drawStars() {
    for (var i = 0; i < stars; i++) {
        var star = starArray[i];
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, 360);
        context.fillStyle = "hsla(" + star.hue + ", " + star.sat + "%, 88%, " + star.opacity + ")";
        context.fill();
    }
}

function updateStars() {
    for (var i = 0; i < stars; i++) {
        if (Math.random() > 0.99) {
            starArray[i].opacity = Math.random();
        }
    }
}

function draw() {
    context.putImageData(baseFrame, 0, 0);
    drawStars();
    updateStars();
    window.requestAnimationFrame(draw);
}

window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    baseFrame = context.getImageData(0, 0, window.innerWidth, window.innerHeight);
});

window.requestAnimationFrame(draw);

// Button logic
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const buttonsContainer = document.getElementById("buttonsContainer");

let yesSize = 50;
let noSize = 50;
let clickCount = 0;
const maxClicks = 10;

// Set initial sizes
yesButton.style.height = yesSize + "px";
yesButton.style.width = (yesSize * 2.5) + "px";
yesButton.style.fontSize = (yesSize / 2.5) + "px";
yesButton.style.padding = "0";

noButton.style.height = noSize + "px";
noButton.style.width = (noSize * 2) + "px";
noButton.style.fontSize = (noSize / 2.5) + "px";
noButton.style.padding = "0";

// Position No button initially
noButton.style.left = "auto";
noButton.style.top = "auto";
noButton.style.position = "relative";

// Yes button click - redirect to WhatsApp
yesButton.addEventListener("click", () => {
    window.location.href = "https://wa.me/923131022099?text=Yes!%20I%20will%20be%20your%20Valentine!%20%E2%9D%A4";
});

// No button click - shrink and move randomly
noButton.addEventListener("click", (e) => {
    e.preventDefault();
    clickCount++;
    
    if (clickCount <= maxClicks) {
        // Shrink No button
        noSize = Math.max(5, noSize - 5);
        noButton.style.height = noSize + "px";
        noButton.style.width = (noSize * 2) + "px";
        noButton.style.fontSize = Math.max(8, noSize / 2.5) + "px";
        
        // Grow Yes button significantly
        yesSize += 20;
        yesButton.style.height = yesSize + "px";
        yesButton.style.width = (yesSize * 2.5) + "px";
        yesButton.style.fontSize = (yesSize / 2.5) + "px";
        
        // Move No button to random position after first click
        if (clickCount > 1) {
            noButton.style.position = "fixed";
            const maxX = window.innerWidth - noSize * 2 - 20;
            const maxY = window.innerHeight - noSize - 20;
            const randomX = Math.random() * maxX + 10;
            const randomY = Math.random() * maxY + 10;
            
            noButton.style.left = randomX + "px";
            noButton.style.top = randomY + "px";
        }
        
        // Hide No button after 10 clicks
        if (clickCount >= maxClicks) {
            noButton.style.display = "none";
        }
        
        // Make Yes button cover the page when big enough
        if (yesSize > 150) {
            yesButton.style.position = "fixed";
            yesButton.style.top = "50%";
            yesButton.style.left = "50%";
            yesButton.style.transform = "translate(-50%, -50%)";
            yesButton.style.width = "90vw";
            yesButton.style.height = "80vh";
            yesButton.style.fontSize = "clamp(50px, 12vw, 100px)";
            yesButton.style.maxWidth = "none";
            yesButton.style.zIndex = "200";
        }
    }
});

// Mobile touch support for No button movement
noButton.addEventListener("touchstart", (e) => {
    e.preventDefault();
    noButton.click();
});
