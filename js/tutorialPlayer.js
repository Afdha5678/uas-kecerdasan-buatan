// Interactive Animated Chalkboard Video Tutorial Player (1280x720 HD + Indonesian Voice Narration + WebM Recorder)
window.TutorialPlayer = (function () {
  let canvas, ctx;
  let currentQ = null;
  let stepIdx = 0;
  let isPlaying = false;
  let voiceOn = true;
  let speed = 1.0;
  let animProgress = 0;
  let rafId = null;
  let autoTimer = null;
  let mediaRecorder = null;
  let recordedChunks = [];

  function init() {
    canvas = document.getElementById("tutorialCanvas");
    ctx = canvas.getContext("2d");
    bindControls();
  }

  function bindControls() {
    document.getElementById("btnBigPlay").addEventListener("click", startPlayback);
    document.getElementById("btnPlayPause").addEventListener("click", () => {
      if (isPlaying) pausePlayback(); else startPlayback();
    });
    document.getElementById("btnPrevStep").addEventListener("click", () => goStep(stepIdx - 1, isPlaying));
    document.getElementById("btnNextStep").addEventListener("click", () => goStep(stepIdx + 1, isPlaying));
    document.getElementById("selSpeed").addEventListener("change", (e) => {
      speed = parseFloat(e.target.value) || 1.0;
      if (isPlaying) speakCurrentStep();
    });
    document.getElementById("btnToggleVoice").addEventListener("click", () => {
      voiceOn = !voiceOn;
      document.getElementById("btnToggleVoice").textContent = voiceOn ? "🔊 Suara: ON" : "🔇 Suara: OFF";
      if (!voiceOn) stopSpeech();
      else if (isPlaying) speakCurrentStep();
    });
    document.getElementById("btnRecordWebm").addEventListener("click", toggleRecordWebm);
  }

  function loadQuestion(q) {
    pausePlayback();
    currentQ = q;
    stepIdx = 0;
    animProgress = 0;
    document.getElementById("tutBabTag").textContent = `${q.bab} · ${q.dosen}`;
    document.getElementById("tutTitle").textContent = `Tutorial Soal #${q.id}: ${q.title}`;
    document.getElementById("canvasOverlayPlay").classList.remove("hidden");
    renderStepDots();
    updateStepUI();
    runAnimLoop();
  }

  function renderStepDots() {
    const wrap = document.getElementById("stepDots");
    wrap.innerHTML = "";
    if (!currentQ) return;
    currentQ.tutorial.steps.forEach((st, i) => {
      const btn = document.createElement("button");
      btn.className = "step-dot" + (i === stepIdx ? " active" : i < stepIdx ? " done" : "");
      btn.title = st.title;
      btn.addEventListener("click", () => goStep(i, isPlaying));
      wrap.appendChild(btn);
    });
  }

  function updateStepUI() {
    if (!currentQ) return;
    const steps = currentQ.tutorial.steps;
    const st = steps[stepIdx];
    document.getElementById("stepIndicator").textContent = `Langkah ${stepIdx + 1} / ${steps.length}`;
    document.getElementById("tutSubtitle").innerHTML = `<b>${st.title}:</b> ${st.narration}`;
    document.getElementById("btnPlayPause").textContent = isPlaying ? "⏸ Jeda" : "▶ Putar";
    document.querySelectorAll(".step-dot").forEach((el, i) => {
      el.className = "step-dot" + (i === stepIdx ? " active" : i < stepIdx ? " done" : "");
    });
  }

  function goStep(idx, autoAdvance) {
    if (!currentQ) return;
    const total = currentQ.tutorial.steps.length;
    if (idx < 0) idx = 0;
    if (idx >= total) {
      pausePlayback();
      if (mediaRecorder && mediaRecorder.state === "recording") stopRecordWebm();
      return;
    }
    stepIdx = idx;
    animProgress = 0;
    clearTimeout(autoTimer);
    stopSpeech();
    updateStepUI();
    runAnimLoop();
    if (autoAdvance) {
      speakCurrentStep();
    }
  }

  function startPlayback() {
    if (!currentQ) return;
    isPlaying = true;
    document.getElementById("canvasOverlayPlay").classList.add("hidden");
    if (stepIdx >= currentQ.tutorial.steps.length - 1 && animProgress >= 1) {
      stepIdx = 0;
    }
    animProgress = 0;
    updateStepUI();
    runAnimLoop();
    speakCurrentStep();
  }

  function pausePlayback() {
    isPlaying = false;
    clearTimeout(autoTimer);
    stopSpeech();
    updateStepUI();
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function speakCurrentStep() {
    clearTimeout(autoTimer);
    stopSpeech();
    if (!currentQ || !isPlaying) return;
    const st = currentQ.tutorial.steps[stepIdx];
    const fallbackMs = Math.max(4500, (st.narration.length * 62) / speed);

    if (voiceOn && "speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(st.narration);
      utter.lang = "id-ID";
      utter.rate = speed;
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("id"));
      if (idVoice) utter.voice = idVoice;

      let finished = false;
      const nextAfter = () => {
        if (finished || !isPlaying) return;
        finished = true;
        autoTimer = setTimeout(() => {
          if (isPlaying) goStep(stepIdx + 1, true);
        }, 900);
      };
      utter.onend = nextAfter;
      utter.onerror = nextAfter;
      // Safety fallback if browser speechSynthesis stalls
      autoTimer = setTimeout(nextAfter, fallbackMs + 6000);
      window.speechSynthesis.speak(utter);
    } else {
      autoTimer = setTimeout(() => {
        if (isPlaying) goStep(stepIdx + 1, true);
      }, fallbackMs);
    }
  }

  function toggleRecordWebm() {
    const btn = document.getElementById("btnRecordWebm");
    const status = document.getElementById("tutRecordStatus");
    if (mediaRecorder && mediaRecorder.state === "recording") {
      stopRecordWebm();
      return;
    }
    if (!canvas.captureStream || typeof MediaRecorder === "undefined") {
      alert("Browser ini belum mendukung perekaman Canvas ke WebM.");
      return;
    }
    try {
      recordedChunks = [];
      const stream = canvas.captureStream(30);
      mediaRecorder = new MediaRecorder(stream, { mimeType: "video/webm;codecs=vp9" });
    } catch (_) {
      const stream = canvas.captureStream(30);
      mediaRecorder = new MediaRecorder(stream);
    }
    mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) recordedChunks.push(e.data); };
    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Tutorial_UAS_AI_Soal_${currentQ ? currentQ.id : 1}.webm`;
      a.click();
      btn.textContent = "⬇️ Rekam Video (.webm)";
      status.textContent = "✅ Video tutorial berhasil diunduh (.webm)!";
    };
    mediaRecorder.start();
    btn.textContent = "⏹ Stop & Unduh (.webm)";
    status.textContent = "🔴 Merekam animasi papan tulis dari Langkah 1...";
    stepIdx = 0;
    startPlayback();
  }

  function stopRecordWebm() {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
    }
  }

  function runAnimLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    const tick = () => {
      animProgress = Math.min(1, animProgress + 0.032);
      drawFrame();
      if (animProgress < 1 || (mediaRecorder && mediaRecorder.state === "recording")) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
  }

  // ==================== CHALKBOARD CANVAS RENDERER ====================
  function drawFrame() {
    if (!ctx || !currentQ) return;
    const W = canvas.width, H = canvas.height;
    const st = currentQ.tutorial.steps[stepIdx];
    const p = animProgress;

    // 1. Dark chalkboard background with subtle grid
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#0b132b");
    grad.addColorStop(1, "#16213e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(148,163,184,0.06)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // 2. Top Header Banner on Chalkboard
    ctx.fillStyle = "rgba(30, 58, 138, 0.55)";
    ctx.fillRect(0, 0, W, 86);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(0, 84, W, 3);

    ctx.fillStyle = "#fbbf24";
    ctx.font = "700 18px Inter, sans-serif";
    ctx.fillText(`VIDEO TUTORIAL STEP-BY-STEP · SOAL #${currentQ.id} (${currentQ.bab} — ${currentQ.dosen})`, 36, 33);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 28px Inter, sans-serif";
    ctx.fillText(st.title, 36, 68);

    // Step counter pill
    drawRoundRect(W - 210, 22, 174, 42, 21, "rgba(245,158,11,0.2)", "#f59e0b");
    ctx.fillStyle = "#fde68a";
    ctx.font = "700 19px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    ctx.fillText(`STEP ${stepIdx + 1} / ${currentQ.tutorial.steps.length}`, W - 123, 50);
    ctx.textAlign = "left";

    // 3. Diagram Body by Topic
    ctx.save();
    ctx.globalAlpha = Math.min(1, p * 1.4);
    const dType = currentQ.tutorial.diagram;
    if (dType === "resolution") drawResolution(st.drawState, p);
    else if (dType === "chaining") drawChaining(st.drawState, p);
    else if (dType === "naivebayes") drawNaiveBayes(st.drawState, p);
    else if (dType === "confusion") drawConfusion(st.drawState, p);
    else if (dType === "bn_rain") drawBNRain(st.drawState, p);
    else if (dType === "bn_plant") drawBNPlant(st.drawState, p);
    else if (dType === "id3") drawID3(st.drawState, p);
    else if (dType === "nn_forward") drawNNForward(st.drawState, p);
    else if (dType === "nn_backprop") drawNNBackprop(st.drawState, p);
    else drawDLCompare(st.drawState, p);
    ctx.restore();

    // 4. Bottom Chalkboard Caption Bar
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.fillRect(0, H - 72, W, 72);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(0, H - 72, W * ((stepIdx + p) / currentQ.tutorial.steps.length), 3);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "500 18px Inter, sans-serif";
    wrapText(st.narration, 36, H - 42, W - 72, 24, 2);
  }

  function drawRoundRect(x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke(); }
  }

  function drawArrow(x1, y1, x2, y2, color = "#94a3b8", lw = 3) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.strokeStyle = color; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 14 * Math.cos(ang - 0.4), y2 - 14 * Math.sin(ang - 0.4));
    ctx.lineTo(x2 - 14 * Math.cos(ang + 0.4), y2 - 14 * Math.sin(ang + 0.4));
    ctx.closePath(); ctx.fill();
  }

  function drawNode(cx, cy, r, label, sub, fill, stroke) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = stroke; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.textAlign = "center";
    ctx.font = "800 22px Inter, sans-serif";
    ctx.fillText(label, cx, cy + (sub ? -3 : 7));
    if (sub) {
      ctx.font = "600 15px JetBrains Mono, monospace";
      ctx.fillStyle = "#fde68a";
      ctx.fillText(sub, cx, cy + 20);
    }
    ctx.textAlign = "left";
  }

  function wrapText(text, x, y, maxW, lh, maxLines = 4) {
    const words = text.split(" ");
    let line = "", lines = [];
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW) {
        lines.push(line);
        line = w;
      } else line = test;
    }
    if (line) lines.push(line);
    lines.slice(0, maxLines).forEach((ln, i) => {
      let out = ln;
      if (i === maxLines - 1 && lines.length > maxLines) out = out.slice(0, -3) + "...";
      ctx.fillText(out, x, y + i * lh);
    });
  }

  function fillTextFit(text, x, y, maxW, fontPrefix, startSize, minSize = 13) {
    let sz = startSize;
    ctx.font = `${fontPrefix} ${sz}px JetBrains Mono, monospace`;
    while (sz > minSize && ctx.measureText(text).width > maxW) {
      sz -= 1;
      ctx.font = `${fontPrefix} ${sz}px JetBrains Mono, monospace`;
    }
    ctx.fillText(text, x, y, maxW);
  }

  function drawCardBox(x, y, w, h, title, lines, accent = "#38bdf8") {
    drawRoundRect(x, y, w, h, 14, "rgba(15, 23, 42, 0.72)", accent);
    const padX = 20;
    const maxW = w - padX * 2;
    ctx.fillStyle = accent;
    ctx.font = "800 20px Inter, sans-serif";
    ctx.fillText(title, x + padX, y + 36, maxW);
    ctx.fillStyle = "#f1f5f9";
    // Compute uniform best font size across all lines in this card so alignment stays crisp
    let sz = 18;
    const minSz = 13.5;
    while (sz > minSz) {
      ctx.font = `500 ${sz}px JetBrains Mono, monospace`;
      const widest = Math.max(0, ...lines.map(ln => ctx.measureText(ln).width));
      if (widest <= maxW) break;
      sz -= 0.5;
    }
    ctx.font = `500 ${sz}px JetBrains Mono, monospace`;
    const availH = h - 78;
    const stepY = lines.length > 1 ? Math.min(31, Math.max(24, Math.floor(availH / (lines.length - 1)))) : 30;
    lines.forEach((ln, i) => {
      ctx.fillText(ln, x + padX, y + 70 + i * stepY, maxW);
    });
  }

  // --- DIAGRAM 1: RESOLUTION ---
  function drawResolution(s) {
    drawCardBox(50, 115, 560, 185, "Konsep Kunci (KPR)", [
      "Soundness    : (KB ⊢ α) ⇒ (KB ⊨ α)",
      "Completeness : (KB ⊨ α) ⇒ (KB ⊢ α)",
      "Kontradiksi  : KB ⊨ α ⇔ (KB ∧ ¬α) unsat"
    ], "#38bdf8");

    if (s >= 1) {
      drawCardBox(640, 115, 590, 185, "Konversi KB ∧ ¬α ke CNF", [
        "KB ∧ ¬α = (B1,1 ⇔ (P1,2 ∨ P2,1)) ∧ ¬B1,1 ∧ P1,2",
        "1) Hapus ⇔ : (B1,1⇒(P1,2∨P2,1)) ∧ ((P1,2∨P2,1)⇒B1,1)",
        "2) Hapus ⇒ : (¬B1,1∨P1,2∨P2,1) ∧ (¬(P1,2∨P2,1)∨B1,1)"
      ], "#f59e0b");
    }
    if (s >= 2) {
      drawCardBox(50, 325, 1180, 120, "Hasil 5 Klausa CNF (De Morgan + Distributif)", [
        "C1:(¬B1,1∨P1,2∨P2,1)   C2:(¬P1,2∨B1,1)   C3:(¬P2,1∨B1,1)   C4:(¬B1,1)   C5:(P1,2)"
      ], "#a78bfa");
    }
    if (s >= 3) {
      drawRoundRect(110, 475, 250, 56, 10, "#1e3a8a", "#38bdf8");
      ctx.fillStyle = "#fff"; ctx.font = "700 20px JetBrains Mono"; ctx.fillText("C2: ¬P1,2 ∨ B1,1", 132, 510);
      drawRoundRect(420, 475, 180, 56, 10, "#1e3a8a", "#38bdf8");
      ctx.fillStyle = "#fff"; ctx.fillText("C4: ¬B1,1", 452, 510);
      drawArrow(360, 503, 660, 503, "#fbbf24", 3);
      drawRoundRect(670, 475, 200, 56, 10, "#92400e", "#fbbf24");
      ctx.fillStyle = "#fff"; ctx.fillText("C6: ¬P1,2", 712, 510);
    }
    if (s >= 4) {
      drawRoundRect(110, 555, 200, 56, 10, "#92400e", "#fbbf24");
      ctx.fillStyle = "#fff"; ctx.font = "700 20px JetBrains Mono"; ctx.fillText("C6: ¬P1,2", 150, 590);
      drawRoundRect(360, 555, 180, 56, 10, "#1e3a8a", "#38bdf8");
      ctx.fillStyle = "#fff"; ctx.fillText("C5: P1,2", 398, 590);
      drawArrow(540, 583, 660, 583, "#22c55e", 4);
      drawRoundRect(670, 555, 520, 56, 10, "#14532d", "#22c55e");
      ctx.fillStyle = "#86efac"; ctx.font = "800 22px Inter"; ctx.fillText("□ EMPTY CLAUSE → KB ⊨ ¬P1,2 TERBUKTI!", 695, 591);
    }
  }

  // --- DIAGRAM 2: FOL FORWARD & BACKWARD CHAINING ---
  function drawChaining(s) {
    drawCardBox(50, 115, 620, 210, "Knowledge Base (Horn Clauses FOL)", [
      "R1: American(x)∧Weapon(y)∧Sells(x,y,z)∧Hostile(z) ⇒ Criminal(x)",
      "R2: Missile(x) ⇒ Weapon(x)",
      "R3: Missile(x) ∧ Owns(Nono,x) ⇒ Sells(West,x,Nono)",
      "R4: Enemy(x,America) ⇒ Hostile(x)"
    ], "#38bdf8");

    if (s >= 1) {
      drawCardBox(700, 115, 530, 210, "Fakta Awal + Existential Instantiation", [
        "F1: American(West)",
        "F2: Enemy(Nono, America)",
        "EI (∃x → M1):",
        "F3a: Owns(Nono, M1)   |   F3b: Missile(M1)"
      ], "#f59e0b");
    }
    if (s >= 2) {
      drawRoundRect(60, 360, 320, 62, 10, "#1e3a8a", "#38bdf8");
      ctx.fillStyle = "#fff"; ctx.font = "700 18px JetBrains Mono"; ctx.fillText("R2 → Weapon(M1)", 85, 398);
      drawRoundRect(430, 360, 380, 62, 10, "#1e3a8a", "#38bdf8");
      ctx.fillStyle = "#fff"; ctx.fillText("R3 → Sells(West,M1,Nono)", 455, 398);
      drawRoundRect(860, 360, 350, 62, 10, "#1e3a8a", "#38bdf8");
      ctx.fillStyle = "#fff"; ctx.fillText("R4 → Hostile(Nono)", 900, 398);
    }
    if (s >= 3) {
      drawArrow(220, 422, 580, 495, "#22c55e", 3);
      drawArrow(620, 422, 620, 495, "#22c55e", 3);
      drawArrow(1030, 422, 660, 495, "#22c55e", 3);
      drawRoundRect(350, 500, 580, 70, 14, "#14532d", "#22c55e");
      ctx.fillStyle = "#86efac"; ctx.font = "800 24px Inter";
      ctx.fillText("R1 {x/West, y/M1, z/Nono} ⇒ Criminal(West) ✓", 375, 544);
    }
    if (s >= 4) {
      drawRoundRect(50, 585, 1180, 48, 8, "rgba(245,158,11,0.18)", "#f59e0b");
      ctx.fillStyle = "#fde68a"; ctx.font = "700 17px Inter, sans-serif";
      ctx.fillText("Perbandingan: Forward Chaining = Data-Driven (bisa kerja ekstra)  |  Backward Chaining = Goal-Driven (lebih fokus & efisien!)", 72, 616, 1136);
    }
  }

  // --- DIAGRAM 3: NAIVE BAYES JAGUNG ---
  function drawNaiveBayes(s) {
    // Mini table on left
    drawCardBox(45, 110, 520, 290, "Dataset Pertanian Jagung (UAS 2025)", [
      "No | Hujan  | pH     | Suhu   | Kelas",
      "1  | Tinggi | Asam   | Dingin | Poor",
      "2  | Rendah | Netral | Panas  | Good",
      "3  | Sedang | Netral | Normal | Good",
      "4  | Rendah | Asam   | Normal | Poor",
      "5  | Sedang | Netral | Panas  | Good",
      "6  | Tinggi | Asam   | Normal | Poor"
    ], "#38bdf8");

    drawCardBox(45, 420, 520, 195, "Input Uji X & Prior", [
      "X = (Hujan=Sedang, pH=Asam, Suhu=Normal)",
      "Prior: P(Good)=3/6=0.5 | P(Poor)=3/6=0.5",
      "Unik: k_Hujan=3, k_pH=2, k_Suhu=3",
      "Laplace (α=1): (count + 1) / (n_c + k_i)"
    ], "#f59e0b");

    if (s >= 1) {
      drawCardBox(600, 110, 635, 110, "Zero-Frequency Problem Terdeteksi!", [
        "count(pH=Asam,Good)=0 & count(Hujan=Sedang,Poor)=0",
        "→ Wajib pakai Laplace Smoothing α = 1 agar ≠ 0!"
      ], "#ef4444");
    }
    if (s >= 2) {
      drawCardBox(600, 238, 635, 130, "Kelas Good (n = 3)", [
        "P(Sed|G)=3/6  |  P(Asam|G)=1/5  |  P(Norm|G)=2/6",
        "Skor(Good) = 0.5 × 3/6 × 1/5 × 2/6 = 1/60 ≈ 0.01667"
      ], "#22c55e");
    }
    if (s >= 3) {
      drawCardBox(600, 385, 635, 130, "Kelas Poor (n = 3)", [
        "P(Sed|P)=1/6  |  P(Asam|P)=4/5  |  P(Norm|P)=3/6",
        "Skor(Poor) = 0.5 × 1/6 × 4/5 × 3/6 = 2/60 ≈ 0.03333"
      ], "#a78bfa");
    }
    if (s >= 4) {
      drawRoundRect(600, 532, 635, 83, 12, "#14532d", "#22c55e");
      ctx.fillStyle = "#ffffff";
      fillTextFit("P(Good|X) = 1/3 (33.33%)  |  P(Poor|X) = 2/3 (66.67%)", 620, 567, 595, "800", 19, 14);
      ctx.fillStyle = "#fde68a"; ctx.font = "800 20px Inter, sans-serif";
      ctx.fillText("KESIMPULAN: Prediksi Kelas = POOR ✓", 620, 599, 595);
    }
  }

  // --- DIAGRAM 4: NAIVE BAYES + CONFUSION MATRIX ---
  function drawConfusion(s) {
    drawCardBox(50, 115, 570, 235, "Naive Bayes Zona Ikan (α = 1, k = 2)", [
      "X = (Suhu=Hangat, Klorofil=Tinggi, Arus=Kuat)",
      "Prior: P(Tinggi)=0.5 | P(Rendah)=0.5 | Penyebut=4+2=6",
      "Skor(Tinggi) = 0.5 × 4/6 × 4/6 × 2/6 = 4/54 (0.0741)",
      "Skor(Rendah) = 0.5 × 2/6 × 2/6 × 4/6 = 2/54 (0.0370)",
      "Normalisasi: P(Tinggi|X) = 66.67% → PREDIKSI TINGGI!"
    ], s <= 2 ? "#f59e0b" : "#38bdf8");

    if (s >= 3) {
      drawCardBox(660, 115, 570, 235, "Confusion Matrix (N = 50)", [
        "               Pred (+)   Pred (-)",
        "Aktual (+)   [ TP = 18 ] [ FN =  5 ]",
        "Aktual (-)   [ FP =  2 ] [ TN = 25 ]",
        "Accuracy  = (18+25)/50 = 86.00%",
        "Precision = 18/20 = 90% | Recall = 18/23 = 78.26%"
      ], "#22c55e");
    }
    if (s >= 4) {
      drawCardBox(50, 380, 1180, 220, "F1-Score & Analisis Prioritas Metrik", [
        "F1-Score = 2 × (0.90 × 0.7826) / (0.90 + 0.7826) = 0.8372 (83.72%)",
        "Sifat Komutatif: Urutan fitur TIDAK mengubah hasil karena perkalian a·b·c = c·b·a.",
        "Deteksi Wabah / Penyakit: Utamakan RECALL karena False Negative (sakit dianggap sehat)",
        "jauh lebih berbahaya daripada False Positive!"
      ], "#a78bfa");
    }
  }

  // --- DIAGRAM 5: BAYESIAN NETWORK RAIN-SPRINKLER-WETGRASS ---
  function drawBNRain(s) {
    // Draw DAG on left
    const rx = 190, ry = 210, sx = 470, sy = 210, wx = 330, wy = 430;
    drawArrow(rx + 36, ry + 50, wx - 28, wy - 56, "#38bdf8", 4);
    drawArrow(sx - 36, sy + 50, wx + 28, wy - 56, "#38bdf8", 4);

    const rFill = s >= 2 ? "#b45309" : "#1e293b";
    const sFill = (s === 1 || s >= 3) ? "#1d4ed8" : "#1e293b";
    const wFill = s >= 2 ? "#1d4ed8" : (s === 1 ? "#b45309" : "#1e293b");
    drawNode(rx, ry, 58, "Rain (R)", "0.20", rFill, s >= 2 ? "#fbbf24" : "#38bdf8");
    drawNode(sx, sy, 58, "Sprink (S)", "0.40", sFill, "#38bdf8");
    drawNode(wx, wy, 62, "Wet (W)", "CPT", wFill, "#22c55e");

    ctx.fillStyle = "#cbd5e1"; ctx.font = "600 16px Inter";
    ctx.fillText("Biru = Evidence (Diketahui)   |   Emas = Query (Dicari)", 90, 560);

    // Right calculation panel
    if (s === 0) {
      drawCardBox(600, 130, 635, 420, "1. Faktorisasi DAG & Marginal P(W=T)", [
        "P(R, S, W) = P(R) · P(S) · P(W | R, S)",
        "",
        "P(W=T) = (0.99)(0.2)(0.4) = 0.0792",
        "       + (0.90)(0.2)(0.6) = 0.1080",
        "       + (0.80)(0.8)(0.4) = 0.2560",
        "       + (0.00)(0.8)(0.6) = 0.0000",
        "-----------------------------------",
        "P(W=T) = 0.4432  (44.32%)"
      ], "#38bdf8");
    } else if (s === 1) {
      drawCardBox(600, 130, 635, 360, "2. Causal Inference: P(W=T | S=T)", [
        "Arah: Sebab (S) → Akibat (W), R = Hidden",
        "Marginalisasi atas R:",
        "P(W=T | S=T) = P(W|R=T,S=T)P(R=T)",
        "             + P(W|R=F,S=T)P(R=F)",
        "             = (0.99)(0.20) + (0.80)(0.80)",
        "             = 0.1980 + 0.6400 = 0.8380 (83.8%)"
      ], "#f59e0b");
    } else if (s === 2) {
      drawCardBox(600, 130, 635, 380, "3. Diagnostic Inference: P(R=T | W=T)", [
        "Arah: Akibat (W) → Sebab (R) [Bayes Rule]",
        "P(W=T | R=T) = (0.99)(0.40) + (0.90)(0.60)",
        "             = 0.3960 + 0.5400 = 0.9360",
        "",
        "P(R=T | W=T) = [0.9360 × 0.20] / 0.4432",
        "             = 0.1872 / 0.4432 = 0.4224 (42.24%)"
      ], "#22c55e");
    } else if (s === 3) {
      drawCardBox(600, 130, 635, 360, "4. Intercausal Inference: P(R=T | W=T, S=T)", [
        "Diketahui 2 bukti: W = true DAN S = true",
        "",
        "P(R=T | W=T, S=T) = [P(W|R=T,S=T)·P(R=T)] / P(W|S=T)",
        "                  = (0.99 × 0.20) / 0.8380",
        "                  = 0.1980 / 0.8380",
        "                  = 0.2363  (23.63%!)"
      ], "#a78bfa");
    } else {
      drawCardBox(600, 130, 635, 400, "5. EXPLAINING AWAY (V-Structure)", [
        "P(R=T | W=T)      = 42.24%",
        "P(R=T | W=T, S=T) = 23.63%  (TURUN DRASTIS!)",
        "",
        "Mengapa? Koneksi R → W ← S (Converging):",
        "• Awalnya R dan S independen.",
        "• Saat W diamati, R & S saling bersaing.",
        "• Bukti S sudah 'menjelaskan' W basah,",
        "  sehingga peluang R (Hujan) menurun!"
      ], "#f59e0b");
    }
  }

  // --- DIAGRAM 6: BAYESIAN NETWORK PENYAKIT TANAMAN ---
  function drawBNPlant(s) {
    drawArrow(165, 225, 285, 315, "#38bdf8", 3.5);
    drawArrow(455, 225, 335, 315, "#38bdf8", 3.5);
    drawArrow(285, 385, 170, 475, "#22c55e", 3.5);
    drawArrow(335, 385, 450, 475, "#22c55e", 3.5);

    drawNode(140, 190, 48, "H", "0.35", s >= 3 ? "#1d4ed8" : "#1e293b", "#38bdf8");
    drawNode(480, 190, 48, "T", "0.30", "#1e293b", "#38bdf8");
    drawNode(310, 350, 56, "D (Jamur)", "Query", s >= 1 ? "#b45309" : "#1e293b", "#fbbf24");
    drawNode(140, 510, 48, "Y", "Kuning", s >= 2 ? "#1d4ed8" : "#1e293b", "#22c55e");
    drawNode(480, 510, 48, "B", "Bercak", s >= 2 ? "#1d4ed8" : "#1e293b", "#22c55e");

    const panels = [
      ["1. Tiga Koneksi pada Graf 5-Simpul", [
        "• Linear (H→D→Y): H ⊥ Y | D",
        "• Diverging (Y←D→B): Y ⊥ B | D",
        "  ⇒ P(Y,B | D) = P(Y|D)·P(B|D)!",
        "• Converging (H→D←T): H & T dependen",
        "  jika D (atau Y/B) diamati!"
      ]],
      ["2. Prior P(D = true)", [
        "P(D=T) = (0.90)(0.35)(0.30) = 0.09450",
        "       + (0.65)(0.35)(0.70) = 0.15925",
        "       + (0.55)(0.65)(0.30) = 0.10725",
        "       + (0.10)(0.65)(0.70) = 0.04550",
        "P(D=T) = 0.4065  |  P(D=F) = 0.5935"
      ]],
      ["3. Diagnostic: P(D=T | Y=T, B=T)", [
        "Suku D=T: 0.85 × 0.80 × 0.4065 = 0.27642",
        "Suku D=F: 0.20 × 0.15 × 0.5935 = 0.01781",
        "Total   : 0.29423",
        "",
        "P(D=T | Y,B) = 0.27642 / 0.29423 = 93.95%"
      ]],
      ["4. Mixed Inference: Hitung P(D=T | H=T)", [
        "Evidence dari atas (H=T) & bawah (Y=T, B=T)",
        "Marginalisasi T:",
        "P(D=T | H=T) = (0.90)(0.30) + (0.65)(0.70)",
        "             = 0.270 + 0.455 = 0.7250",
        "P(D=F | H=T) = 0.2750"
      ]],
      ["5. Hasil Akhir Mixed Inference", [
        "Suku D=T: 0.85 × 0.80 × 0.7250 = 0.49300",
        "Suku D=F: 0.20 × 0.15 × 0.2750 = 0.00825",
        "P(D=T | H,Y,B) = 0.49300 / 0.50125",
        "               = 0.9835 (98.35%!)",
        "BN unggul: dukung kausal multi-level!"
      ]]
    ];
    drawCardBox(595, 145, 640, 390, panels[s][0], panels[s][1], "#f59e0b");
  }

  // --- DIAGRAM 7: DECISION TREE ID3 ---
  function drawID3(s) {
    if (s === 0) {
      drawCardBox(100, 140, 1080, 400, "Langkah 1: Entropy Awal Dataset Pertanian (8 Data)", [
        "Distribusi Kelas:  Panen = Ya (5 data)  |  Panen = Tidak (3 data)",
        "",
        "H(S) = -(5/8)·log2(5/8) - (3/8)·log2(3/8)",
        "     = -(0.625)(-0.6781) - (0.375)(-1.4150)",
        "     = 0.4238 + 0.5306",
        "     = 0.9544 bits"
      ], "#38bdf8");
      return;
    }

    // Draw tree growing step by step on left
    drawRoundRect(265, 130, 180, 58, 12, "#b45309", "#fbbf24");
    ctx.fillStyle = "#fff"; ctx.font = "800 22px Inter"; ctx.textAlign = "center";
    ctx.fillText("CUACA", 355, 166);
    ctx.textAlign = "left";

    // Branches from CUACA
    drawArrow(300, 188, 145, 290, "#38bdf8", 3);
    drawArrow(355, 188, 355, 290, "#22c55e", 3);
    drawArrow(410, 188, 565, 290, "#a78bfa", 3);

    ctx.fillStyle = "#fde68a"; ctx.font = "700 16px Inter";
    ctx.fillText("Cerah", 175, 240);
    ctx.fillText("Mendung", 362, 245);
    ctx.fillText("Hujan", 498, 240);

    // Mendung leaf (always pure!)
    drawRoundRect(295, 295, 120, 50, 25, "#14532d", "#22c55e");
    ctx.fillStyle = "#86efac"; ctx.font = "800 19px Inter"; ctx.textAlign = "center";
    ctx.fillText("YA (H=0)", 355, 327);
    ctx.textAlign = "left";

    if (s >= 2) {
      drawRoundRect(55, 295, 180, 52, 10, "#1e3a8a", "#38bdf8");
      ctx.fillStyle = "#fff"; ctx.font = "800 18px Inter"; ctx.textAlign = "center";
      ctx.fillText("KELEMBABAN", 145, 327);
      ctx.textAlign = "left";
      drawArrow(110, 347, 80, 445, "#ef4444", 3);
      drawArrow(180, 347, 215, 445, "#22c55e", 3);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "700 15px Inter";
      ctx.fillText("Tinggi", 45, 405); ctx.fillText("Normal", 198, 405);
      drawRoundRect(30, 450, 105, 46, 23, "#7f1d1d", "#ef4444");
      drawRoundRect(160, 450, 105, 46, 23, "#14532d", "#22c55e");
      ctx.fillStyle = "#fff"; ctx.font = "800 17px Inter"; ctx.textAlign = "center";
      ctx.fillText("TIDAK", 82, 479); ctx.fillText("YA", 212, 479); ctx.textAlign = "left";
    }
    if (s >= 3) {
      drawRoundRect(475, 295, 170, 52, 10, "#581c87", "#a78bfa");
      ctx.fillStyle = "#fff"; ctx.font = "800 18px Inter"; ctx.textAlign = "center";
      ctx.fillText("ANGIN", 560, 327);
      ctx.textAlign = "left";
      drawArrow(525, 347, 495, 445, "#22c55e", 3);
      drawArrow(595, 347, 630, 445, "#ef4444", 3);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "700 15px Inter";
      ctx.fillText("Lemah", 455, 405); ctx.fillText("Kuat", 618, 405);
      drawRoundRect(445, 450, 105, 46, 23, "#14532d", "#22c55e");
      drawRoundRect(575, 450, 105, 46, 23, "#7f1d1d", "#ef4444");
      ctx.fillStyle = "#fff"; ctx.font = "800 17px Inter"; ctx.textAlign = "center";
      ctx.fillText("YA", 497, 479); ctx.fillText("TIDAK", 627, 479); ctx.textAlign = "left";
    }

    // Right info card
    const info = [
      null,
      ["Information Gain (Pilih Root)", ["IG(Cuaca)      = 0.2657 ← ROOT!", "IG(Angin)      = 0.1589", "IG(Kelembaban) = 0.0488", "", "Mendung (2 Ya, 0 Tdk) → Daun Murni!"]],
      ["Pecah Cabang Cerah (H=0.9183)", ["Kelembaban → IG = 0.9183 (MURNI!)", "• Tinggi → Tidak (2 data)", "• Normal → Ya (1 data)", "Angin hanya IG = 0.2516"]],
      ["Pecah Cabang Hujan (H=0.9183)", ["Angin → IG = 0.9183 (MURNI!)", "• Lemah → Ya (2 data)", "• Kuat  → Tidak (1 data)", "Kelembaban hanya IG = 0.2516"]],
      ["5 IF–THEN Rules Final", ["R1: IF Cuaca=Mendung THEN Ya", "R2: IF Cerah ∧ Lembab=Tinggi THEN Tidak", "R3: IF Cerah ∧ Lembab=Normal THEN Ya", "R4: IF Hujan ∧ Angin=Lemah THEN Ya", "R5: IF Hujan ∧ Angin=Kuat THEN Tidak"]]
    ];
    drawCardBox(715, 140, 520, 390, info[s][0], info[s][1], "#f59e0b");
  }

  // --- DIAGRAM 8: NN FORWARD PROPAGATION ---
  function drawNNForward(s) {
    const xPos = [150, 390, 610];
    const inY = [240, 440], hidY = [220, 460], outY = 340;
    // Edges
    const c1 = s >= 1 ? "#22c55e" : "#475569";
    const c2 = s >= 2 ? "#22c55e" : "#475569";
    const c3 = s >= 3 ? "#fbbf24" : "#475569";
    drawArrow(xPos[0] + 44, inY[0], xPos[1] - 50, hidY[0], c1, 3.5);
    drawArrow(xPos[0] + 44, inY[1], xPos[1] - 50, hidY[0] + 15, c1, 3.5);
    drawArrow(xPos[0] + 44, inY[0] + 15, xPos[1] - 50, hidY[1] - 15, c2, 3.5);
    drawArrow(xPos[0] + 44, inY[1], xPos[1] - 50, hidY[1], c2, 3.5);
    drawArrow(xPos[1] + 50, hidY[0], xPos[2] - 52, outY - 12, c3, 4);
    drawArrow(xPos[1] + 50, hidY[1], xPos[2] - 52, outY + 12, c3, 4);

    drawNode(xPos[0], inY[0], 42, "x1", "2.0", "#1e3a8a", "#38bdf8");
    drawNode(xPos[0], inY[1], 42, "x2", "1.0", "#1e3a8a", "#38bdf8");
    drawNode(xPos[1], hidY[0], 48, "h1", s >= 1 ? "0.690" : "?", s >= 1 ? "#14532d" : "#1e293b", c1);
    drawNode(xPos[1], hidY[1], 48, "h2", s >= 2 ? "0.525" : "?", s >= 2 ? "#14532d" : "#1e293b", c2);
    drawNode(xPos[2], outY, 52, "y", s >= 3 ? "0.670" : "?", s >= 3 ? "#b45309" : "#1e293b", c3);

    const panels = [
      ["1. Arsitektur MLP 2–2–1 (Sigmoid)", ["Sigmoid: σ(z) = 1 / (1 + e^-z) ∈ (0,1)", "ReLU   : max(0, z) ∈ [0, ∞)", "Tanh   : (e^z - e^-z)/(e^z + e^-z)", "", "Input: x1 = 2.0, x2 = 1.0, target t = 0.90"]],
      ["2. Hidden Neuron h1", ["zh1 = (0.5)(2.0) + (-0.4)(1.0) + 0.2", "    = 1.0 - 0.4 + 0.2 = 0.8000", "", "ah1 = σ(0.8) = 1 / (1 + e^-0.8)", "    ≈ 0.6900"]],
      ["3. Hidden Neuron h2", ["zh2 = (-0.3)(2.0) + (0.8)(1.0) - 0.1", "    = -0.6 + 0.8 - 0.1 = 0.1000", "", "ah2 = σ(0.1) = 1 / (1 + e^-0.1)", "    ≈ 0.5250"]],
      ["4. Output Layer (Prediksi y)", ["zout = (1.2)(0.6900) + (-0.8)(0.5250) + 0.3", "     = 0.8280 - 0.4200 + 0.3000", "     = 0.7080", "", "y = σ(0.7080) ≈ 0.6700"]],
      ["5. Hitung Loss MSE", ["Target t = 0.90  |  Prediksi y = 0.6700", "", "L = 1/2 · (y - t)^2", "  = 0.5 × (0.6700 - 0.9000)^2", "  = 0.5 × 0.0529 = 0.02645 ✓"]]
    ];
    drawCardBox(700, 145, 535, 385, panels[s][0], panels[s][1], "#38bdf8");
  }

  // --- DIAGRAM 9: NN BACKPROPAGATION ---
  function drawNNBackprop(s) {
    // Backward red arrows!
    drawNode(180, 230, 50, "ah1", "0.80", "#1e3a8a", "#38bdf8");
    drawNode(180, 450, 50, "ah2", "0.50", "#1e3a8a", "#38bdf8");
    drawNode(480, 340, 58, "y=0.731", "t=0.90", "#991b1b", "#ef4444");

    const bc = s >= 2 ? "#ef4444" : "#64748b";
    drawArrow(422, 320, 235, 245, bc, 4);
    drawArrow(422, 360, 235, 435, bc, 4);
    ctx.fillStyle = "#fca5a5"; ctx.font = "700 17px JetBrains Mono";
    ctx.fillText("wh1,o = 2.0", 265, 250);
    ctx.fillText("wh2,o = -1.5", 260, 445);
    ctx.fillStyle = "#fde68a";
    ctx.fillText("← Aliran Gradien (Backprop)", 200, 555);

    const panels = [
      ["1. Loss MSE & Error Output", ["y = 0.731  |  target t = 0.90  |  η = 0.1", "Error (y - t) = 0.731 - 0.90 = -0.169", "", "Loss = 1/2 · (-0.169)^2 = 0.01428"]],
      ["2. Turunan Sigmoid & Delta (δo)", ["σ'(z) = y(1 - y) = 0.731 × 0.269", "      = 0.19664", "", "δo = (y - t) · y(1 - y)", "   = (-0.169)(0.19664) = -0.03323"]],
      ["3. Chain Rule Gradien Parameter", ["∂L/∂wh1,o = δo · ah1 = (-0.03323)(0.80)", "          = -0.02659", "∂L/∂wh2,o = δo · ah2 = (-0.03323)(0.50)", "          = -0.01662", "∂L/∂bo    = δo = -0.03323"]],
      ["4. Update Bobot (w_new = w - η·grad)", ["wh1,o_new = 2.0  - 0.1(-0.02659) =  2.00266", "wh2,o_new = -1.5 - 0.1(-0.01662) = -1.49834", "bo_new    = 0.5  - 0.1(-0.03323) =  0.50332", "", "Semua bobot NAIK → prediksi mendekati 0.90!"]],
      ["5. Catatan Teori: Vanishing Gradient", ["Turunan maks Sigmoid = 0.25 (sangat kecil).", "Pada jaringan sangat dalam, perkalian Chain", "Rule membuat gradien di layer awal ≈ 0.", "Solusi modern: pakai aktivasi ReLU!"]]
    ];
    drawCardBox(590, 145, 645, 385, panels[s][0], panels[s][1], "#ef4444");
  }

  // --- DIAGRAM 10: DEEP LEARNING & DISKRIMINATIF VS GENERATIF ---
  function drawDLCompare(s) {
    if (s === 0) {
      drawCardBox(50, 130, 1180, 200, "Traditional ML vs Deep Learning (End-to-End)", [
        "Traditional ML : Input → [Handcrafted Features oleh Manusia] → Classifier → Output",
        "Deep Learning  : Input Pixels → Edges → Textures → Parts → Objects (Otomatis!)"
      ], "#38bdf8");
      drawCardBox(50, 360, 1180, 210, "Terinspirasi Visual Cortex Manusia (Ventral Visual Stream)", [
        "Setiap hidden layer mengekstrak representasi fitur yang makin abstrak & hierarkis.",
        "Sangat unggul pada data tidak terstruktur berdimensi tinggi: citra, audio, teks!"
      ], "#f59e0b");
    } else if (s === 1 || s === 2) {
      drawCardBox(50, 125, 570, 460, "MODEL DISKRIMINATIF: P(Y | X)", [
        "• Fokus: garis pemisah (decision boundary)",
        "• Tidak bisa generate data baru",
        "",
        "Contoh Wajib (Slide YHY):",
        "1. KNN & Logistic Regression",
        "2. Support Vector Machine (SVM)",
        "3. Decision Tree & Random Forest",
        "4. Neural Network (MLP / CNN) & CRF"
      ], s === 1 ? "#fbbf24" : "#38bdf8");
      drawCardBox(655, 125, 575, 460, "MODEL GENERATIF: P(X, Y)", [
        "• Fokus: distribusi bersama tiap kelas",
        "• BISA generate sampel data sintetis baru!",
        "",
        "Contoh Wajib (Slide YHY):",
        "1. Naive Bayes & Bayesian Network",
        "2. Gaussian Mixture Model (GMM / EM)",
        "3. Hidden Markov Model (HMM) & LDA",
        "4. Variational Autoencoder (VAE) & GAN"
      ], s === 2 ? "#fbbf24" : "#22c55e");
    } else if (s === 3) {
      drawCardBox(50, 130, 560, 440, "Training / Validation / Testing", [
        "• Training   : belajar bobot/parameter",
        "• Validation : tuning hyperparameter",
        "               & deteksi overfitting",
        "• Testing    : evaluasi akhir objektif",
        "",
        "Jangan pernah tuning pakai Test Set!"
      ], "#38bdf8");
      drawCardBox(650, 130, 580, 440, "Underfitting vs Overfitting", [
        "UNDERFITTING (High Bias):",
        "  Error Train TINGGI & Error Val TINGGI",
        "  → Model terlalu sederhana",
        "",
        "OVERFITTING (High Variance):",
        "  Error Train RENDAH, Error Val TINGGI",
        "  → Solusi: +data, dropout, regularisasi"
      ], "#ef4444");
    } else {
      drawCardBox(50, 125, 570, 215, "1. CNN (Convolutional NN)", [
        "• Konvolusi + Pooling (fitur spasial)",
        "• Cocok: Citra, Video, Computer Vision"
      ], "#38bdf8");
      drawCardBox(655, 125, 575, 215, "2. RNN / LSTM / GRU", [
        "• Memori sekuens; LSTM cegah vanishing grad",
        "• Cocok: Teks/NLP, Speech, Time-Series"
      ], "#22c55e");
      drawCardBox(50, 370, 570, 215, "3. Autoencoder / VAE", [
        "• Encoder → Latent Space → Decoder",
        "• Cocok: Kompresi fitur, Anomali, Generasi"
      ], "#a78bfa");
      drawCardBox(655, 370, 575, 215, "4. GAN (Generative Adversarial)", [
        "• Generator vs Discriminator (kompetisi)",
        "• Cocok: Sintesis citra & data realistis"
      ], "#f59e0b");
    }
  }

  return { init, loadQuestion, pausePlayback };
})();
