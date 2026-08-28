// =================================
// الباسورد - غيّريه هنا
// =================================

const PASSWORD = "love";


// =================================
// شاشة الباسورد
// =================================

const passwordScreen = document.getElementById("passwordScreen");
const passwordInput = document.getElementById("passwordInput");
const togglePassword = document.getElementById("togglePassword");
const passwordError = document.getElementById("passwordError");
const openStoryBtn = document.getElementById("openStoryBtn");
const welcomeScreen = document.getElementById("welcomeScreen");
const welcomeNextBtn = document.getElementById("welcomeNextBtn");
const site = document.getElementById("site");


// إنشاء الجزيئات والقلوب والنجوم
createPasswordParticles();
createPasswordHearts();
createPasswordStars();


// تبديل رؤية الباسورد
togglePassword.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.textContent = "🙈";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "👁️";
  }
});


// فتح الحكاية
openStoryBtn.addEventListener("click", checkPassword);


// الضغط على Enter
passwordInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    checkPassword();
  }
});


function checkPassword() {
  const enteredPassword = passwordInput.value;

  if (enteredPassword === PASSWORD) {
    // الباسورد صح
    correctPassword();
  } else {
    // الباسورد غلط
    wrongPassword();
  }
}


function wrongPassword() {
  passwordInput.classList.add("error");
  passwordError.classList.add("show");

  // إزالة الخطأ بعد 3 ثواني
  setTimeout(() => {
    passwordInput.classList.remove("error");
    passwordError.classList.remove("show");
  }, 3000);
}


function correctPassword() {
  // تعطيل الزر
  openStoryBtn.disabled = true;

  // زيادة سطوع القلب
  const heartMain = document.querySelector(".heart-main");
  const heartGlow = document.querySelector(".heart-glow");

  heartMain.style.animation = "heartBeat 0.8s ease-in-out infinite";
  heartGlow.style.animation = "glowPulse 1s ease-in-out infinite";

  // زيادة سطوع الجزيئات
  const particles = document.querySelectorAll(".password-particle");
  particles.forEach(p => {
    p.style.opacity = "0.8";
  });

  // بدء القلوب تطفو
  startFloatingHearts();

  // تحول الشاشة لوردي/أبيض
  setTimeout(() => {
    passwordScreen.style.background = "linear-gradient(135deg, #fff9f0, #ffeef5)";
    passwordScreen.style.transition = "background 1.5s ease";
  }, 500);

  // إخفاء شاشة الباسورد وإظهار الترحيب
  setTimeout(() => {
    passwordScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");
  }, 1500);
}


// زر التالي في رسالة الترحيب
welcomeNextBtn.addEventListener("click", showMainSite);


function showMainSite() {
  welcomeScreen.classList.add("hidden");
  site.classList.remove("hidden");

  // تشغيل الوظائف الأخرى
  startTypewriter();
  createHearts();
}


function createPasswordParticles() {
  const container = document.querySelector(".password-particles");

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("div");
    particle.className = "password-particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 4 + "s";
    container.appendChild(particle);
  }
}


function createPasswordHearts() {
  const container = document.querySelector(".password-hearts");

  for (let i = 0; i < 10; i++) {
    const heart = document.createElement("div");
    heart.className = "password-heart-float";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDelay = Math.random() * 8 + "s";
    container.appendChild(heart);
  }
}


function createPasswordStars() {
  const container = document.querySelector(".password-stars");

  for (let i = 0; i < 20; i++) {
    const star = document.createElement("div");
    star.className = "password-star";
    star.textContent = "⭐";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    container.appendChild(star);
  }
}


function startFloatingHearts() {
  const container = document.querySelector(".password-hearts");

  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "password-heart-float";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.bottom = "-20px";
    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 8000);
  }, 500);
}


// =================================
// باقي العناصر
// =================================

const musicBtn =
  document.getElementById("musicBtn");

const audio =
  document.getElementById("audio");

const openMessageBtn =
  document.getElementById("openMessageBtn");

const hiddenMessage =
  document.getElementById("hiddenMessage");

const messageText =
  document.getElementById("messageText");

const yesBtn =
  document.getElementById("yesBtn");

const ofCourseBtn =
  document.getElementById("ofCourseBtn");

const surprise =
  document.getElementById("surprise");


// =================================
// غيّري التاريخ هنا
// =================================

const startDate =
  new Date("2023-10-28T00:00:00");


// =================================
// الرسائل المخفية
// =================================

const messages = [
  "بحبك يكل حاجه في حياتي وحقك عليا لو ضايقتك تعالي نفتكر كل حاجه بينا هنا ونبدء بدايه جديده ❤",
  "معاك الدنيا احلي كتير",
  "بحبك اوى",
  "ربنا يخليك ليا",
  "مهما هقولك بحبك ازاي مش هوفيك بحقك"
];

let currentMessageIndex = 0;


// =================================
// Typewriter Effect
// =================================

function startTypewriter() {
  const typewriterText = document.getElementById("typewriterText");
  const fullText = typewriterText.innerHTML;
  let index = 0;

  typewriterText.innerHTML = "";

  function type() {
    if (index < fullText.length) {
      typewriterText.innerHTML += fullText[index];
      index++;
      setTimeout(type, 30);
    }
  }

  setTimeout(type, 1000);
}


// =================================
// رسائل مخفية
// =================================

openMessageBtn.addEventListener(
  "click",
  () => {
    messageText.textContent = messages[currentMessageIndex];
    hiddenMessage.classList.add("show");

    currentMessageIndex = (currentMessageIndex + 1) % messages.length;

    // تغيير نص الزر
    if (currentMessageIndex === 0) {
      openMessageBtn.textContent = "رسالة أخرى ❤️";
    }
  }
);




// =================================
// الموسيقى
// =================================

musicBtn.addEventListener(
  "click",
  async () => {

    try {

      if (audio.paused) {

        await audio.play();

        musicBtn.textContent =
          "⏸ إيقاف الموسيقى";

      }

      else {

        audio.pause();

        musicBtn.textContent =
          "▶ تشغيل الموسيقى";

      }

    }

    catch (error) {

      alert(
        "ضعي ملف الأغنية داخل music/song.mp3"
      );

    }

  }
);


// =================================
// العداد
// =================================

function updateCounter() {

  const now =
    new Date();

  let diff =
    Math.max(
      0,
      now - startDate
    );


  const seconds =
    Math.floor(diff / 1000);


  const days =
    Math.floor(
      seconds / 86400
    );


  const hours =
    Math.floor(
      (seconds % 86400) / 3600
    );


  const minutes =
    Math.floor(
      (seconds % 3600) / 60
    );


  const secs =
    seconds % 60;


  document.getElementById(
    "days"
  ).textContent = days;


  document.getElementById(
    "hours"
  ).textContent = hours;


  document.getElementById(
    "minutes"
  ).textContent = minutes;


  document.getElementById(
    "seconds"
  ).textContent = secs;

}


updateCounter();


setInterval(
  updateCounter,
  1000
);


// =================================
// السؤال الأخير والمفاجأة
// =================================

yesBtn.addEventListener(
  "click",
  showSurprise
);

ofCourseBtn.addEventListener(
  "click",
  showSurprise
);


function showSurprise() {
  surprise.classList.remove("hidden");

  // إنشاء قلوب متحركة
  createSurpriseHearts();

  // إنشاء نجوم متلألئة
  createSurpriseStars();
}


function createSurpriseHearts() {
  const heartsContainer = document.querySelector(".surprise-hearts");

  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.className = "surprise-heart-item";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.top = Math.random() * 100 + "%";
    heart.style.animationDelay = Math.random() * 2 + "s";
    heartsContainer.appendChild(heart);
  }
}


function createSurpriseStars() {
  const starsContainer = document.querySelector(".surprise-stars");

  for (let i = 0; i < 30; i++) {
    const star = document.createElement("div");
    star.className = "surprise-star";
    star.textContent = "⭐";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 2 + "s";
    starsContainer.appendChild(star);
  }
}


// =================================
// القلوب المتحركة
// =================================

function createHearts() {

  setInterval(() => {

    const h =
      document.createElement(
        "div"
      );


    h.className =
      "floating-heart";


    h.textContent =
      ["♥", "❤", "♡"][
      Math.floor(
        Math.random() * 3
      )
      ];


    h.style.left =
      Math.random() * 100 + "vw";


    h.style.fontSize =
      (14 + Math.random() * 22)
      + "px";


    h.style.animationDuration =
      (4 + Math.random() * 4)
      + "s";


    document.body.appendChild(h);


    setTimeout(() => {

      h.remove();

    }, 8000);

  }, 700);

}


// =================================
// Love Letter Effect for Photos
// =================================

const polaroids = document.querySelectorAll(".polaroid");

polaroids.forEach(polaroid => {
  polaroid.addEventListener("click", function () {
    if (this.classList.contains("opening")) return;

    const message = this.getAttribute("data-message");
    const title = this.getAttribute("data-title");

    openLoveLetter(this, title, message);
  });
});

function openLoveLetter(polaroid, title, message) {
  polaroid.classList.add("opening");

  // Create love letter element
  const letter = document.createElement("div");
  letter.className = "love-letter";

  // Create particles container
  const particles = document.createElement("div");
  particles.className = "letter-particles";

  // Add particles
  for (let i = 0; i < 8; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 2 + "s";
    particles.appendChild(particle);
  }

  // Add mini hearts
  for (let i = 0; i < 3; i++) {
    const miniHeart = document.createElement("div");
    miniHeart.className = "floating-heart-mini";
    miniHeart.textContent = "❤️";
    miniHeart.style.left = Math.random() * 100 + "%";
    miniHeart.style.top = Math.random() * 100 + "%";
    miniHeart.style.animationDelay = Math.random() * 2 + "s";
    particles.appendChild(miniHeart);
  }

  // Create letter content
  const letterContent = `
    <div class="love-letter-title">${title}</div>
    <div class="love-letter-message">${message}</div>
    <div class="love-letter-heart">❤️</div>
    <button class="close-letter-btn">إغلاق</button>
  `;

  letter.innerHTML = letterContent;
  letter.appendChild(particles);

  polaroid.appendChild(letter);

  // Add close button functionality
  const closeBtn = letter.querySelector(".close-letter-btn");
  closeBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    closeLoveLetter(polaroid, letter);
  });
}

function closeLoveLetter(polaroid, letter) {
  letter.style.animation = "letterOpen 0.6s ease reverse forwards";

  setTimeout(() => {
    letter.remove();
    polaroid.classList.remove("opening");

    // Reset photo and caption
    const img = polaroid.querySelector("img");
    const caption = polaroid.querySelector(".polaroid-caption");

    img.style.animation = "none";
    img.style.opacity = "1";
    img.style.transform = "scale(1)";

    caption.style.animation = "none";
    caption.style.opacity = "1";
  }, 600);
}
