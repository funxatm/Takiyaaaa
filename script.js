const nameCard = document.getElementById('nameCard');
const apologyCard = document.getElementById('apologyCard');
const nicknameInput = document.getElementById('nickname');
const submitName = document.getElementById('submitName');
const apologyText = document.getElementById('apologyText');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const popup = document.getElementById('popup');
const heartsContainer = document.getElementById('hearts');
const popupTitle = document.getElementById('popupTitle');
const popupMsg = document.getElementById('popupMsg');

let noScale = 1.0;
let yesScale = 1.0;
let nickname = '';

submitName.addEventListener('click', () => {
  nickname = nicknameInput.value.trim();
  if (!nickname) {
	alert('tulis nama dulu');
	return;
  }

  nameCard.style.display = 'none';
  apologyCard.style.display = 'block';

  const apologyTitle = apologyCard.querySelector('h1');
  apologyTitle.textContent = `${nickname}, kmau kaya kntol`;

  apologyText.innerHTML = `benar" kaya kontol`;
});

noBtn.addEventListener('click', () => {
  noScale -= 0.1;
  if (noScale < 0.3) noScale = 0.3;
  yesScale += 0.1;
  if (yesScale > 1.8) yesScale = 1.8;
  noBtn.style.transform = `scale(${noScale})`;
  yesBtn.style.transform = `scale(${yesScale})`;
});

yesBtn.addEventListener('click', () => {
  popup.classList.add('active');
  popupTitle.textContent = `Makasih terlah menjadi BPO, ${nickname} `;
  popupMsg.textContent = `tapi kamu kntol`;
  generateHearts();
  setTimeout(() => {
	popup.classList.remove('active');
	noScale = 1;
	yesScale = 1;
	noBtn.style.transform = `scale(1)`;
	yesBtn.style.transform = `scale(1)`;
  }, 5000);
});

function generateHearts() {
  for (let i = 0; i < 15; i++) {
    const emoji = document.createElement('div');

    emoji.className = 'middle-finger';
    emoji.textContent = '🖕🏻';
    
    emoji.style.left = `${Math.random() * 300 - 150}px`;
    emoji.style.top = `${Math.random() * 80 - 40}px`;
    emoji.style.animationDelay = `${Math.random() * 0.3}s`;

    heartsContainer.appendChild(emoji);

    setTimeout(() => emoji.remove(), 2000);
  }
}
