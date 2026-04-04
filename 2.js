// Typing Effect
const texts = ["Web Developer", "AI Learner", "Future SDE"];
let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function type() {
  current = texts[i];

  if (!isDeleting) {
    document.querySelector(".typing").textContent = current.substring(0, j++);
    if (j > current.length) {
      isDeleting = true;
      setTimeout(type, 1000);
      return;
    }
  } else {
    document.querySelector(".typing").textContent = current.substring(0, j--);
    if (j < 0) {
      isDeleting = false;
      i = (i + 1) % texts.length;
    }
  }
  setTimeout(type, 100);
}
type();

// Scroll Animation
const faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
  faders.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});


function showInfo(type) {
  const box = document.getElementById("info-box");

  if (type === "edu") {
    box.innerHTML = "2017 -> 10th,     2019  -> 12th     persent -> bachlor of computer application ."; 
  } 
  else if (type === "pos") {
    box.innerHTML = "Your current position details...";
  } 
  else if (type === "ability") {
    box.innerHTML = "Your skills and abilities...";
  }
}


function openTab(tabName){

let tabs = document.querySelectorAll(".tab");
let contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab=>{
tab.classList.remove("active");
});

contents.forEach(content=>{
content.classList.remove("active");
});

document.getElementById(tabName).classList.add("active");

event.target.classList.add("active");
}


function showInfo(event, id){

let buttons = document.querySelectorAll(".tab-btn");
let contents = document.querySelectorAll(".info-content");

buttons.forEach(btn=>{
btn.classList.remove("active");
});

contents.forEach(content=>{
content.classList.remove("active");
});

document.getElementById(id).classList.add("active");
event.target.classList.add("active");
}

// Modal Functions
function openModal() {
  const modal = document.getElementById("profileModal");
  const profileImg = document.getElementById("profileImg");
  
  profileImg.src = "./1709607096238.jpg.jpeg";
  
  modal.style.display = "block";
}

function closeModal() {
  const modal = document.getElementById("profileModal");
  modal.style.display = "none";
}
