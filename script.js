const sound = document.getElementById("welcomeSound");
const welcomeText = document.getElementById("welcomeText");
const startButton = document.getElementById("startButton");

const loginBtn = document.getElementById("loginBtn");
const modal = document.getElementById("loginModal");
const closeBtn = document.getElementById("closeModal");
const form = document.getElementById("registerForm");
const userArea = document.getElementById("userArea");

let played = false;

// تشغيل الصوت عند الضغط على welcome text
welcomeText.addEventListener("click", () => {
  if(!played){ sound.play(); played = true; }
});

// فتح modal
loginBtn.addEventListener("click", e => {
  e.preventDefault();
  modal.style.display = "flex";
});

// اغلاق modal
closeBtn.addEventListener("click", () => { modal.style.display = "none"; });
window.addEventListener("click", e => { if(e.target==modal) modal.style.display="none"; });

// تسجيل المستخدم
form.addEventListener("submit", e => {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const avatar = document.querySelector('input[name="avatar"]:checked').value;

  // حفظ في sessionStorage فقط
  sessionStorage.setItem("username", username);
  sessionStorage.setItem("avatar", avatar);

  showUser();
  modal.style.display = "none";

  welcomeText.style.display = "none";
  startButton.style.display = "inline-block";
});

// عرض اسم المستخدم والفيجر
function showUser(){
  const username = sessionStorage.getItem("username");
  const avatar = sessionStorage.getItem("avatar");

  if(username && avatar){
    loginBtn.style.display = "none";
    let emoji = "🐱";
    if(avatar=="lion") emoji="🦁";
    if(avatar=="fox") emoji="🦊";
    userArea.innerHTML = `<span>${emoji}</span> ${username}`;
  }
}

// استدعاء عند تحميل الصفحة
showUser();

// زر Start
startButton.addEventListener("click", () => {
  window.location.href = "subjects.html";
});



