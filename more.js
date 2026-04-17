const matchesData = {
  today: {
    egypt: ["الأهلي × الزمالك", "بيراميدز × سموحة"],
    epl: ["Liverpool × Arsenal", "Man City × Chelsea"],
    laliga: ["Real Madrid × Barcelona"],
    seriea: ["Juventus × Milan"],
    bundesliga: ["Bayern × Dortmund"],
    ligue1: ["PSG × Marseille"]
  },

  yesterday: {
    egypt: ["الأهلي 1 - 0 الإسماعيلي"],
    epl: ["Arsenal 2 - 0 Chelsea"],
    laliga: ["Real Madrid 3 - 1 Sevilla"],
    seriea: ["Inter 2 - 1 Milan"],
    bundesliga: ["Bayern 4 - 2 Dortmund"],
    ligue1: ["PSG 2 - 1 Lyon"]
  },

  tomorrow: {
    egypt: ["الأهلي × المصري"],
    epl: ["Man United × Liverpool"],
    laliga: ["Barcelona × Atletico"],
    seriea: ["Roma × Juventus"],
    bundesliga: ["Leipzig × Bayern"],
    ligue1: ["Nice × PSG"]
  }
};

// نجيب اليوم من الرابط
const params = new URLSearchParams(window.location.search);
const day = params.get("day") || "today";

// إنشاء دوري
function createLeague(name, matches) {
  const div = document.createElement("div");
  div.className = "league";

  div.innerHTML = `
    <div class="league-title">
      <span>${name}</span>
    </div>
  `;

  matches.forEach(m => {
    const match = document.createElement("div");
    match.className = "match";
    match.innerHTML = `<div class="score">${m}</div>`;
    div.appendChild(match);
  });

  document.body.appendChild(div);
}

