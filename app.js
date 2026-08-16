const games = [
  {name:"Sky Racers", category:"Racing", icon:"🏎️", desc:"Fast browser-ready racing prototype."},
  {name:"Neon Arena", category:"Action", icon:"⚡", desc:"Arcade action built for quick matches."},
  {name:"Kingdom Tactics", category:"Strategy", icon:"♟️", desc:"Plan, build and outsmart your opponent."},
  {name:"Pixel Quest", category:"Arcade", icon:"🕹️", desc:"A classic-style adventure prototype."},
  {name:"Galaxy Run", category:"Action", icon:"🚀", desc:"Explore a colorful space adventure."},
  {name:"Drift City", category:"Racing", icon:"🏁", desc:"Drift through a futuristic city."}
];

const grid = document.getElementById("gamesGrid");
const search = document.getElementById("search");
const filters = document.getElementById("filters");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");

function render() {
  const active = document.querySelector(".filter.active").dataset.category;
  const q = search.value.trim().toLowerCase();
  const result = games.filter(g =>
    (active === "All" || g.category === active) &&
    (g.name.toLowerCase().includes(q) || g.category.toLowerCase().includes(q))
  );
  grid.innerHTML = result.length ? result.map((g,i)=>`
    <article class="game">
      <div class="cover">${g.icon}</div>
      <div class="game-body">
        <h3>${g.name}</h3>
        <p>${g.category} • Cloud-ready prototype</p>
        <button class="play" onclick="playGame(${games.indexOf(g)})">▶ Play</button>
      </div>
    </article>`).join("") :
    "<p>No games found.</p>";
}
function playGame(i) {
  const g = games[i];
  modalContent.innerHTML = `
    <p class="eyebrow">CLOUD LAUNCHER</p>
    <h2>${g.icon} ${g.name}</h2>
    <p>${g.desc}</p>
    <p style="color:#6db6ff">This starter build is ready for the next step: connecting a real cloud gaming server and streaming the game to this page.</p>
    <button class="primary-btn" onclick="closeModal()">Back to library</button>`;
  modal.classList.remove("hidden");
}
function closeModal(){modal.classList.add("hidden")}
filters.addEventListener("click",e=>{
  if(!e.target.matches(".filter")) return;
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  e.target.classList.add("active"); render();
});
search.addEventListener("input",render);
document.getElementById("closeModal").onclick=closeModal;
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.getElementById("loginBtn").onclick=()=>{
  modalContent.innerHTML="<p class='eyebrow'>ACCOUNT</p><h2>Sign in</h2><p>Accounts will be connected to the cloud database in the next stage.</p><button class='primary-btn' onclick='closeModal()'>OK</button>";
  modal.classList.remove("hidden");
};
render();
