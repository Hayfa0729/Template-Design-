const quotes = [
  "It does not do to dwell on dreams and forget to live.",
  "It is our choices that show what we truly are.",
  "Happiness can be found even in the darkest times.",
  "We are only as strong as we are united.",
  "The ones that love us never really leave us."
];

function newQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").textContent = quotes[random];
}

function showAlways() {
  const q = document.getElementById("quote");
  q.textContent = "After all this time?";
  setTimeout(() => {
    q.textContent = "Always.";
  }, 1400);
}

function toggleMusic() {
  const music = document.getElementById("bgMusic");
  music.paused ? music.play() : music.pause();
}