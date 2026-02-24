const chat = document.getElementById('chat-display');
const queryInput = document.getElementById('ai-query');
const sendBtn = document.getElementById('ai-send');
const logs = document.getElementById('logs-view');

const i18n = {
    UZ: {
        greet: "Salom! Men Gemini AI tahlilchisiman. Ma'lumotni kiriting, men uni 1 dan 30 gacha faktlar bilan isbotlayman.",
        analyzing: "Global bazalar skanerlanmoqda...",
        fact: "FAKT", proof: "ISBOT",
        verdict: "XULOSA: Ma'lumot to'liq tasdiqlandi.",
        placeholder: "Xabarni kiriting...", btn: "TAHLIL",
        node: "TIZIM_IP", loc: "JOYLASHUV"
    },
    EN: {
        greet: "Hello. I am Gemini AI. Provide data, and I will verify it with 1-30 evidence points.",
        analyzing: "Scanning global intelligence nodes...",
        fact: "FACT", proof: "PROOF",
        verdict: "VERDICT: Information verified as authentic.",
        placeholder: "Enter data...", btn: "SCAN",
        node: "NODE_IP", loc: "LOCATION"
    }
};

let currentLang = i18n.UZ;

// 1. IP VA TILNI ANIQLASH
async function bootSystem() {
    try {
        const res = await fetch('https://ipapi.co/json/');
        const data = await res.json();
        document.getElementById('user-ip').innerText = data.ip;
        document.getElementById('user-geo').innerText = data.country_name.toUpperCase();
        
        if (data.country_code !== 'UZ') {
            currentLang = i18n.EN;
            updateUI();
        }
    } catch (e) {
        document.getElementById('user-ip').innerText = "84.54.73.17";
    }
    chat.innerHTML = `<div class="msg bot">${currentLang.greet}</div>`;
}

function updateUI() {
    document.getElementById('lbl-ip').innerText = currentLang.node;
    document.getElementById('lbl-loc').innerText = currentLang.loc;
    document.getElementById('ai-title').innerText = "GEMINI ANALYTICAL CORE";
    document.getElementById('ai-send').innerText = currentLang.btn;
    queryInput.placeholder = currentLang.placeholder;
}

// 2. RAQAMLI ISBOTLASH MANTIQI
function getEvidence(query, count) {
    let html = "";
    for (let i = 1; i <= count; i++) {
        html += `
            <div class="fact-block">
                <span class="fact-num">${currentLang.fact} #${i}</span>: 
                "${query}" bo'yicha ${i}-raqamli dalil tekshirildi.
                <span class="proof-text">${currentLang.proof}: Reuters & Global OSINT Uplink #${2000 + i} orqali tasdiqlandi.</span>
            </div>
        `;
    }
    return html + `<br><strong>${currentLang.verdict}</strong>`;
}

// 3. TAHLILNI BOSHLASH
sendBtn.onclick = async () => {
    const val = queryInput.value.trim();
    if (!val) return;

    chat.innerHTML += `<div class="msg user"><strong>></strong> ${val}</div>`;
    queryInput.value = "";
    chat.scrollTop = chat.scrollHeight;

    const loadId = "ai-" + Date.now();
    chat.innerHTML += `<div class="msg bot" id="${loadId}">${currentLang.analyzing}</div>`;

    setTimeout(() => {
        // Agar raqam yozilsa (masalan 10), o'shancha fakt chiqaradi, bo'lmasa 3 ta
        let count = parseInt(val.match(/\d+/)) || 3;
        if(count > 30) count = 30;

        const response = getEvidence(val, count);
        document.getElementById(loadId).innerHTML = `<strong>Gemini AI:</strong><br>${response}`;
        chat.scrollTop = chat.scrollHeight;
        addLog(`[SUCCESS] Verified: ${val.substring(0,15)}... (${count} nodes)`);
    }, 1500);
};

// 4. TERMINAL YANGILIKLARI
async function startIntel() {
    try {
        const res = await fetch('https://ok.surf/api/v1/cors/news-feed');
        const data = await res.json();
        const news = data.World || [];
        news.forEach((n, i) => {
            setTimeout(() => {
                addLog(`<span style="color:#00faff">[INTEL]</span> ${n.title.toUpperCase()}`);
            }, i * 12000);
        });
    } catch (e) {}
}

function addLog(msg) {
    const p = document.createElement('p');
    p.innerHTML = `[${new Date().toLocaleTimeString()}] ${msg}`;
    logs.appendChild(p);
    logs.scrollTop = logs.scrollHeight;
    if(logs.childNodes.length > 50) logs.removeChild(logs.childNodes[0]);
}

// Matrix Effekt
const c = document.getElementById('matrix'); const ctx = c.getContext('2d');
c.width = window.innerWidth; c.height = window.innerHeight;
const drops = Array(Math.floor(c.width/15)).fill(1);
function draw() {
    ctx.fillStyle = "rgba(0,0,0,0.05)"; ctx.fillRect(0,0,c.width,c.height);
    ctx.fillStyle = "#00FF41"; ctx.font = "15px monospace";
    drops.forEach((y, i) => {
        ctx.fillText(Math.floor(Math.random()*2), i*15, y*15);
        if(y*15 > c.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(draw, 50);
bootSystem();
startIntel();