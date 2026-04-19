window.onload = function() {
    alert("Hello!");
    setInterval(() => location.reload(), 30000);
};

function showMoreInfo() {
    document.getElementById("more-info").style.display = "block";
}

function changeImage() {
    document.getElementById("profile-img").src = "img/pfp2.png";
}

function resetImage() {
    document.getElementById("profile-img").src = "img/pfp.jpg";
}

function greetUser() {
    let name = document.getElementById("name-input").value;
    document.getElementById("greeting").innerText = `Greetings, ${name}!`;
}

function changeColors() {
    let textColors = ["#FF5733", "#33FF57", "#3357FF", "#F3FF33", "#FF33F6", "#33F6FF", "#FFD700", "#00D4FF", "#FF4500"];
    let bgColors = ["#3D348B", "#5B2A86", "#1B1A55", "#A084E8", "#C084FC", "#6A0572", "#ECECEC", "#F8F8F8", "#1C1C1C"];
    
    let randomTextColor = textColors[Math.floor(Math.random() * textColors.length)];
    let randomBgColor;

    do {
        randomBgColor = bgColors[Math.floor(Math.random() * bgColors.length)];
    } while (randomBgColor === randomTextColor);

    document.body.style.color = randomTextColor;
    document.body.style.backgroundColor = randomBgColor;
}

setInterval(changeColors, 7000);

let isMoved = false;

function moveElement() {
    const heart = document.getElementById("moving-heart");
    heart.style.left = isMoved ? "10px" : "90%";
    isMoved = !isMoved;
}

setInterval(moveElement, 2000);
