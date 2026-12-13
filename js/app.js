(function () {
  const PROGRESS_KEY = "uas_ai_progress_v1";
  const QUESTIONS = window.AI_QUESTIONS;
  const SUMMARIES = window.AI_SUMMARIES;

  let activeFilter = "all";
  let activeQId = 1;
  let examMode = false;
  let examQIds = [1, 3, 5, 7, 8]; // 5 soal prediksi: 1 KPR + 4 YHY (Naive Bayes, BN, ID3, NN)
  let examSeconds = 7200;
  let examInterval = null;
  let examPaused = false;

  // In-memory uploaded photos per question (session)
  const photosByQ = {};
  const textByQ = {};
  const showSolByQ = {};

  // Persisted grading results per question
  let progress = loadProgress();

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}") || {}; }
    catch (_) { return {}; }
  }
  function saveProgress() {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    updateStats();
    renderQNavPills();
    renderRekap();
  }

  function init() {
    window.TutorialPlayer.init();
    bindNavigation();
    bindApiModal();
    bindExamMode();
    bindGraderControls();
    renderQNavPills();
    renderQuestion(1);
    renderTutPlaylist();
    window.TutorialPlayer.loadQuestion(QUESTIONS[0]);
    renderSummaries();
    renderRekap();
    updateStats();
    updateApiDot();
  }

  // ==================== NAVIGATION ====================
  function bindNavigation() {
    document.querySelectorAll(".nav-tab").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.querySelectorAll(".chip").forEach(ch => {
      ch.addEventListener("click", () => {
        if (examMode) return;
        document.querySelectorAll(".chip").forEach(x => x.classList.remove("active"));
        ch.classList.add("active");
        activeFilter = ch.dataset.filter;
        const list = getFilteredQuestions();
        renderQNavPills();
        if (list.length && !list.some(q => q.id === activeQId)) {
          renderQuestion(list[0].id);
        }
      });
    });
    document.getElementById("btnWatchCurrentTut").addEventListener("click", () => {
      const q = QUESTIONS.find(x => x.id === activeQId);
      if (q) {
        switchTab("tutorial");
        selectTutorial(q.id);
      }
    });
    document.getElementById("btnBackToQuestion").addEventListener("click", () => {
      switchTab("latihan");
      renderQuestion(activeQId);
    });
    document.getElementById("btnPrintSummary").addEventListener("click", () => window.print());
    document.getElementById("btnResetProgress").addEventListener("click", () => {
      if (confirm("Reset semua nilai dan progres latihan?")) {
        progress = {};
        saveProgress();
        renderQuestion(activeQId);
      }
    });
  }

  function switchTab(tabName) {
    if (tabName !== "tutorial") window.TutorialPlayer.pausePlayback();
    document.querySelectorAll(".nav-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabName}`));
  }

  function getFilteredQuestions() {
    if (examMode) return QUESTIONS.filter(q => examQIds.includes(q.id));
    if (activeFilter === "all") return QUESTIONS;
    if (activeFilter === "hitungan" || activeFilter === "teori") {
      return QUESTIONS.filter(q => q.type === activeFilter);
    }
    return QUESTIONS.filter(q => q.dosen.includes(activeFilter));
  }

  function renderQNavPills() {
    const wrap = document.getElementById("qNavPills");
    const list = getFilteredQuestions();
    wrap.innerHTML = list.map(q => {
      const pr = progress[q.id];
      const cls = ["q-pill", q.id === activeQId ? "active" : "", pr ? "graded" : ""].join(" ");
      const scoreBadge = pr ? `✓ ${Math.round(pr.persentase)}%` : q.dosen.split("/")[0].trim();
      return `<button class="${cls}" data-qid="${q.id}">Soal ${q.id} <span class="pill-tag">${scoreBadge}</span></button>`;
    }).join("");
    wrap.querySelectorAll(".q-pill").forEach(b => {
      b.addEventListener("click", () => renderQuestion(parseInt(b.dataset.qid, 10)));
    });
  }

  // ==================== RENDER ACTIVE QUESTION ====================
  function renderQuestion(qid) {
    activeQId = qid;
    const q = QUESTIONS.find(x => x.id === qid);
    if (!q) return;

    renderQNavPills();
    const list = getFilteredQuestions();
    const idx = list.findIndex(x => x.id === qid);
    const prevQ = idx > 0 ? list[idx - 1] : null;
    const nextQ = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;

    const showSol = Boolean(showSolByQ[qid]);
    const area = document.getElementById("questionArea");
    area.innerHTML = `
      <div class="q-meta-row">
        <div class="q-badges">
          <span class="tag-pill">${q.bab}</span>
          <span class="tag-pill ${q.dosen.includes("KPR") ? "tag-kpr" : "tag-yhy"}">Dosen: ${q.dosen}</span>
          <span class="tag-pill ${q.type === "hitungan" ? "tag-hit" : "tag-teo"}">${q.type === "hitungan" ? "🧮 Hitungan" : "📖 Teori/Logika"}</span>
          ${q.hot ? `<span class="tag-pill tag-hot">🔥 Prediksi Kuat UAS</span>` : ""}
        </div>
        <span class="tag-pill">Bobot: ${q.totalPoints} Poin</span>
      </div>

      <h2 class="q-title">Soal ${q.id}. ${q.title}</h2>
      <div class="q-context">${q.contextHtml}</div>

      <div class="subq-list">
        ${q.subQuestions.map(sq => `
          <div class="subq-item">
            <div class="subq-head">
              <span class="subq-letter">Bagian (${sq.id})</span>
              <span class="subq-pts">${sq.pts} poin</span>
            </div>
            <div>${sq.text}</div>
          </div>
        `).join("")}
      </div>

      <div class="q-footer-nav">
        <div>
          <button id="btnToggleSolution" class="btn btn-teal btn-sm">
            ${showSol ? "🙈 Sembunyikan Kunci & Langkah" : "💡 Lihat Kunci & Pembahasan Step-by-Step"}
          </button>
        </div>
        <div style="display:flex;gap:8px">
          <button id="btnPrevQ" class="btn btn-outline btn-sm" ${prevQ ? "" : "disabled"}>&larr; Sebelumnya</button>
          <button id="btnNextQ" class="btn btn-primary btn-sm" ${nextQ ? "" : "disabled"}>Berikutnya &rarr;</button>
        </div>
      </div>

      ${showSol ? `
        <div class="solution-box">
          <h4>✅ Kunci Jawaban &amp; Langkah Penyelesaian Resmi (Soal #${q.id})</h4>
          ${q.solutions.map(sol => `
            <div class="sol-step">
              <b class="slbl">${sol.title}</b>
              ${sol.html}
            </div>
          `).join("")}
        </div>
      ` : ""}
    `;

    document.getElementById("btnToggleSolution").addEventListener("click", () => {
      showSolByQ[qid] = !showSolByQ[qid];
      renderQuestion(qid);
    });
    if (prevQ) document.getElementById("btnPrevQ").addEventListener("click", () => renderQuestion(prevQ.id));
    if (nextQ) document.getElementById("btnNextQ").addEventListener("click", () => renderQuestion(nextQ.id));

    // Sync right-side grader panel
    syncGraderPanel(q);
  }

  // ==================== PAPER UPLOAD & AI GRADER ====================
  function bindGraderControls() {
    const fileInput = document.getElementById("paperFileInput");
    const camInput = document.getElementById("paperCameraInput");
    const zone = document.getElementById("uploadZone");

    document.getElementById("btnChooseFile").addEventListener("click", () => fileInput.click());
    document.getElementById("btnOpenCamera").addEventListener("click", () => camInput.click());

    const handleFiles = async (files) => {
      if (!files || !files.length) return;
      if (!photosByQ[activeQId]) photosByQ[activeQId] = [];
      for (const f of Array.from(files)) {
        if (!f.type.startsWith("image/")) continue;
        const compressed = await window.AIGrader.compressImage(f);
        photosByQ[activeQId].push(compressed);
      }
      renderPhotoThumbs();
      fileInput.value = "";
      camInput.value = "";
    };

    fileInput.addEventListener("change", (e) => handleFiles(e.target.files));
    camInput.addEventListener("change", (e) => handleFiles(e.target.files));

    zone.addEventListener("dragover", (e) => { e.preventDefault(); zone.classList.add("dragover"); });
    zone.addEventListener("dragleave", () => zone.classList.remove("dragover"));
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("dragover");
      handleFiles(e.dataTransfer.files);
    });

    document.getElementById("btnClearPhotos").addEventListener("click", () => {
      photosByQ[activeQId] = [];
      renderPhotoThumbs();
    });

    document.getElementById("studentTextAnswer").addEventListener("input", (e) => {
      textByQ[activeQId] = e.target.value;
    });

    // AI Grade button
    document.getElementById("btnGradeAI").addEventListener("click", runAIGrade);

    // Copy Prompt button
    document.getElementById("btnCopyPrompt").addEventListener("click", async () => {
      const q = QUESTIONS.find(x => x.id === activeQId);
      const promptText = window.AIGrader.buildPrompt(q, textByQ[activeQId] || "");
      try {
        await navigator.clipboard.writeText(promptText);
        alert("Prompt + Rubrik Kunci Jawaban berhasil disalin! Tinggal tempel bersama foto kertas jawabanmu di Gemini/ChatGPT.");
      } catch (_) {
        window.prompt("Salin teks prompt berikut:", promptText);
      }
    });

    // Self-check toggle
    document.getElementById("btnToggleSelfCheck").addEventListener("click", () => {
      const box = document.getElementById("selfCheckBox");
      box.classList.toggle("hidden");
      if (!box.classList.contains("hidden")) {
        showSolByQ[activeQId] = true;
        renderQuestion(activeQId);
        renderSelfCheck(QUESTIONS.find(x => x.id === activeQId));
      }
    });

    // Lightbox close
    document.getElementById("btnCloseLightbox").addEventListener("click", () => {
      document.getElementById("lightboxModal").classList.add("hidden");
    });
    document.getElementById("lightboxModal").addEventListener("click", (e) => {
      if (e.target.id === "lightboxModal") document.getElementById("lightboxModal").classList.add("hidden");
    });
  }

  function syncGraderPanel(q) {
    document.getElementById("graderQNum").textContent = `#${q.id}`;
    document.getElementById("miniTutQNum").textContent = `#${q.id}`;
    document.getElementById("studentTextAnswer").value = textByQ[q.id] || "";
    document.getElementById("selfCheckBox").classList.add("hidden");
    renderPhotoThumbs();

    const pr = progress[q.id];
    const badge = document.getElementById("graderStatusBadge");
    if (pr) {
      badge.textContent = `Skor: ${Math.round(pr.persentase)}/100`;
      badge.className = "tag-pill tag-hit";
      renderGradingResult(pr);
    } else {
      badge.textContent = "Belum Dinilai";
      badge.className = "tag-pill";
      document.getElementById("aiResultBox").classList.add("hidden");
    }
  }

  function renderPhotoThumbs() {
    const photos = photosByQ[activeQId] || [];
    const wrap = document.getElementById("photoPreviewWrap");
    const thumbs = document.getElementById("photoThumbs");
    if (!photos.length) {
      wrap.classList.add("hidden");
      return;
    }
    wrap.classList.remove("hidden");
    document.getElementById("photoCountLbl").textContent = `${photos.length} lembar foto kertas terunggah`;
    thumbs.innerHTML = photos.map((p, i) => `
      <div class="thumb-item" data-idx="${i}">
        <img src="${p.dataUrl}" alt="Lembar ${i + 1}" />
        <button class="thumb-del" data-del="${i}" title="Hapus">&times;</button>
      </div>
    `).join("");

    thumbs.querySelectorAll(".thumb-del").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        photosByQ[activeQId].splice(parseInt(btn.dataset.del, 10), 1);
        renderPhotoThumbs();
      });
    });
    thumbs.querySelectorAll(".thumb-item").forEach(el => {
      el.addEventListener("click", () => {
        const p = photosByQ[activeQId][parseInt(el.dataset.idx, 10)];
        if (p) {
          document.getElementById("lightboxImg").src = p.dataUrl;
          document.getElementById("lightboxModal").classList.remove("hidden");
        }
      });
    });
  }

  async function runAIGrade() {
    const q = QUESTIONS.find(x => x.id === activeQId);
    const photos = photosByQ[activeQId] || [];
    const txt = (textByQ[activeQId] || "").trim();

    if (!photos.length && !txt) {
      alert("Upload minimal 1 foto kertas jawaban (atau ketik jawaban di kotak catatan) terlebih dahulu!");
      return;
    }
    const cfg = window.AIGrader.getConfig();
    if (!cfg.apiKey) {
      document.getElementById("apiModal").classList.remove("hidden");
      return;
    }

    const loader = document.getElementById("aiLoading");
    const btn = document.getElementById("btnGradeAI");
    loader.classList.remove("hidden");
    btn.disabled = true;

    try {
      const res = await window.AIGrader.gradeWithAI(q, photos, txt);
      res.method = "AI Vision";
      res.gradedAt = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      progress[q.id] = res;
      saveProgress();
      syncGraderPanel(q);
    } catch (err) {
      alert("Gagal menilai dengan AI: " + err.message + "\n\nPastikan API Key valid atau gunakan tombol 'Cek Mandiri Rubrik'.");
    } finally {
      loader.classList.add("hidden");
      btn.disabled = false;
    }
  }

  function renderGradingResult(res) {
    const box = document.getElementById("aiResultBox");
    box.classList.remove("hidden");
    const details = res.detail || [];
    box.innerHTML = `
      <div class="res-banner">
        <div>
          <div style="font-size:11px;opacity:0.85;text-transform:uppercase;font-weight:700">Hasil Penilaian (${res.method || "AI"})</div>
          <div class="res-counts">✅ Benar: <b>${res.jumlah_benar}</b> · ⚠️ Parsial: <b>${res.jumlah_parsial || 0}</b> · ❌ Salah: <b>${res.jumlah_salah}</b></div>
        </div>
        <div class="res-score">${Math.round(res.persentase)}/100</div>
      </div>
      <div class="res-body">
        <div style="font-size:13px;background:#f8fafc;padding:8px 10px;border-radius:6px;border:1px solid #e2e8f0">
          <b>Ringkasan:</b> ${res.ringkasan || "-"}
        </div>
        ${details.map(d => {
          const st = (d.status || "salah").toLowerCase();
          const icon = st === "benar" ? "✅ Benar" : st === "parsial" ? "⚠️ Sebagian Benar" : "❌ Salah";
          return `
            <div class="res-subcard ${st}">
              <div class="res-sub-hdr">
                <span>Bagian (${d.sub}) — ${icon}</span>
                <span>${d.poin_diperoleh} / ${d.poin_maks} poin</span>
              </div>
              ${d.jawaban_terbaca ? `<div class="muted" style="margin-bottom:4px"><b>Terbaca di kertas:</b> ${d.jawaban_terbaca}</div>` : ""}
              <div>${d.penjelasan}</div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderSelfCheck(q) {
    const box = document.getElementById("selfCheckBox");
    const choices = {};
    box.innerHTML = `
      <div style="font-weight:800;font-size:13.5px;margin-bottom:6px">✅ Cek Mandiri Berdasarkan Kunci Resmi (Tanpa API Key)</div>
      <p class="muted" style="margin-bottom:8px">Bandingkan foto kertasmu dengan Kunci Jawaban di sebelah kiri, lalu pilih status tiap anak soal:</p>
      ${q.subQuestions.map(sq => `
        <div class="sc-row" data-sub="${sq.id}">
          <div style="font-weight:700;font-size:12.5px">Bagian (${sq.id}) [${sq.pts} poin]</div>
          <div class="sc-btns">
            <button class="sc-btn" data-sub="${sq.id}" data-val="benar">✅ Benar (${sq.pts})</button>
            <button class="sc-btn" data-sub="${sq.id}" data-val="parsial">⚠️ Sebagian (${Math.round(sq.pts / 2)})</button>
            <button class="sc-btn" data-sub="${sq.id}" data-val="salah">❌ Salah (0)</button>
          </div>
        </div>
      `).join("")}
      <button id="btnSaveSelfCheck" class="btn btn-primary btn-sm full-w">Simpan Skor Cek Mandiri</button>
    `;

    box.querySelectorAll(".sc-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const sub = btn.dataset.sub, val = btn.dataset.val;
        choices[sub] = val;
        box.querySelectorAll(`.sc-btn[data-sub="${sub}"]`).forEach(x => x.className = "sc-btn");
        btn.classList.add(`sel-${val}`);
      });
    });

    document.getElementById("btnSaveSelfCheck").addEventListener("click", () => {
      let total = 0, jb = 0, jp = 0, js = 0;
      const detail = q.subQuestions.map(sq => {
        const val = choices[sq.id] || "salah";
        const pts = val === "benar" ? sq.pts : val === "parsial" ? Math.round(sq.pts / 2) : 0;
        total += pts;
        if (val === "benar") jb++; else if (val === "parsial") jp++; else js++;
        return {
          sub: sq.id,
          status: val,
          poin_diperoleh: pts,
          poin_maks: sq.pts,
          penjelasan: val === "benar"
            ? "Sesuai kunci jawaban dan langkah penyelesaian resmi."
            : val === "parsial"
              ? "Sebagian langkah/konsep sudah tepat; periksa ulang detail hitungan atau istilah pada kunci di kiri."
              : "Belum sesuai kunci jawaban; pelajari ulang pembahasan step-by-step & tonton video tutorialnya."
        };
      });
      progress[q.id] = {
        method: "Cek Mandiri",
        skor_total: total,
        maks_poin: q.totalPoints,
        persentase: (total / q.totalPoints) * 100,
        jumlah_benar: jb,
        jumlah_parsial: jp,
        jumlah_salah: js,
        ringkasan: `Skor cek mandiri ${total}/${q.totalPoints} poin (${jb} benar, ${jp} sebagian, ${js} salah).`,
        detail
      };
      saveProgress();
      box.classList.add("hidden");
      syncGraderPanel(q);
    });
  }

  // ==================== API CONFIG MODAL ====================
  function bindApiModal() {
    const modal = document.getElementById("apiModal");
    const selProv = document.getElementById("selProvider");
    const gemGrp = document.getElementById("geminiModelGroup");

    document.getElementById("btnApiConfig").addEventListener("click", () => {
      const cfg = window.AIGrader.getConfig();
      selProv.value = cfg.provider || "gemini";
      document.getElementById("selGeminiModel").value = cfg.geminiModel || "gemini-2.5-flash";
      document.getElementById("inpApiKey").value = cfg.apiKey || "";
      gemGrp.classList.toggle("hidden", selProv.value !== "gemini");
      modal.classList.remove("hidden");
    });
    selProv.addEventListener("change", () => gemGrp.classList.toggle("hidden", selProv.value !== "gemini"));
    document.getElementById("btnCloseApiModal").addEventListener("click", () => modal.classList.add("hidden"));
    document.getElementById("btnSaveApiKey").addEventListener("click", () => {
      const key = document.getElementById("inpApiKey").value.trim();
      window.AIGrader.saveConfig({
        provider: selProv.value,
        geminiModel: document.getElementById("selGeminiModel").value,
        apiKey: key
      });
      updateApiDot();
      modal.classList.add("hidden");
      if (key) alert("API Key tersimpan di browser! Sekarang kamu bisa langsung klik 'Nilai Jawaban Kertas dengan AI'.");
    });
    document.getElementById("btnDeleteApiKey").addEventListener("click", () => {
      window.AIGrader.clearConfig();
      document.getElementById("inpApiKey").value = "";
      updateApiDot();
    });
  }

  function updateApiDot() {
    const cfg = window.AIGrader.getConfig();
    document.getElementById("apiDot").classList.toggle("ready", Boolean(cfg.apiKey));
  }

  // ==================== SIMULASI UAS (5 SOAL · 2 JAM) ====================
  function bindExamMode() {
    document.getElementById("btnSimulasi").addEventListener("click", () => {
      if (examMode) return;
      const choice = confirm(
        "Mulai Simulasi UAS 2 Jam (5 Soal Esai Beranak: KPR + Naive Bayes + Bayesian Net + Decision Tree + Neural Net)?\n\nOK = Paket 1 (Soal 1, 3, 5, 7, 8)\nCancel = Paket 2 (Soal 2, 4, 6, 9, 10)"
      );
      examQIds = choice ? [1, 3, 5, 7, 8] : [2, 4, 6, 9, 10];
      document.getElementById("examLabel").textContent = choice
        ? "Paket 1: Resolusi KPR, Naive Bayes, BN Explaining Away, ID3, NN Forward"
        : "Paket 2: FOL Chaining KPR, NB+CM, BN Mixed, NN Backprop, Deep Learning";
      examMode = true;
      examPaused = false;
      examSeconds = 7200;
      document.getElementById("examBar").classList.remove("hidden");
      switchTab("latihan");
      renderQuestion(examQIds[0]);
      startExamTimer();
    });

    document.getElementById("btnPauseExam").addEventListener("click", () => {
      examPaused = !examPaused;
      document.getElementById("btnPauseExam").textContent = examPaused ? "Lanjut" : "Jeda";
    });
    document.getElementById("btnExitExam").addEventListener("click", () => {
      clearInterval(examInterval);
      examMode = false;
      document.getElementById("examBar").classList.add("hidden");
      renderQNavPills();
      renderQuestion(1);
    });
  }

  function startExamTimer() {
    clearInterval(examInterval);
    const fmt = (sec) => {
      const h = String(Math.floor(sec / 3600)).padStart(2, "0");
      const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${h}:${m}:${s}`;
    };
    document.getElementById("examTimer").textContent = fmt(examSeconds);
    examInterval = setInterval(() => {
      if (examPaused) return;
      examSeconds = Math.max(0, examSeconds - 1);
      document.getElementById("examTimer").textContent = fmt(examSeconds);
      if (examSeconds === 0) {
        clearInterval(examInterval);
        alert("Waktu Simulasi UAS 2 Jam Selesai! Silakan upload foto kertas jawabanmu untuk dinilai AI.");
      }
    }, 1000);
  }

  // ==================== TUTORIAL PLAYLIST ====================
  function renderTutPlaylist() {
    const wrap = document.getElementById("tutPlaylist");
    wrap.innerHTML = QUESTIONS.map(q => `
      <button class="tut-item ${q.id === 1 ? "active" : ""}" data-tid="${q.id}">
        <div class="ti-num">Video #${q.id} · ${q.bab} (${q.dosen})</div>
        <div class="ti-name">${q.title}</div>
      </button>
    `).join("");
    wrap.querySelectorAll(".tut-item").forEach(btn => {
      btn.addEventListener("click", () => selectTutorial(parseInt(btn.dataset.tid, 10)));
    });
  }

  function selectTutorial(qid) {
    activeQId = qid;
    document.querySelectorAll(".tut-item").forEach(b => b.classList.toggle("active", parseInt(b.dataset.tid, 10) === qid));
    const q = QUESTIONS.find(x => x.id === qid);
    if (q) window.TutorialPlayer.loadQuestion(q);
  }

  // ==================== RANGKUMAN 6 BAB ====================
  function renderSummaries() {
    const grid = document.getElementById("summaryGrid");
    grid.innerHTML = SUMMARIES.map(s => `
      <div class="card sum-card">
        <div class="q-badges">
          <span class="tag-pill">${s.bab}</span>
          <span class="tag-pill ${s.dosen.includes("KPR") ? "tag-kpr" : "tag-yhy"}">Dosen: ${s.dosen}</span>
          ${s.tags.map(t => `<span class="tag-pill tag-hit">${t}</span>`).join("")}
        </div>
        <h3>${s.title}</h3>
        <ul>${s.bullets.map(b => `<li>${b}</li>`).join("")}</ul>
        <div class="formula">${s.formula}</div>
        ${s.table ? `
          <table class="sum-table">
            <thead><tr>${s.table.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
            <tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        ` : ""}
      </div>
    `).join("");
  }

  // ==================== STATS & REKAP ====================
  function updateStats() {
    const graded = Object.values(progress);
    document.getElementById("statDone").textContent = `${graded.length}/10`;
    if (graded.length) {
      const avg = graded.reduce((a, b) => a + (b.persentase || 0), 0) / graded.length;
      document.getElementById("statAvg").textContent = `${Math.round(avg)}%`;
    } else {
      document.getElementById("statAvg").textContent = "-";
    }
  }

  function renderRekap() {
    const graded = Object.values(progress);
    const totBenar = graded.reduce((a, b) => a + (b.jumlah_benar || 0), 0);
    const totParsial = graded.reduce((a, b) => a + (b.jumlah_parsial || 0), 0);
    const totSalah = graded.reduce((a, b) => a + (b.jumlah_salah || 0), 0);
    const avg = graded.length ? Math.round(graded.reduce((a, b) => a + (b.persentase || 0), 0) / graded.length) : 0;

    document.getElementById("rekapSummaryCards").innerHTML = `
      <div class="rekap-card"><div class="rekap-val">${graded.length}/10</div><div class="rekap-lbl">Soal Esai Dinilai</div></div>
      <div class="rekap-card"><div class="rekap-val" style="color:#16a34a">${totBenar}</div><div class="rekap-lbl">Sub-Soal Benar</div></div>
      <div class="rekap-card"><div class="rekap-val" style="color:#dc2626">${totSalah}</div><div class="rekap-lbl">Sub-Soal Salah (${totParsial} Parsial)</div></div>
      <div class="rekap-card"><div class="rekap-val" style="color:#d97706">${avg}%</div><div class="rekap-lbl">Rata-rata Nilai</div></div>
    `;

    const tbody = document.getElementById("rekapTableBody");
    tbody.innerHTML = QUESTIONS.map(q => {
      const pr = progress[q.id];
      return `
        <tr>
          <td><b>#${q.id}</b></td>
          <td><b>${q.bab}</b> — ${q.title}</td>
          <td><span class="tag-pill ${q.dosen.includes("KPR") ? "tag-kpr" : "tag-yhy"}">${q.dosen}</span></td>
          <td>${pr ? pr.method : '<span class="muted">Belum</span>'}</td>
          <td>${pr ? `✅ ${pr.jumlah_benar} · ⚠️ ${pr.jumlah_parsial || 0} · ❌ ${pr.jumlah_salah}` : "-"}</td>
          <td><b>${pr ? `${Math.round(pr.persentase)}/100` : "-"}</b></td>
          <td><button class="btn btn-outline btn-sm" data-openq="${q.id}">Buka</button></td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll("[data-openq]").forEach(btn => {
      btn.addEventListener("click", () => {
        switchTab("latihan");
        renderQuestion(parseInt(btn.dataset.openq, 10));
      });
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
