const CFG = {"start": "2027-01-01", "startText": "1 января 2027 года", "lessons": [{"n": 1, "word": "絵", "meaning": "картина"}, {"n": 2, "word": "何", "meaning": "что"}, {"n": 3, "word": "山", "meaning": "гора"}, {"n": 4, "word": "森", "meaning": "лес"}, {"n": 5, "word": "川", "meaning": "река"}, {"n": 6, "word": "そば", "meaning": "рядом, возле"}, {"n": 7, "word": "木", "meaning": "дерево"}, {"n": 8, "word": "誰", "meaning": "кто"}, {"n": 9, "word": "猫", "meaning": "кот"}, {"n": 10, "word": "犬", "meaning": "собака, пёс"}, {"n": 11, "word": "友達", "meaning": "друг, друзья"}, {"n": 12, "word": "歩く", "meaning": "ходить пешком"}, {"n": 13, "word": "たくさん", "meaning": "много"}, {"n": 14, "word": "見る", "meaning": "смотреть"}, {"n": 15, "word": "鳥", "meaning": "птица"}, {"n": 16, "word": "小さい", "meaning": "маленький"}, {"n": 17, "word": "魚", "meaning": "рыба"}, {"n": 18, "word": "大きい", "meaning": "большой"}, {"n": 19, "word": "駅", "meaning": "станция"}, {"n": 20, "word": "行く", "meaning": "идти, направляться"}, {"n": 21, "word": "電車", "meaning": "поезд"}, {"n": 22, "word": "乗る", "meaning": "садиться, ехать на транспорте"}, {"n": 23, "word": "町", "meaning": "город"}, {"n": 24, "word": "車", "meaning": "машина, автомобиль"}, {"n": 25, "word": "来る", "meaning": "приходить, приезжать"}, {"n": 26, "word": "店", "meaning": "магазин"}, {"n": 27, "word": "本", "meaning": "книга"}, {"n": 28, "word": "買う", "meaning": "покупать"}, {"n": 29, "word": "住む", "meaning": "жить, проживать"}, {"n": 30, "word": "家", "meaning": "дом"}, {"n": 31, "word": "公園", "meaning": "парк"}, {"n": 32, "word": "今日", "meaning": "сегодня"}, {"n": 33, "word": "池", "meaning": "пруд"}, {"n": 34, "word": "橋", "meaning": "мост"}, {"n": 35, "word": "古い", "meaning": "старый"}, {"n": 36, "word": "きれい", "meaning": "красивый, чистый"}, {"n": 37, "word": "花", "meaning": "цветок, цветы"}, {"n": 38, "word": "鳴く", "meaning": "издавать звуки, петь (о птицах)"}, {"n": 39, "word": "海", "meaning": "море"}, {"n": 40, "word": "近く", "meaning": "поблизости, рядом"}, {"n": 41, "word": "水", "meaning": "вода"}, {"n": 42, "word": "飲む", "meaning": "пить"}, {"n": 43, "word": "海岸", "meaning": "морской берег"}, {"n": 44, "word": "船", "meaning": "лодка, корабль"}, {"n": 45, "word": "帰る", "meaning": "возвращаться"}, {"n": 46, "word": "肉", "meaning": "мясо"}, {"n": 47, "word": "切る", "meaning": "резать"}, {"n": 48, "word": "料理する", "meaning": "готовить еду"}, {"n": 49, "word": "食べる", "meaning": "есть, кушать"}, {"n": 50, "word": "おいしい", "meaning": "вкусный"}]};
const pad = n => String(n).padStart(4, "0");
const urlDate = () => new URLSearchParams(location.search).get("date");
function isoToday() {
  const q = urlDate(); if (q) return q;
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function dayIndex(iso) {
  const a = iso.split("-").map(Number), b = CFG.start.split("-").map(Number);
  return Math.round((Date.UTC(a[0], a[1] - 1, a[2]) - Date.UTC(b[0], b[1] - 1, b[2])) / 86400000) + 1;
}
function started() { return dayIndex(isoToday()) >= 1 && CFG.lessons.length > 0; }
function todayNo() { return Math.min(dayIndex(isoToday()), CFG.lessons[CFG.lessons.length - 1].n); }
function link(href) { const q = urlDate(); return q ? href + "?date=" + q : href; }
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("a[data-l]").forEach(a => a.href = link(a.dataset.l));
  const n = +document.body.dataset.n, has = k => CFG.lessons.some(l => l.n === k);
  if (n) {
    if (has(n - 1)) { const p = document.getElementById("prev"); p.href = link("lesson_" + pad(n - 1) + ".html"); p.hidden = false; }
    if (has(n + 1) && n + 1 <= todayNo()) { const x = document.getElementById("next"); x.href = link("lesson_" + pad(n + 1) + ".html"); x.hidden = false; }
  }
  const grid = document.getElementById("grid");
  if (grid) {
    if (!started()) { document.getElementById("msg").textContent = "Карточки появятся " + CFG.startText + "."; return; }
    CFG.lessons.filter(l => l.n <= todayNo()).reverse().forEach(l => {
      const a = document.createElement("a"); a.className = "tile"; a.href = link("lesson_" + pad(l.n) + ".html");
      a.innerHTML = "<i>№" + l.n + "</i><b lang='ja'></b><span></span>";
      const b = a.querySelector("b"); b.textContent = l.word;
      b.style.fontSize = Math.max(18, Math.min(40, Math.floor(116 / [...l.word].length))) + "px";
       a.querySelector("span").textContent = l.meaning; grid.appendChild(a);
    });
  }
  if (document.body.dataset.home && started()) location.replace(link("lesson_" + pad(todayNo()) + ".html"));
});

function previewOn() { try { return sessionStorage.getItem("preview") === "1"; } catch (e) { return false; } }
function isoToday() {
  const q = urlDate(); if (q) return q;
  if (previewOn() && CFG.lessons.length) {
    const s = CFG.start.split("-").map(Number), last = CFG.lessons[CFG.lessons.length - 1].n;
    return new Date(Date.UTC(s[0], s[1] - 1, s[2] + last - 1)).toISOString().slice(0, 10);
  }
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
document.addEventListener("DOMContentLoaded", () => {
  const img = document.body.dataset.home && document.querySelector("img");
  if (!img) return;
  let taps = 0, last = 0;
  img.addEventListener("click", () => {
    const now = Date.now();
    taps = now - last < 1000 ? taps + 1 : 1; last = now;
    if (taps === 5) { try { sessionStorage.setItem("preview", "1"); } catch (e) {} location.reload(); }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  if (!+document.body.dataset.n) return;
  let x = null, y = 0;
  addEventListener("touchstart", e => {
    x = e.touches.length === 1 && !document.querySelector("details[open]") ? e.touches[0].clientX : null;
    y = e.touches[0].clientY;
  }, {passive: true});
  addEventListener("touchmove", e => { if (e.touches.length > 1) x = null; }, {passive: true});
  addEventListener("touchend", e => {
    if (x === null) return;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    x = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < 2 * Math.abs(dy)) return;
    const a = document.getElementById(dx > 0 ? "prev" : "next");
    if (a && !a.hidden) location.href = a.href;
  });
});
