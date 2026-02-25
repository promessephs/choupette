// 1. Compteur en temps réel
function updateCounter() {
  const start = new Date("2025-02-14T00:00:00");
  const now = new Date();
  const diff = now - start;

  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  document.getElementById("counter").innerHTML =
    `Nous marchons ensemble depuis :<br><strong>${days} jours, ${hours}h ${minutes}m ${seconds}s</strong> 💙`;
}

setInterval(updateCounter, 1000);
updateCounter();

// 2. Pluie de cœurs très douce (6 cœurs toutes les ~12 secondes)
function softConfetti() {
  for (let i = 0; i < 6; i++) {
    const heart = document.createElement('div');
    heart.className = 'confetti';
    heart.innerHTML = '💙';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 4 + 5) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 9000);
  }
}

setInterval(softConfetti, 12000);
setTimeout(softConfetti, 2000); // premier lancement

// 3. Flip des photos (mobile + hover)
document.querySelectorAll('.grid-item').forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

// 4. Cadeau caché
document.getElementById('giftBtn').addEventListener('click', () => {
  const gift = document.getElementById('hidden-gift');
  gift.style.display = gift.style.display === 'block' ? 'none' : 'block';
  softConfetti();
});

// 5. Clic sur le gros cœur → fait monter un cœur
document.getElementById('likeHeart').addEventListener('click', (e) => {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.innerHTML = '💙';
  heart.style.left = (e.clientX - 20) + 'px';
  heart.style.top  = (e.clientY - 20) + 'px';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 3000);
  softConfetti();
});

// 6. Petit mot selon l'heure (fuseau WAT = UTC+1)
function setGreeting() {
  const h = new Date().getHours();
  let txt = "";
  if (h >= 5 && h < 12)    txt = "Bonjour ma belle 💙";
  else if (h >= 12 && h < 18) txt = "Belle journée à toi 💙";
  else if (h >= 18 && h < 22) txt = "Tu me manques déjà 💙";
  else                         txt = "Fais de beaux rêves… 💙";
  
  document.getElementById('greeting').textContent = txt;
}

setGreeting();
setInterval(setGreeting, 600000); // refresh toutes les 10 min