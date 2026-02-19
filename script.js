// Open Invite
function openInvite() {
  document.getElementById("bellSound").play();
  document.getElementById("inviteScreen").style.display = "none";
}

// Countdown
const weddingDate = new Date("March 10, 2026 00:00:00").getTime();

setInterval(function () {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

  document.getElementById("countdown").innerHTML =
    days + " Days " + hours + " Hours " + minutes + " Minutes 💍";

  if (distance < 0) startFireworks();
}, 1000);

// Slideshow
let slideIndex = 0;
showSlides();
function showSlides() {
  let slides = document.getElementsByClassName("slides");
  for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}

// Scroll Reveal
window.addEventListener("scroll", function() {
  document.querySelectorAll(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100)
      el.classList.add("active");
  });
});

// Tamil Toggle
function setTamil() {
  document.getElementById("welcomeText").innerText = "நீங்கள் அழைக்கப்பட்டுள்ளீர்கள் 💌";
}

function setEnglish() {
  document.getElementById("welcomeText").innerText = "You Are Invited 💌";
}

// Simple Fireworks
function startFireworks() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  for (let i = 0; i < 100; i++) {
    ctx.fillStyle = "hsl(" + Math.random() * 360 + ",100%,50%)";
    ctx.beginPath();
    ctx.arc(Math.random() * canvas.width,
            Math.random() * canvas.height,
            5, 0, Math.PI * 2);
    ctx.fill();
  }
}

// RSVP (Replace with Google Script URL)
document.getElementById("rsvpForm").addEventListener("submit", function(e){
  e.preventDefault();

  fetch("YOUR_GOOGLE_SCRIPT_URL", {
    method: "POST",
    body: JSON.stringify({
      name: e.target[0].value,
      email: e.target[1].value,
      attending: e.target[2].value
    })
  });

  document.getElementById("responseMessage").innerText =
    "Your RSVP is recorded 💕";
});
