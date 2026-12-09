const cat = document.querySelector('.cat');
const body = document.body;

const modes = [
  { name: 'slow',   duration: 2400,  sound: new Audio('oiai_slow.mov') },
  { name: 'normal', duration: 1800,  sound: new Audio('oiai_normal.mov') },
  { name: 'hyper',  duration: 10000, sound: new Audio('oiai_hyper.mov') }
];

let currentAudio = null;
const modeNames = modes.map(m => m.name);
let spinTimer;

function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
}

function triggerCat() {
  body.classList.remove(...modeNames);
  stopAudio();
  void cat.offsetWidth;

  const randomMode = modes[Math.floor(Math.random() * modes.length)];
  body.classList.add(randomMode.name);

  currentAudio = randomMode.sound;
  currentAudio.play();

  clearTimeout(spinTimer);
  spinTimer = setTimeout(() => {
    body.classList.remove(...modeNames);
    stopAudio();
  }, randomMode.duration);
}