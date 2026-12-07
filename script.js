// 1. Dark Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// 2. Hobby Gallery Loop
const hobbies = [
  {
    icon: "💻",
    title: "Web Development & Python",
    desc: "Building responsive websites and learning Python programming at Seoul Theological University."
  },
  {
    icon: "🏍️",
    title: "Touring Motorcycles",
    desc: "Exploring touring bike routes and engineering specs across South Korea."
  },
  {
    icon: "♟️",
    title: "Strategy & Board Games",
    desc: "Playing digital board games, Catan, and analytical card strategy."
  },
  {
    icon: "🍛",
    title: "Home Cooking",
    desc: "Preparing South Asian and Korean dishes from scratch."
  }
];

let currentHobbyIndex = 0;

function renderHobby() {
  const hobby = hobbies[currentHobbyIndex];
  document.getElementById("hobby-icon").textContent = hobby.icon;
  document.getElementById("hobby-title").textContent = hobby.title;
  document.getElementById("hobby-desc").textContent = hobby.desc;
  document.getElementById("hobby-counter").textContent = `${currentHobbyIndex + 1} / ${hobbies.length}`;
}

document.getElementById("next-btn").addEventListener("click", () => {
  // Modulo (%) operator loops back to 0 at the end
  currentHobbyIndex = (currentHobbyIndex + 1) % hobbies.length;
  renderHobby();
});

document.getElementById("prev-btn").addEventListener("click", () => {
  currentHobbyIndex = (currentHobbyIndex - 1 + hobbies.length) % hobbies.length;
  renderHobby();
});

// 3. D-Day Counter (Set to your birthday: September 14)
function updateDDay() {
  const birthMonth = 9; // September
  const birthDay = 14;  // 14th

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let targetYear = today.getFullYear();
  let targetDate = new Date(targetYear, birthMonth - 1, birthDay);

  // If birthday already passed this year, count down to next year
  if (targetDate < today) {
    targetYear += 1;
    targetDate = new Date(targetYear, birthMonth - 1, birthDay);
  }

  const diffTime = targetDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const displayEl = document.getElementById("dday-display");
  const targetTextEl = document.getElementById("dday-target-text");

  if (diffDays === 0) {
    displayEl.textContent = "D-DAY! Happy Birthday! 🎉";
  } else {
    displayEl.textContent = `D-${diffDays}`;
  }
  targetTextEl.textContent = `Target Date: ${targetDate.toDateString()}`;
}

updateDDay();

// 4. Interactive Guestbook Form
const guestbookForm = document.getElementById("guestbook-form");
const guestbookList = document.getElementById("guestbook-list");

guestbookForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameInput = document.getElementById("guest-name");
  const msgInput = document.getElementById("guest-message");

  const li = document.createElement("li");
  li.innerHTML = `<strong>${nameInput.value}:</strong> ${msgInput.value}`;
  guestbookList.prepend(li);

  nameInput.value = "";
  msgInput.value = "";
});