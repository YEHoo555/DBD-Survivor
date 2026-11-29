const perks = [
  { name: "腎上腺素", icon: "img/adrenaline.png" },
  { name: "決死一搏", icon: "img/dead_hard.png" },
  { name: "自我治療", icon: "img/self_care.png" },
  { name: "鋼鐵意志", icon: "img/iron_will.png" },
  { name: "借力", icon: "img/borrowed_time.png" },
  { name: "爆發力", icon: "img/sprint_burst.png" }
];

const slots = document.querySelectorAll(".slot");
const spinBtn = document.getElementById("spinBtn");

const spinStartSound = new Audio("sound/spin_start.mp3");
const spinLoopSound  = new Audio("sound/spin_loop.mp3");
const spinEndSound   = new Audio("sound/spin_end.mp3");
spinLoopSound.loop = true;

let isSpinning = false;
let soundEnabled = true;

function playSound(audio) {
  if (!soundEnabled) return;
  audio.currentTime = 0;
  audio.play();
}

function randomPerk() {
  return perks[Math.floor(Math.random() * perks.length)];
}

function setSlot(slot, perk) {
  slot.innerHTML = `
    <img src="${perk.icon}">
    <span>${perk.name}</span>
  `;
}

function spin() {
  if (isSpinning) return;
  isSpinning = true;

  playSound(spinStartSound);
  if (soundEnabled) {
    spinLoopSound.currentTime = 0;
    spinLoopSound.play();
  }

  slots.forEach(slot => slot.classList.add("spinning")); // CSS 可加模糊/半透明效果

  let counter = 0;
  const interval = setInterval(() => {
    slots.forEach(slot => setSlot(slot, randomPerk()));
    counter++;
    if (counter > 15) { // 跳動次數
      clearInterval(interval);
      spinLoopSound.pause();
      playSound(spinEndSound);

      // 最終結果，不重複
      const chosen = new Set();
      slots.forEach(slot => {
        let perk;
        do {
          perk = randomPerk();
        } while (chosen.has(perk.name));
        chosen.add(perk.name);
        setSlot(slot, perk);
        slot.classList.remove("spinning");
      });

      isSpinning = false;
    }
  }, 100); // 每格切換速度
}


