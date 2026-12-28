const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const hint = document.getElementById('envelope-hint');
const toast = document.getElementById('toast');
const shareStatus = document.getElementById('share-status');
let opened = false;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

envelope.addEventListener('click', () => {
  opened = !opened;
  envelope.classList.toggle('open', opened);
  letter.classList.toggle('show', opened);
  hint.innerHTML = opened ? 'YOUR LITTLE NOTE IS OPEN <span>♡</span>' : 'TAP THE ENVELOPE TO OPEN YOUR WISH <span>↗</span>';
  if (opened) {
    setTimeout(() => letter.scrollIntoView({behavior:'smooth', block:'nearest'}), 180);
    burst(window.innerWidth / 2, window.innerHeight * .48, 85);
  }
});

const vibeMessages = {
  success: '✧ May your hard work turn into proud moments and your boldest plans become real.',
  peace: '✧ May you protect your peace, find joy in the little things, and feel at home in your own life.',
  adventure: '✧ May new places, unexpected opportunities, and unforgettable stories find their way to you.',
  joy: '✧ May your calendar fill with good people, spontaneous plans, and laughter that lasts.'
};
document.querySelectorAll('.vibe-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.vibe-card').forEach(item => item.classList.remove('selected'));
    card.classList.add('selected');
    document.getElementById('vibe-result').innerHTML = `<span>✧</span>${vibeMessages[card.dataset.vibe]}`;
    burst(window.innerWidth / 2, window.innerHeight * .67, 45);
  });
});

const wishes = [
  '“May the little things become your biggest reasons to be happy.”',
  '“May you meet the version of yourself you have been working towards.”',
  '“May your days feel lighter, your dreams feel closer, and your heart feel fuller.”',
  '“May the right doors open, the wrong worries fade, and beautiful moments find you.”',
  '“May you have the courage to begin, the patience to grow, and the joy to celebrate.”'
];
let lastWish = 0;
document.getElementById('random-wish').addEventListener('click', () => {
  let next;
  do { next = Math.floor(Math.random() * wishes.length); } while (next === lastWish);
  lastWish = next;
  const el = document.getElementById('random-message');
  el.style.opacity = 0;
  setTimeout(() => { el.textContent = wishes[next]; el.style.opacity = 1; }, 180);
});

document.getElementById('share-btn').addEventListener('click', async () => {
  const data = {
    title: 'A Little New Year Magic ✨',
    text: 'I made a little New Year experience for you. Open it and pick your 2027 energy! Happy New Year ✨',
    url: window.location.href
  };
  try {
    if (navigator.share) {
      await navigator.share(data);
      shareStatus.textContent = 'A little happiness is on its way ✨';
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(`${data.text}\n${data.url}`);
      shareStatus.textContent = 'Link and message copied. Send them some good vibes ✨';
      showToast('Wish copied to clipboard ✨');
    } else {
      showToast('Copy your website link from the address bar to share it.');
    }
  } catch (err) {
    if (err.name !== 'AbortError') showToast('Copy the website link and share the magic ✨');
  }
});

document.getElementById('spark-btn').addEventListener('click', () => {
  burst(window.innerWidth / 2, window.innerHeight * .3, 150);
  showToast('A little sparkle, just for you ✨');
});

// Lightweight canvas confetti; no library required.
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let pieces = [];
function resizeCanvas() { canvas.width = window.innerWidth * devicePixelRatio; canvas.height = window.innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0); }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
function burst(x, y, count) {
  const colors = ['#f4dca4','#ffffff','#c8b9ff','#e8b8b8','#b8d9c2'];
  for (let i=0;i<count;i++) {
    const angle = Math.random()*Math.PI*2, speed = 2+Math.random()*6;
    pieces.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-2,life:65+Math.random()*45,size:3+Math.random()*5,rot:Math.random()*6,spin:(Math.random()-.5)*.2,color:colors[Math.floor(Math.random()*colors.length)]});
  }
}
function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  pieces = pieces.filter(p => p.life>0);
  for (const p of pieces) {
    p.x+=p.vx;p.y+=p.vy;p.vy+=.075;p.vx*=.99;p.rot+=p.spin;p.life--;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=Math.min(1,p.life/22);ctx.fillStyle=p.color;ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*1.5);ctx.restore();
  }
  requestAnimationFrame(animate);
}
animate();
