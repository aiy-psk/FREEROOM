const rooms = [ "C001" , "C101" , "C102" , "C103" , "C104" , "C201" , "C202" , "C203" , "C204" , 
    "C301" , "C302" , "C303" , "C304" , "C401" , "C402" , "C403" , "C404" , "O302" , "O304" ,"O303"
]
let assignments = [];
let showOnlyFree = false;

async function loadData() {
  const res = await fetch("assignments.json");
  assignments = await res.json();
}

function render(day, period) {
  const grid = document.getElementById("roomsGrid");
  grid.innerHTML = "";
  const busy = new Set(assignments.filter(a => a.day === day && +a.period === +period).map(a => a.room));
  const freeRooms = rooms.filter(r => !busy.has(r));
  document.getElementById("summary").textContent = `DAY ${day} / PERIOD ${period} — FREEROOM ${freeRooms.length} `;

  rooms.forEach(r => {
    const div = document.createElement("div");
    const isBusy = busy.has(r);
    if (showOnlyFree && isBusy) return;
    div.className = `room ${isBusy ? 'busy' : 'free'}`;
    div.textContent = `ROOM ${r}`;
    grid.appendChild(div);
  });
}

document.getElementById("searchBtn").onclick = () => {
  const day = document.getElementById("day").value;
  const period = document.getElementById("period").value;
  render(day, period);
};

document.getElementById("toggleFree").onclick = () => {
  showOnlyFree = !showOnlyFree;
  document.getElementById("toggleFree").textContent = showOnlyFree ? "ALL" : "ONLY FREEROOM";
  document.getElementById("searchBtn").click();
};

loadData().then(() => document.getElementById("searchBtn").click());
