const password = "SnehaNitin123"; // Change this to any password

const entered = prompt("❤️ Enter the secret password to open this website:");

if (entered !== password) {
    document.body.innerHTML = `
        <div style="
            display:flex;
            justify-content:center;
            align-items:center;
            height:100vh;
            background:#111;
            color:white;
            font-family:Arial;
            text-align:center;
            font-size:24px;">
            ❌ Wrong Password
        </div>`;
    throw new Error("Access Denied");
}
const text = "I know I made mistakes, but my love for you has never changed. Please forgive me Bobo, IloveYou Soo much baby ❤️";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 60);
    }
}
typing();


// Relationship Counter
const startDate = new Date("2024-05-08");

function updateCounter() {
    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    document.getElementById("counter").innerHTML =
        `${days} Days ${hours} Hours ${minutes} Minutes`;
}

setInterval(updateCounter, 1000);
updateCounter();


// Music Button
const music = document.getElementById("bgmusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.onclick = function () {

    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "⏸ Pause Music";
    } else {
        music.pause();
        musicBtn.innerHTML = "🎵 Play Music";
    }

};


// Forgive Button
document.getElementById("forgiveBtn").onclick = function () {

    document.getElementById("popup").style.display = "flex";

    for (let i = 0; i < 100; i++) {

        let heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.className = "heart";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize = (20 + Math.random() * 30) + "px";

        heart.style.animationDuration = (3 + Math.random() * 5) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8000);

    }

};


function closePopup() {

    document.getElementById("popup").style.display = "none";

}


// Floating Hearts
function createHeart() {

    let heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 400);