// AI Vision Grader for Handwritten Paper Answers (Supports Google Gemini API & OpenAI API)
window.AIGrader = (function () {
  const KEY_STORAGE = "uas_ai_grader_cfg_v1";

  function getConfig() {
    try {
      return JSON.parse(localStorage.getItem(KEY_STORAGE) || "{}") || {};
    } catch (_) {
      return {};
    }
  }

  function saveConfig(cfg) {
    localStorage.setItem(KEY_STORAGE, JSON.stringify(cfg));
  }

  function clearConfig() {
    localStorage.removeItem(KEY_STORAGE);
  }

  // Compress uploaded photo to clean JPEG (max 1400px) so API upload is fast & crisp
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1400;
          let w = img.width, h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
            else { w = Math.round((w * maxDim) / h); h = maxDim; }
          }
          const c = document.createElement("canvas");
          c.width = w; c.height = h;
          const ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = c.toDataURL("image/jpeg", 0.84);
          resolve({
            dataUrl,
            mimeType: "image/jpeg",
            base64: dataUrl.split(",")[1]
          });
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
  }

  function buildPrompt(question, studentText) {
    const subList = question.subQuestions
      .map(sq => `(${sq.id}) [${sq.pts} poin]: ${stripHtml(sq.text)}`)
      .join("\n");
    const solList = question.solutions
      .map(sol => `Kunci ${sol.title}:\n${stripHtml(sol.html)}`)
      .join("\n\n");

    return `Kamu adalah dosen penguji ahli Mata Kuliah Pengantar Kecerdasan Buatan (SSMI IPB University).
Tugasmu: Baca tulisan tangan mahasiswa pada foto kertas jawaban (dan/atau teks tambahan) untuk soal berikut, lalu nilai secara objektif, teliti, dan mendidik dalam Bahasa Indonesia!

=== SOAL #${question.id} (${question.bab} - ${question.dosen}) ===
Judul: ${question.title}
Konteks: ${stripHtml(question.contextHtml)}

Anak Soal (Total ${question.totalPoints} poin):
${subList}

=== KUNCI JAWABAN & RUBRIK RESMI ===
${solList}

=== TEKS TAMBAHAN MAHASISWA ===
${studentText ? studentText : "(Tidak ada teks tambahan; baca dari foto kertas yang dilampirkan.)"}

=== INSTRUKSI PENILAIAN ===
1. Cocokkan jawaban mahasiswa di kertas untuk setiap anak soal (a, b, c, d) dengan kunci resmi.
2. Untuk soal hitungan, beri toleransi pembulatan desimal ±0.02 jika langkah/rumusnya benar.
3. Tentukan status tiap anak soal: "benar" (poin penuh/hampir penuh), "parsial" (sebagian benar), atau "salah" (salah/kosong/tidak dijawab).
4. Jelaskan DENGAN JELAS mengapa jawaban mahasiswa tersebut benar, bagian mana yang salah/kurang, dan bagaimana jawaban yang benar seharusnya.
5. KEMBALIKAN HANYA JSON VALID (tanpa markdown code fence) dengan format persis:
{
  "skor_total": 0,
  "maks_poin": ${question.totalPoints},
  "persentase": 0,
  "jumlah_benar": 0,
  "jumlah_parsial": 0,
  "jumlah_salah": 0,
  "ringkasan": "Ringkasan singkat performa mahasiswa secara keseluruhan",
  "detail": [
    {
      "sub": "a",
      "status": "benar|parsial|salah",
      "poin_diperoleh": 0,
      "poin_maks": 5,
      "jawaban_terbaca": "Ringkasan singkat apa yang terbaca di kertas mahasiswa untuk anak soal ini",
      "penjelasan": "Penjelasan rinci mengapa jawaban ini benar atau salah, beserta koreksi langkah yang tepat"
    }
  ]
}`;
  }

  function parseJsonResponse(rawText) {
    let cleaned = rawText.trim();
    const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenceMatch) cleaned = fenceMatch[1].trim();
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end !== -1) cleaned = cleaned.slice(start, end + 1);
    return JSON.parse(cleaned);
  }

  async function gradeWithAI(question, photos, studentText) {
    const cfg = getConfig();
    if (!cfg.apiKey) {
      throw new Error("NO_API_KEY");
    }
    const prompt = buildPrompt(question, studentText);

    if (cfg.provider === "openai") {
      const content = [{ type: "text", text: prompt }];
      photos.forEach(p => {
        content.push({ type: "image_url", image_url: { url: p.dataUrl } });
      });
      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${cfg.apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.1,
          messages: [{ role: "user", content }]
        })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error?.message || `OpenAI HTTP ${resp.status}`);
      return parseJsonResponse(data.choices[0].message.content);
    } else {
      // Google Gemini Multimodal REST API
      const model = cfg.geminiModel || "gemini-2.5-flash";
      const parts = [{ text: prompt }];
      photos.forEach(p => {
        parts.push({ inline_data: { mime_type: p.mimeType, data: p.base64 } });
      });
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: { temperature: 0.1, responseMimeType: "application/json" }
        })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error?.message || `Gemini HTTP ${resp.status}`);
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error("AI tidak mengembalikan teks penilaian.");
      return parseJsonResponse(text);
    }
  }

  return { getConfig, saveConfig, clearConfig, compressImage, buildPrompt, gradeWithAI };
})();
