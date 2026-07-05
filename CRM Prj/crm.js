/* ---------------------------------------------------------------
   FlowStone CRM — demo template (vanilla JS)
   Pipeline Kanban cu drag & drop, KPI live, adăugare & căutare lead.
   Datele sunt doar în memorie (demo pentru prezentare).
----------------------------------------------------------------*/

const STAGES = [
    { id: "new",       name: "Lead nou",       color: "#6366f1" },
    { id: "contacted", name: "Contactat",      color: "#0ea5e9" },
    { id: "offer",     name: "Ofertă trimisă", color: "#f59e0b" },
    { id: "won",       name: "Câștigat",       color: "#10b981" },
];

const AVATARS = [
    ["#6366f1", "#a855f7"], ["#0ea5e9", "#22d3ee"], ["#f59e0b", "#ef4444"],
    ["#10b981", "#34d399"], ["#ec4899", "#f472b6"], ["#8b5cf6", "#6366f1"],
];

// seed data
let leads = [
    { id: 1, name: "Maria Ionescu",   company: "Lumina Media SRL",  value: 4800, stage: "new",       tag: "Instagram" },
    { id: 2, name: "Andrei Pop",      company: "TechNova",          value: 12500, stage: "new",      tag: "Website"   },
    { id: 3, name: "Elena Radu",      company: "Bloom Studio",      value: 3200, stage: "contacted", tag: "Referral"  },
    { id: 4, name: "Vlad Georgescu",  company: "Orbit Digital",     value: 8900, stage: "contacted", tag: "Instagram" },
    { id: 5, name: "Ioana Marin",     company: "Casa Verde",        value: 6400, stage: "offer",     tag: "Cold call" },
    { id: 6, name: "Cristian Dumitru",company: "PixelForge",        value: 15200, stage: "offer",    tag: "Referral"  },
    { id: 7, name: "Sofia Neagu",     company: "Aura Cosmetics",    value: 5100, stage: "won",       tag: "Instagram" },
    { id: 8, name: "Robert Stan",     company: "NordAgency",        value: 9700, stage: "won",       tag: "Website"   },
];
let uid = 100;
let query = "";

/* ---------- helpers ---------- */
const $ = (s) => document.querySelector(s);
const board = $("#board");
const money = (n) => "€" + n.toLocaleString("ro-RO");
const initials = (n) => n.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

/* ---------- render ---------- */
function render() {
    const q = query.trim().toLowerCase();
    board.innerHTML = "";

    STAGES.forEach(stage => {
        const items = leads.filter(l =>
            l.stage === stage.id &&
            (!q || l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q))
        );
        const sum = items.reduce((a, l) => a + l.value, 0);

        const col = document.createElement("div");
        col.className = "column";
        col.dataset.stage = stage.id;
        col.innerHTML = `
            <div class="col-head">
                <span class="col-dot" style="--c:${stage.color}"></span>
                <span class="col-name">${stage.name}</span>
                <span class="col-count">${items.length}</span>
            </div>
            <div class="col-sum">Total etapă: <strong>${money(sum)}</strong></div>
        `;

        items.forEach((l, i) => {
            const av = AVATARS[l.id % AVATARS.length];
            const card = document.createElement("div");
            card.className = "card";
            card.draggable = true;
            card.dataset.id = l.id;
            card.style.animationDelay = (i * 40) + "ms";
            const tagClass = l.tag === "Cold call" ? "Cold" : l.tag;
            card.innerHTML = `
                <div class="card-top">
                    <div class="avatar" style="--a:${av[0]};--b:${av[1]}">${initials(l.name)}</div>
                    <div>
                        <div class="card-name">${esc(l.name)}</div>
                        <div class="card-company">${esc(l.company)}</div>
                    </div>
                    <button class="card-del" title="Șterge" data-del="${l.id}">✕</button>
                </div>
                <div class="card-foot">
                    <span class="card-value">${money(l.value)}</span>
                    <span class="tag ${tagClass}">${esc(l.tag)}</span>
                </div>
            `;
            col.appendChild(card);
        });

        board.appendChild(col);
    });

    updateKpis();
    wireDnd();
}

function updateKpis() {
    const active = leads.filter(l => l.stage !== "won");
    const pipeline = active.reduce((a, l) => a + l.value, 0);
    const won = leads.filter(l => l.stage === "won");
    const rate = leads.length ? Math.round((won.length / leads.length) * 100) : 0;
    const hot = leads.filter(l => l.stage === "new" || l.stage === "contacted").length;

    $("#kpiLeads").textContent = active.length;
    $("#kpiValue").textContent = money(pipeline);
    $("#kpiWon").textContent = won.length;
    $("#kpiRate").textContent = rate + "%";
    $("#hotCount").textContent = hot;
}

/* ---------- drag & drop ---------- */
let draggedId = null;

function wireDnd() {
    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("dragstart", () => {
            draggedId = Number(card.dataset.id);
            card.classList.add("dragging");
        });
        card.addEventListener("dragend", () => card.classList.remove("dragging"));
    });

    document.querySelectorAll(".column").forEach(col => {
        col.addEventListener("dragover", (e) => {
            e.preventDefault();
            col.classList.add("drag-over");
        });
        col.addEventListener("dragleave", () => col.classList.remove("drag-over"));
        col.addEventListener("drop", () => {
            col.classList.remove("drag-over");
            const lead = leads.find(l => l.id === draggedId);
            if (lead && lead.stage !== col.dataset.stage) {
                lead.stage = col.dataset.stage;
                const stageName = STAGES.find(s => s.id === lead.stage).name;
                render();
                toast(`${lead.name} → ${stageName}`);
            }
        });
    });
}

/* ---------- delete ---------- */
board.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-del]");
    if (!btn) return;
    const id = Number(btn.dataset.del);
    const lead = leads.find(l => l.id === id);
    leads = leads.filter(l => l.id !== id);
    render();
    if (lead) toast(`${lead.name} a fost șters`);
});

/* ---------- search ---------- */
$("#search").addEventListener("input", (e) => {
    query = e.target.value;
    render();
});

/* ---------- modal ---------- */
const modal = $("#modal");
const openModal = () => modal.classList.add("open");
const closeModal = () => { modal.classList.remove("open"); $("#addForm").reset(); };

$("#openAdd").addEventListener("click", openModal);
$("#closeAdd").addEventListener("click", closeModal);
$("#cancelAdd").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

$("#addForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    leads.unshift({
        id: ++uid,
        name: f.get("name").trim(),
        company: f.get("company").trim(),
        value: Number(f.get("value")) || 0,
        stage: f.get("stage"),
        tag: f.get("tag"),
    });
    closeModal();
    render();
    toast("Lead adăugat cu succes ✨");
});

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- init ---------- */
render();
