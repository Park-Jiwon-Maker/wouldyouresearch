/* 수업용 흐름: 예측 → 바꿔 보기 → 결과 담기 → 실습 결과지.
   모든 내용은 이 기기의 브라우저에만 남는다. 어디로도 보내지 않는다. 제출은 학생이 직접 한다. */
const LabCard = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const txt = e => (e ? e.textContent : "").replace(/\s+/g, " ").trim();
  // 결과 읽기: 화면의 표나 숫자판에서 그대로 가져온다
  const table = (sel, col, keep) => () => $$(sel + " tr").slice(1).map(r => [...r.cells].map(txt)).filter((c, i) => !keep || keep.includes(i)).map(c => [c[0], col(c)]);
  const last = c => c.filter(Boolean).slice(-1)[0];
  const tiles = (sel, flip) => () => $$(sel + " > div").map(d => { const b = txt($("b", d)), s = txt($("span", d)); return flip ? [b, s] : [s, b]; });

  const M = {
    lab00: { main: "topic", min: 20, q: "‘달 시료·창어’ 논문은 천문학 전체(+14.7%)보다 빨리 늘었을까요?", a: ["전체보다 느리다", "전체와 비슷하다", "전체보다 훨씬 빠르다"], ok: 2,
      why: "68.1% 늘어서, 전체 증가율의 네 배가 넘습니다. 창어 5호와 6호가 새 시료를 가져온 때와 겹칩니다.",
      act: "‘주제’를 ‘달 시료·창어’로 바꿔 예측이 맞았는지 확인하세요. 그다음 궁금한 주제를 하나 골라 결과를 담으세요.",
      say: "내가 고른 주제는 전체보다 빨리 늘었나요? 증가율 두 개를 넣어 써 보세요.", limit: "제목으로만 찾았습니다. 어떤 논문이 빠졌을까요?",
      read: table("#res", c => c[3] ? `${c[1]} → ${c[2]} (${c[3]})` : last(c)) },
    lab01: { main: "th", fig: "#thp svg", min: 20, q: "경보선을 50%에서 10%로 내리면, 놓친 날 233일은 어떻게 될까요?", a: ["거의 그대로다", "절반쯤으로 줄어든다", "4분의 1쯤으로 줄어든다"], ok: 2,
      why: "놓친 날은 55일로 줄지만, 괜히 울린 날이 31일에서 1,598일로 늘어납니다.",
      act: "‘경보선’을 10%로 내리고 네 칸이 어떻게 바뀌는지 보세요.",
      say: "내가 위성 운영자라면 경보선을 어디에 그을까요? 줄어든 실수와 늘어난 실수를 숫자로 써 보세요.", limit: "이 네 칸만 보고는 알 수 없는 것은 무엇일까요? (예: 한 번 놓쳤을 때의 피해)",
      read: tiles("#boxes", true) },
    lab02: { main: "lat", min: 20, q: "적도 둘레(±30°)만 비교하면, 두 면의 두께 차이 7.93km는 어떻게 될까요?", a: ["줄어든다", "그대로다", "커진다"], ok: 2,
      why: "13.31km로 커집니다. 어디까지 평균하느냐에 따라 ‘차이’도 달라집니다.",
      act: "‘위도 범위’를 ±30°로 좁히세요. 모형은 그대로 둡니다.",
      say: "“뒷면이 앞면보다 ○km 두껍다”에 조건까지 넣어 문장을 완성해 보세요.", limit: "이 두께는 직접 잰 값일까요, 무언가를 가정해 계산한 값일까요?",
      read: table("#tab", c => `앞 ${c[1]} · 뒤 ${c[2]} · 차이 ${c[3]} km`) },
    lab03: { main: "rho", min: 20, q: "디모르포스가 더 가벼운 돌더미(밀도 1,500)였다면 β는 어떻게 될까요?", a: ["1보다 작아진다", "1과 2 사이가 된다", "그래도 2보다 크다"], ok: 2,
      why: "2.19가 됩니다. 이 범위의 밀도에서는 분출물이 탐사선보다 더 많이 밀었다는 결론이 바뀌지 않습니다.",
      act: "‘가정한 밀도’를 1,500으로 옮기세요. β가 3이 되는 밀도도 찾아보세요.",
      say: "밀도를 몰라도 말할 수 있는 것은 무엇인가요? β 값을 넣어 써 보세요.", limit: "디모르포스의 실제 밀도를 알게 되면 무엇이 달라질까요?",
      read: table("#res", c => c[1], [0, 2, 3, 5]) },
    lab04: { main: "reg", min: 20, q: "인·황·칼슘 가운데 ‘반점 속’에 가장 많이 몰린 것은 무엇일까요?", a: ["인(P₂O₅)", "황(SO₃)", "칼슘(CaO)"], ok: 1,
      why: "황이 바탕의 1.72배입니다. 인은 1.06배로 거의 그대로인데, 테두리에서는 거꾸로 인이 1.90배였습니다.",
      act: "‘구역’을 ‘반점 속’으로 바꾸고, 아래 표에서 몇 배인지 확인하세요.",
      say: "테두리와 반점 속에서 몰린 원소가 어떻게 다른가요? 몇 배인지 숫자 두 개를 넣어 써 보세요.", limit: "원소가 몰렸다는 사실만으로 ‘생명의 흔적’이라고 할 수 없는 까닭은 무엇일까요?",
      read: table("#all", c => `${c[3]} (평균 ${c[1]}%)`) },
    lab05: { main: "sol", min: 20, q: "용액을 인산나트륨(Na₃PO₄)으로 바꾸면 187 봉우리는 어떻게 될까요?", a: ["사라진다", "거의 같다", "훨씬 높아진다"], ok: 2,
      why: "0.025에서 0.143으로 높아집니다. 이 덩어리는 나트륨이 많이 든 용액에서 잘 보입니다.",
      act: "‘용액’을 Na₃PO₄로 바꾸세요. 다른 용액도 하나 더 골라 보세요.",
      say: "네 용액에서 남는 봉우리와 크게 달라지는 봉우리는 무엇인가요?", limit: "봉우리 높이로 물질의 양을 바로 말할 수 없는 까닭은 무엇일까요?",
      read: table("#peaks", c => c[2] === "—" ? c[1] : `높이 ${c[2]}`) },
    lab06: { main: "pipe", min: 20, q: "같은 관측을 다른 팀이 처리한 결과로 바꾸면, 이산화탄소 봉우리는 어떻게 될까요?", a: ["사라진다", "멀리 옮겨 간다", "거의 같은 자리에 남는다"], ok: 2,
      why: "네 결과 모두 가장 깊은 점이 4.34–4.36μm에 있습니다. 깊이는 조금씩 다릅니다.",
      act: "‘처리 결과’를 TIBERIUS로 바꾸세요. 다른 팀의 결과도 하나 더 보세요.",
      say: "처리한 팀이 달라도 그대로인 것과 달라진 것은 무엇인가요? 숫자를 넣어 써 보세요.", limit: "네 결과가 비슷하다고 해서 ‘네 번 관측했다’고 말할 수 있을까요?",
      read: table("#tab", c => last(c)) },
    lab07: { main: "bHalf", min: 20, q: "문턱을 0.16에서 0.50으로 올리면, 놓친 펄서 30개는 어떻게 될까요?", a: ["줄어든다", "그대로다", "두 배 넘게 늘어난다"], ok: 2,
      why: "65개로 늘어납니다. 대신 잘못 남긴 것은 40개에서 12개로 줄어듭니다.",
      act: "‘0.5’ 단추를 누르고 네 칸이 어떻게 바뀌는지 보세요.",
      say: "펄서를 찾는 사람이라면 어느 문턱을 고를까요? 놓친 수와 잘못 남긴 수를 함께 써 보세요.", limit: "정확도 98%라는 숫자만 보면 무엇을 놓치게 될까요?",
      read: tiles("#tiles") },
    lab08: { main: "flip", fig: "#ovl svg", min: 20, q: "핸퍼드(H) 파형의 부호를 뒤집지 않으면 상관계수 0.758은 어떻게 될까요?", a: ["0에 가까워진다", "−0.758이 된다", "그대로다"], ok: 1,
      why: "크기는 같고 부호만 바뀝니다. 두 검출기의 팔 방향이 달라서 한쪽이 거꾸로 기록했기 때문입니다.",
      act: "‘H의 부호 뒤집기’를 꺼 보세요. 다시 켠 다음, 이번에는 앞당기는 양을 0으로 옮겨 보세요.",
      say: "두 파형을 겹치려면 무엇을 얼마나 바꿔야 하나요? 상관계수를 넣어 써 보세요.", limit: "두 파형이 닮았다는 것만으로 ‘블랙홀이 합쳐졌다’고 말할 수 있을까요?",
      read: tiles("#big") },
    lab09: { main: "pre", min: 20, q: "밝기 조건을 26.5에서 27로 늦추면, 남은 230개는 어떻게 될까요?", a: ["거의 그대로다", "50개쯤 늘어난다", "341개가 모두 남는다"], ok: 1,
      why: "286개가 됩니다. 새로 들어온 것 중에는 더 먼 천체가 많습니다.",
      act: "‘바로 가기’에서 27을 누르고, 어느 적색편이 구간이 늘었는지 보세요.",
      say: "조건 하나를 바꾸니 표본이 어떻게 달라졌나요? 남은 수와 분모를 넣어 써 보세요.", limit: "밝은 것만 골라낸 표본으로 ‘먼 우주에는 드물다’고 말해도 될까요?",
      read: table("#sum", c => last(c)) },
    lab10: { main: "rd", min: 20, q: "자의 길이 rd를 147에서 140으로 줄이면, 팽창률 H(0.51)은 어떻게 될까요?", a: ["작아진다", "그대로다", "커진다"], ok: 2,
      why: "93.3에서 97.9로 커집니다. 관측한 비율 21.863은 그대로이고, 내가 정한 자의 길이만 달라졌습니다.",
      act: "‘자의 길이 rd’를 140으로 옮기고, 관측값도 바뀌었는지 보세요.",
      say: "바뀐 것은 관측인가요, 내가 정한 가정인가요? 팽창률 두 개를 넣어 써 보세요.", limit: "이 자료만으로 팽창률을 하나로 정하지 못하는 까닭은 무엇일까요?",
      read: table("#sum", c => last(c)) },
  };

  let id, m, st, base, pngUrl = "", pngFile = null;
  const key = () => `wyr-card-${id}`;
  const save = () => { try { localStorage.setItem(key(), JSON.stringify(st)); } catch (e) {} };
  const who = v => { try { if (v) localStorage.setItem("wyr-who", JSON.stringify(v)); return JSON.parse(localStorage.getItem("wyr-who") || "{}"); } catch (e) { return v || {}; } };

  function conditions() {
    const out = [];
    $$(".controls .ctl").forEach(c => {
      const lab = $("label", c), check = $("input[type=checkbox]", c), val = $(".val", c), sel = $("select", c), seg = $(".seg", c), nums = $$("input[type=number]", c);
      if (!lab) return;
      const name = [...lab.childNodes].filter(n => !(n.nodeType === 1 && n.classList.contains("val"))).map(txt).join(" ").replace(/\s*=\s*(\S+)?$/, "").replace(/\s*<\s*$/, "").trim();
      if (!name || /바로 가기|^그래프$/.test(name)) return;
      if (check) out.push([name, check.checked ? "예" : "아니오"]);
      else if (val) out.push([name, txt(val)]);
      else if (sel) out.push([name, sel.options[sel.selectedIndex].text]);
      else if (seg && $(".on", seg)) out.push([name, txt($(".on", seg))]);
      else if (nums.length) out.push([name, nums.map(n => n.value).join("–")]);
    });
    return out;
  }
  const snap = () => ({ cond: conditions(), res: m.read() });
  const changed = s => s.cond.filter(([k, v]) => (base.cond.find(q => q[0] === k) || [])[1] !== v);

  function figure() {                                        // 지금 그래프를 그림 결과지에 넣을 수 있게 색을 굳혀 옮긴다
    const src = $(m.fig || "section .plot svg"); if (!src) return null;
    const c = src.cloneNode(true), A = [src, ...$$("*", src)], B = [c, ...$$("*", c)];
    A.forEach((e, i) => {
      const s = getComputedStyle(e);
      if (e.tagName === "text") B[i].setAttribute("style", `fill:#333;font:${s.fontWeight} 12px sans-serif`);
      else ["fill", "stroke"].forEach(k => { if (/var\(/.test(e.getAttribute(k) || "")) B[i].setAttribute(k, s[k]); });
    });
    const [, , w, h] = src.getAttribute("viewBox").split(" ").map(Number);
    $$("text", c).filter(e => e.textContent.startsWith("옆으로 밀면")).forEach(e => e.remove());
    c.setAttribute("xmlns", "http://www.w3.org/2000/svg"); c.setAttribute("width", w); c.setAttribute("height", h);
    let s = new XMLSerializer().serializeToString(c);
    // 결과지 바탕은 늘 밝다. 어두운 화면에서 그린 그래프는 밝은 화면의 색으로 되돌린다
    if (getComputedStyle(document.documentElement).getPropertyValue("--ink").trim().toUpperCase() === "#ECE8E0") {
      const day = { ECE8E0: "#222222", DDD8CE: "#2A2A2A", A39E94: "#6F6B63", "3A3A3A": "#D9D3C8", "16171C": "#FAF8F4" };
      s = s.replace(/#(ECE8E0|DDD8CE|A39E94|3A3A3A|16171C)\b/gi, (_, k) => day[k.toUpperCase()])
        .replace(/rgb\((\d+), (\d+), (\d+)\)/g, (q, r, g, b) => day[[r, g, b].map(v => (+v).toString(16).padStart(2, "0")).join("").toUpperCase()] || q);
    }
    return { w, h, s };
  }

  /* ---------- 화면 ---------- */
  function start(target, labId, question) {
    id = labId; m = M[labId]; if (!m) return;
    st = { guess: null, snaps: [], say: "", limit: "", next: "" };
    try { Object.assign(st, JSON.parse(localStorage.getItem(key()) || "{}")); } catch (e) {}

    // 1. 수업 순서(머리)와 예측
    const top = document.createElement("div");
    top.className = "flow";
    top.innerHTML = `<b>수업에서는 이렇게 합니다</b><span>약 ${m.min}분 · 휴대폰, 태블릿, 컴퓨터에서 모두 됩니다</span>
      <ol><li><a href="#guess">먼저 예측한다</a></li><li><a href="#play">조건 하나를 바꾼다</a></li><li><a href="#card">결과를 담아 실습 결과지를 만든다</a></li></ol>`;
    $(".hero").appendChild(top);
    const ctl = $(".controls"), sec = ctl.closest("section");
    const g = document.createElement("div");
    g.className = "guess"; g.id = "guess";
    g.innerHTML = `<p class="tag">먼저 예측한다</p><p class="gq">${esc(m.q)}</p><div class="opts" role="group" aria-label="예측 고르기">${m.a.map((a, i) => `<button type="button" data-i="${i}">${esc(a)}</button>`).join("")}</div>
      <p class="act" id="play"><b>이제 바꿔 보세요.</b> ${esc(m.act)}</p><div class="why" hidden></div>`;
    sec.insertBefore(g, ctl);
    $$(".opts button", g).forEach(b => b.onclick = () => { st.guess = +b.dataset.i; save(); paintGuess(); });

    const first = document.getElementById(m.main).closest(".ctl");       // 오늘 바꿀 조작을 맨 앞에 둔다
    first.classList.add("today"); first.closest(".controls").prepend(first);
    base = snap();

    // 2. 코드 절은 접어 둔다(컴퓨터가 있을 때만)
    const pre = $$("section").find(s => $(".files", s));
    if (pre) {
      const h = $("h2", pre), d = document.createElement("details");
      const sm = document.createElement("summary"); sm.textContent = "컴퓨터에서 Python으로 해 보려면 여세요 (수업에서는 건너뛰어도 됩니다)";
      d.appendChild(sm); [...pre.childNodes].filter(n => n !== h).forEach(n => d.appendChild(n)); pre.appendChild(d);
    }

    // 3. 실습 결과지
    const box = $(target), wrapSec = box.closest("section"); wrapSec.id = "card";
    const h2 = $("h2", wrapSec); h2.innerHTML = h2.innerHTML.replace("연구 노트", "연구 노트와 실습 결과지");
    const sub = $(".sub", wrapSec); if (sub) sub.textContent = "담은 결과와 내가 쓴 문장으로 결과지 한 장을 만듭니다. 결과지는 저절로 제출되지 않으니, 저장한 다음 직접 내야 합니다.";
    const w = who();
    box.innerHTML = `<div class="card-form">
      <div class="two"><label>이름<input id="cName" autocomplete="off" value="${esc(w.name)}"></label><label>학번 또는 모둠<input id="cNo" autocomplete="off" value="${esc(w.no)}"></label></div>
      <div class="snapbox"><p class="tag">담은 결과</p><div id="snaps"></div><button class="btn ghost" type="button" id="snapHere">지금 화면의 결과 담기</button></div>
      <label>내 문장 <small>${esc(m.say)}</small><textarea id="cSay" rows="3">${esc(st.say)}</textarea></label>
      <label>이 결과로는 말할 수 없는 것 <small>${esc(m.limit)}</small><textarea id="cLimit" rows="3">${esc(st.limit)}</textarea></label>
      <label>다음에 바꿔 보고 싶은 것 <small>안 써도 됩니다.</small><textarea id="cNext" rows="2">${esc(st.next)}</textarea></label>
      <p class="need" id="need" role="status"></p>
      <div class="row"><button class="btn" type="button" id="make">실습 결과지 만들기</button><button class="btn ghost" type="button" id="copy">글로 복사</button><button class="btn ghost" type="button" id="wipe">모두 지우기</button></div>
      <div id="made" hidden><img id="cardImg" alt="실습 결과지 그림"><div class="row"><button class="btn" type="button" id="share">그림 저장 · 공유</button></div>
      <p class="note">단추가 눌리지 않으면 그림을 길게 눌러 사진에 저장하세요.</p></div>
      <p class="note">쓴 내용은 이 기기의 브라우저에만 남습니다. 여럿이 함께 쓰는 기기라면 제출한 뒤 ‘모두 지우기’를 누르세요.</p></div>`;
    [["cSay", "say"], ["cLimit", "limit"], ["cNext", "next"]].forEach(([i, k]) => $("#" + i).oninput = e => { st[k] = e.target.value; save(); });
    ["cName", "cNo"].forEach(i => $("#" + i).oninput = () => who({ name: $("#cName").value, no: $("#cNo").value }));
    $("#snapHere").onclick = take; $("#make").onclick = make; $("#copy").onclick = copy; $("#share").onclick = share;
    $("#wipe").onclick = e => {
      if (e.target.dataset.sure !== "1") { e.target.dataset.sure = "1"; e.target.textContent = "정말 지울까요? 한 번 더 누르세요"; setTimeout(() => { e.target.dataset.sure = ""; e.target.textContent = "모두 지우기"; }, 4000); return; }
      try { localStorage.removeItem(key()); localStorage.removeItem("wyr-who"); } catch (x) {}
      st = { guess: null, snaps: [], say: "", limit: "", next: "" };
      ["cName", "cNo", "cSay", "cLimit", "cNext"].forEach(i => $("#" + i).value = ""); $("#made").hidden = true; $("#cardImg").removeAttribute("src"); pngFile = null; const po = $("#plainOut"); if (po) po.remove(); e.target.dataset.sure = ""; e.target.textContent = "모두 지우기"; paintGuess(); paintSnaps();
    };

    // 4. 아래에 붙는 막대: 어디에서든 담는다
    const bar = document.createElement("div");
    bar.className = "bar"; bar.innerHTML = `<span id="barMsg"></span><button type="button" class="btn" id="barSnap">결과 담기</button><a class="btn ghost" href="#card">실습 결과지</a>`;
    document.body.appendChild(bar);
    $("#barSnap").onclick = take;
    if (window.IntersectionObserver) {
      const seen = new Set(), io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); bar.classList.toggle("on", seen.has(sec) && !seen.has(wrapSec)); });
      io.observe(sec); io.observe(wrapSec);
    } else bar.classList.add("on");
    paintGuess(); paintSnaps();
  }

  function paintGuess() {
    $$("#guess .opts button").forEach((b, i) => { b.classList.toggle("on", st.guess === i); b.setAttribute("aria-pressed", st.guess === i); });
    const y = $("#guess .why"), show = st.guess != null && st.snaps.length > 0;
    y.hidden = !show;
    if (show) y.innerHTML = `<b>${st.guess === m.ok ? "예측이 맞았습니다." : `내 예측은 ‘${esc(m.a[st.guess])}’였는데, 실제 결과는 ‘${esc(m.a[m.ok])}’입니다.`}</b> ${esc(m.why)}`;
  }
  function paintSnaps() {
    const n = st.snaps.length;
    $("#barMsg").textContent = n ? `담은 결과 ${n}개` : "조건을 바꾼 뒤 담으세요";
    $("#snaps").innerHTML = n ? st.snaps.map((s, i) => `<div class="snap"><button type="button" aria-label="${i + 1}번 결과 빼기" data-i="${i}">빼기</button><b>${i + 1}. ${esc(changed(s).map(([k, v]) => `${k} ${v}`).join(" · ") || "처음 조건 그대로")}</b><span>${s.res.slice(0, 5).map(([k, v]) => `${esc(k)} ${esc(v)}`).join(" / ")}</span></div>`).join("")
      : `<p class="note">아직 담은 결과가 없습니다. 위 2절에서 조건을 바꾼 뒤 ‘결과 담기’를 누르세요. 처음 조건의 결과는 저절로 결과지에 들어갑니다.</p>`;
    $$("#snaps button").forEach(b => b.onclick = () => { st.snaps.splice(+b.dataset.i, 1); save(); paintSnaps(); paintGuess(); });
  }
  function say(msg) { $("#need").textContent = msg; const b = $("#barMsg"); b.textContent = msg; clearTimeout(say.t); say.t = setTimeout(() => { b.textContent = st.snaps.length ? `담은 결과 ${st.snaps.length}개` : "조건을 바꾼 뒤 담으세요"; }, 2600); }
  function take() {
    const s = snap();
    if (!changed(s).length) return say("아직 처음 조건 그대로입니다. 하나를 바꾼 뒤 담으세요.");
    if (st.snaps.some(q => JSON.stringify(q.cond) === JSON.stringify(s.cond))) return say("이 조건은 이미 담았습니다.");
    if (st.snaps.length >= 2) st.snaps.shift();
    s.fig = figure(); if (s.fig && s.fig.s.length > 400000) s.fig = null;
    st.snaps.push(s); save(); paintSnaps(); paintGuess(); say(`결과를 담았습니다. (${st.snaps.length}개)`);
  }
  function missing() {
    const no = [];
    if (!$("#cName").value.trim()) no.push("이름");
    if (st.guess == null) no.push("예측");
    if (!st.snaps.length) no.push("담은 결과");
    if (!st.say.trim()) no.push("내 문장");
    if (!st.limit.trim()) no.push("말할 수 없는 것");
    if (no.length) say("아직 빈 칸: " + no.join(", "));
    return no.length;
  }
  const now = () => new Date().toLocaleString("ko-KR", { dateStyle: "medium", timeStyle: "short" });
  function plain() {
    const L = [`[우주 리서치 실습 ${id.slice(3)}] ${txt($("h1"))}`, `이름: ${$("#cName").value.trim()}  ${$("#cNo").value.trim()}`, `날짜: ${now()}`, "",
      `예측 질문: ${m.q}`, `내 예측: ${st.guess == null ? "" : m.a[st.guess]}`, "", "처음 조건의 결과", ...base.res.map(([k, v]) => `- ${k}: ${v}`)];
    st.snaps.forEach((s, i) => L.push("", `바꾼 조건 ${i + 1}: ${changed(s).map(([k, v]) => `${k} → ${v}`).join(", ")}`, ...s.res.map(([k, v]) => `- ${k}: ${v}`)));
    L.push("", `내 문장: ${st.say.trim()}`, `말할 수 없는 것: ${st.limit.trim()}`); if (st.next.trim()) L.push(`다음에 바꿔 볼 것: ${st.next.trim()}`);
    return L.join("\n");
  }
  async function copy() {
    if (missing()) return;
    const t = plain();
    try { await navigator.clipboard.writeText(t); say("글을 복사했습니다. 제출하는 곳에 붙여 넣으세요."); }
    catch (e) {
      let a = $("#plainOut"); if (!a) { a = document.createElement("textarea"); a.id = "plainOut"; a.rows = 8; a.readOnly = true; $("#made").after(a); }
      a.value = t; a.focus(); a.select(); say("아래 글을 길게 눌러 복사하세요.");
    }
  }

  /* ---------- 결과지 그림 ---------- */
  const F = `"Noto Sans KR","Apple SD Gothic Neo",sans-serif`;
  async function draw() {
    const W = 1080, P = 64, c = document.createElement("canvas"); c.width = W; c.height = 4000;
    const x = c.getContext("2d"), css = getComputedStyle(document.documentElement), ch = css.getPropertyValue("--ch").trim();
    x.fillStyle = "#FBFAF7"; x.fillRect(0, 0, W, 4000);
    let y = 0;
    const lines = (s, w) => { const out = []; for (const para of String(s).split("\n")) { let cur = ""; for (const word of para.split(/(\s+)/)) { if (x.measureText(cur + word).width <= w) { cur += word; continue; } if (cur.trim()) out.push(cur.trim()); cur = ""; for (const k of word) { if (x.measureText(cur + k).width > w) { out.push(cur); cur = ""; } cur += k; } } out.push(cur.trim()); } return out; };
    const put = (s, { size = 30, weight = 400, color = "#2A2A2A", w = W - 2 * P, left = P, gap = 1.5 } = {}) => { x.font = `${weight} ${size}px ${F}`; x.fillStyle = color; for (const l of lines(s, w)) { y += size * gap; x.fillText(l, left, y); } };
    const tag = s => { y += 26; put(s, { size: 24, weight: 700, color: ch }); y += 2; };
    x.fillStyle = ch; x.fillRect(0, 0, W, 16); y = 40;
    put(`우주 리서치 실습 ${id.slice(3)}`, { size: 26, weight: 700, color: ch });
    put(txt($("h1")), { size: 50, weight: 800, color: "#1C1C1C", gap: 1.3 }); y += 10;
    put(`${$("#cName").value.trim()}   ${$("#cNo").value.trim()}   ·   ${now()}`, { size: 26, color: "#6F6B63" });
    y += 24; x.fillStyle = "#222"; x.fillRect(P, y, W - 2 * P, 3); y += 4;
    tag("예측"); put(m.q, { size: 28 }); put(`내 예측: ${m.a[st.guess]}  (${st.guess === m.ok ? "맞음" : "다름"})`, { size: 30, weight: 700 });
    // 결과 견주기 표
    tag("결과 견주기");
    const cols = 1 + st.snaps.length, c0 = 300, cw = (W - 2 * P - c0) / cols;
    const row = (cells, head) => { const y0 = y; let end = y; cells.forEach((s, i) => { y = y0; put(s, { size: head ? 22 : 25, weight: head || i === 0 ? 700 : 400, color: head ? "#6F6B63" : "#2A2A2A", w: (i ? cw : c0) - 18, left: P + (i ? c0 + (i - 1) * cw : 0), gap: 1.42 }); end = Math.max(end, y); }); y = end + 16; x.fillStyle = head ? "#222" : "#D9D3C8"; x.fillRect(P, y, W - 2 * P, head ? 2 : 1); };
    row(["", "처음 조건", ...st.snaps.map((s, i) => "바꾼 조건: " + changed(s).map(([k, v]) => `${k} ${v}`).join(", "))], true);
    base.res.slice(0, 7).forEach(([k, v], i) => row([k, v, ...st.snaps.map(s => ((s.res[i] || [])[0] === k ? "" : (s.res[i] || [""])[0] + ": ") + ((s.res[i] || ["", "—"])[1]))]));
    const f = st.snaps.slice(-1)[0].fig;
    if (f) {
      const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(f.s);
      try { await img.decode(); const w = Math.min(W - 2 * P, 760), h = w * f.h / f.w; y += 26; x.fillStyle = "#fff"; x.fillRect(P, y, W - 2 * P, h + 20); x.drawImage(img, (W - w) / 2, y + 10, w, h); y += h + 20; } catch (e) {}
    }
    tag("내 문장"); put(st.say.trim(), { size: 32 });
    tag("이 결과로는 말할 수 없는 것"); put(st.limit.trim(), { size: 32 });
    if (st.next.trim()) { tag("다음에 바꿔 보고 싶은 것"); put(st.next.trim(), { size: 32 }); }
    y += 60; const o = document.createElement("canvas"); o.width = W; o.height = Math.min(4000, Math.ceil(y));
    o.getContext("2d").drawImage(c, 0, 0);
    return o;
  }
  async function make() {
    if (missing()) return;
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const c = await draw(), blob = await new Promise(r => c.toBlob(r, "image/png"));
    if (pngUrl) URL.revokeObjectURL(pngUrl);
    pngUrl = URL.createObjectURL(blob);
    const name = `실습${id.slice(3)}_${($("#cNo").value + "_" + $("#cName").value).replace(/[\\/:*?"<>|\s]+/g, "").replace(/^_/, "")}.png`;
    pngFile = new File([blob], name, { type: "image/png" });
    $("#cardImg").src = c.toDataURL("image/png");                    // 길게 눌러 저장할 수 있게 주소가 아니라 그림 자체를 넣는다
    $("#made").hidden = false; say("결과지를 만들었습니다. 저장한 뒤 정해진 곳에 내세요.");
    $("#made").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  async function share() {
    if (!pngFile) return;
    const touch = matchMedia("(pointer:coarse)").matches;
    if (touch && navigator.canShare && navigator.canShare({ files: [pngFile] })) {
      try { await navigator.share({ files: [pngFile] }); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    const a = document.createElement("a"); a.href = pngUrl; a.download = pngFile.name; document.body.appendChild(a); a.click(); a.remove();
  }
  return { start, M };
})();
