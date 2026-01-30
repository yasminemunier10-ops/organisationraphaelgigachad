// ----- Brain dump
const dump = document.getElementById("dump");
const saveDump = document.getElementById("saveDump");
const clearDump = document.getElementById("clearDump");
const msg = document.getElementById("msg");

dump.value = localStorage.getItem("dump") || "";

saveDump.onclick = () => {
  localStorage.setItem("dump", dump.value);
  msg.textContent = "Albert a sauvegardé 🐾";
};

clearDump.onclick = () => {
  dump.value = "";
  localStorage.removeItem("dump");
  msg.textContent = "C’est vidé 👍";
};

// ----- Priorités
const prioInput = document.getElementById("prioInput");
const addPrio = document.getElementById("addPrio");
const prioList = document.getElementById("prioList");

let prios = JSON.parse(localStorage.getItem("prios") || "[]");
render();

addPrio.onclick = () => {
  if (prios.length >= 3) {
    alert("3 priorités max !");
    return;
  }
  if (!prioInput.value) return;
  prios.push(prioInput.value);
  prioInput.value = "";
  save();
};

function render() {
  prioList.innerHTML = "";
  prios.forEach((p, i) => {
    const li = document.createElement("li");
    li.textContent = p;
    li.onclick = () => {
      prios.splice(i, 1);
      save();
    };
    prioList.appendChild(li);
  });
}

function save() {
  localStorage.setItem("prios", JSON.stringify(prios));
  render();
}

// ----- Timer
let time = 25 * 60;
let interval = null;
const timer = document.getElementById("timer");

document.getElementById("start").onclick = () => {
  if (interval) return;
  interval = setInterval(() => {
    time--;
    update();
    if (time <= 0) {
      clearInterval(interval);
      alert("Bravo 🎉");
    }
  }, 1000);
};

document.getElementById("reset").onclick = () => {
  clearInterval(interval);
  interval = null;
  time = 25 * 60;
  update();
};

function update() {
  const m = Math.floor(time / 60);
  const s = time % 60;
  timer.textContent = `${m}:${s.toString().padStart(2, "0")}`;
}

update();
