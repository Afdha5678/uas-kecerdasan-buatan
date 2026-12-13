window.AI_QUESTIONS = [
  // ======================== SOAL 1: BAB 8A (KPR) ========================
  {
    id: 1,
    bab: "Bab 8A (Pertemuan 9)",
    dosen: "KPR",
    type: "teori",
    hot: true,
    title: "Logical Inference: Soundness, Completeness, CNF & Algoritma Resolution (Wumpus World)",
    totalPoints: 20,
    contextHtml: `
      <p>Pada lingkungan <b>Wumpus World</b>, seorang agen berada di petak <code>[1,1]</code> dan tidak merasakan angin (<i>no breeze</i>). Diketahui aturan dunia bahwa petak <code>[1,1]</code> berangin (<code>B<sub>1,1</sub></code>) <b>jika dan hanya jika</b> terdapat lubang (<i>pit</i>) di petak tetangga <code>[1,2]</code> (<code>P<sub>1,2</sub></code>) atau <code>[2,1]</code> (<code>P<sub>2,1</sub></code>).</p>
      <div class="formula">KB = (B1,1 ⇔ (P1,2 ∨ P2,1)) ∧ ¬B1,1
Query (α) = ¬P1,2   ("Tidak ada pit di petak [1,2]")</div>
    `,
    subQuestions: [
      { id: "a", pts: 5, text: "Jelaskan perbedaan <b>Entailment (KB ⊨ α)</b>, <b>Soundness</b>, dan <b>Completeness</b> dalam prosedur inferensi logika, serta tuliskan dasar <i>Proof by Contradiction</i> yang digunakan oleh algoritma Resolution!" },
      { id: "b", pts: 5, text: "Konversikan kalimat <code>KB ∧ ¬α</code> ke dalam bentuk <b>Conjunctive Normal Form (CNF)</b> dengan menuliskan keempat langkah transformasinya secara berurutan!" },
      { id: "c", pts: 6, text: "Terapkan algoritma <b>Resolution</b> pada himpunan klausa CNF hasil bagian (b) untuk membuktikan apakah <code>KB ⊨ ¬P<sub>1,2</sub></code>! Tunjukkan setiap pasangan klausa yang diresolusi hingga mencapai kondisi berhenti." },
      { id: "d", pts: 4, text: "Jika pada kasus lain query diubah menjadi <code>α₂ = P<sub>2,1</sub></code> dan algoritma Resolution berhenti tanpa menghasilkan <i>empty clause</i> (□), apa kesimpulannya terhadap status <code>α₂</code>?" }
    ],
    solutions: [
      {
        id: "a",
        title: "(a) Entailment, Soundness, Completeness & Proof by Contradiction",
        html: `<ul>
          <li><b>Entailment (KB ⊨ α):</b> α bernilai benar pada setiap model (interpretasi) di mana KB bernilai benar.</li>
          <li><b>Soundness:</b> Prosedur inferensi <i>i</i> disebut <i>sound</i> jika setiap kali <code>KB ⊢<sub>i</sub> α</code>, maka pasti <code>KB ⊨ α</code> (tidak pernah menghasilkan kesimpulan keliru).</li>
          <li><b>Completeness:</b> Prosedur <i>i</i> disebut <i>complete</i> jika setiap kali <code>KB ⊨ α</code>, maka pasti <code>KB ⊢<sub>i</sub> α</code> (semua fakta benar yang ter-entail pasti dapat diturunkan).</li>
          <li><b>Proof by Contradiction:</b> <code>KB ⊨ α</code> jika dan hanya jika <code>(KB ∧ ¬α)</code> <b>unsatisfiable</b> (kontradiksi / menghasilkan klausa kosong □).</li>
        </ul>`
      },
      {
        id: "b",
        title: "(b) Konversi KB ∧ ¬α ke CNF (4 Langkah)",
        html: `<div class="formula">Awal: KB ∧ ¬α = (B1,1 ⇔ (P1,2 ∨ P2,1)) ∧ ¬B1,1 ∧ P1,2   [karena ¬(¬P1,2) ≡ P1,2]
1. Hapus ⇔:  (B1,1 ⇒ (P1,2 ∨ P2,1)) ∧ ((P1,2 ∨ P2,1) ⇒ B1,1) ∧ ¬B1,1 ∧ P1,2
2. Hapus ⇒:  (¬B1,1 ∨ P1,2 ∨ P2,1) ∧ (¬(P1,2 ∨ P2,1) ∨ B1,1) ∧ ¬B1,1 ∧ P1,2
3. De Morgan: (¬B1,1 ∨ P1,2 ∨ P2,1) ∧ ((¬P1,2 ∧ ¬P2,1) ∨ B1,1) ∧ ¬B1,1 ∧ P1,2
4. Distributif: (¬B1,1 ∨ P1,2 ∨ P2,1) ∧ (¬P1,2 ∨ B1,1) ∧ (¬P2,1 ∨ B1,1) ∧ ¬B1,1 ∧ P1,2</div>
        <p>Diperoleh <b>5 klausa CNF</b>: C1=(¬B1,1∨P1,2∨P2,1), C2=(¬P1,2∨B1,1), C3=(¬P2,1∨B1,1), C4=(¬B1,1), C5=(P1,2).</p>`
      },
      {
        id: "c",
        title: "(c) Langkah Resolusi hingga Empty Clause (□)",
        html: `<div class="formula">Langkah 1: Resolusi C2 (¬P1,2 ∨ B1,1) dengan C4 (¬B1,1)  [literal komplementer: B1,1 & ¬B1,1]
           ⇒ Klausa baru C6 = (¬P1,2)
Langkah 2: Resolusi C6 (¬P1,2) dengan C5 (P1,2)          [literal komplementer: ¬P1,2 & P1,2]
           ⇒ Empty Clause (□) / Kontradiksi!</div>
        <p><b>Kesimpulan:</b> Karena diperoleh <b>empty clause (□)</b>, maka <code>KB ∧ ¬α</code> adalah <b>unsatisfiable</b>, sehingga terbukti <b><code>KB ⊨ ¬P<sub>1,2</sub></code> (True — petak [1,2] aman dari pit)</b>.</p>`
      },
      {
        id: "d",
        title: "(d) Kondisi Berhenti Tanpa Empty Clause",
        html: `<p>Jika tidak ada lagi klausa baru yang dapat dibentuk dan <b>tidak ditemukan empty clause (□)</b>, maka <code>KB ∧ ¬α₂</code> adalah <b>satisfiable</b>. Artinya <code>KB ⊭ P<sub>2,1</sub></code> — kalimat <code>P<sub>2,1</sub></code> <b>tidak dapat dibuktikan benar</b> (tidak ter-entail oleh KB; bahkan dalam kasus ini <code>¬P<sub>2,1</sub></code> yang benar).</p>`
      }
    ],
    tutorial: {
      diagram: "resolution",
      steps: [
        { title: "1. Pahami Target & Konsep Soundness–Completeness", narration: "Langkah pertama, kita pahami konsep dasar inferensi logika Bu Karlisa. Soundness berarti setiap kesimpulan yang diturunkan prosedur pasti benar secara logis, sedangkan Completeness berarti setiap kebenaran logis pasti bisa ditemukan. Algoritma Resolution bekerja dengan Proof by Contradiction: untuk membuktikan KB entails alfa, kita buktikan KB dan negasi alfa menghasilkan kontradiksi.", drawState: 0 },
        { title: "2. Bentuk KB ∧ ¬α dan Eliminasi ⇔ & ⇒", narration: "Kita punya KB yaitu B11 biimplikasi P12 atau P21, dan tidak B11. Karena query alfa adalah negasi P12, maka negasi alfa adalah P12. Pada tahap konversi CNF, langkah 1 pecah biimplikasi menjadi dua implikasi, lalu langkah 2 ubah semua implikasi A panah B menjadi negasi A atau B.", drawState: 1 },
        { title: "3. Hukum De Morgan & Distributif → 5 Klausa CNF", narration: "Langkah 3, masukkan tanda negasi ke dalam kurung dengan hukum De Morgan sehingga negasi dari P12 atau P21 menjadi negasi P12 dan negasi P21. Langkah 4, distribusikan operator DAN atas ATAU sehingga kita memperoleh tepat 5 klausa CNF yang siap diresolusi.", drawState: 2 },
        { title: "4. Resolusi Pasangan Literal Komplementer", narration: "Sekarang kita pasangkan klausa yang punya literal saling berlawanan. Ambil klausa C2 yaitu negasi P12 atau B11, pasangkan dengan C4 yaitu negasi B11. Literal B11 dan negasi B11 saling menghilangkan, menyisakan klausa baru C6 yaitu negasi P12.", drawState: 3 },
        { title: "5. Muncul Empty Clause (□) → Query Terbukti!", narration: "Terakhir, pasangkan klausa C6 negasi P12 dengan klausa C5 P12. Keduanya saling meniadakan dan menghasilkan empty clause atau kotak kosong! Artinya KB dan negasi alfa unsatisfiable, sehingga terbukti bahwa KB entails negasi P12, petak 1 koma 2 aman tanpa pit!", drawState: 4 }
      ]
    }
  },

  // ======================== SOAL 2: BAB 8B (KPR) ========================
  {
    id: 2,
    bab: "Bab 8B (Pertemuan 9)",
    dosen: "KPR",
    type: "teori",
    hot: true,
    title: "First-Order Logic (FOL), Instantiation, Forward Chaining & Backward Chaining",
    totalPoints: 20,
    contextHtml: `
      <p>Diberikan narasi klasik <b>Colonel West</b> dalam <i>First-Order Logic (FOL)</i>:</p>
      <p><i>"Hukum menyatakan bahwa merupakan kejahatan bagi seorang warga Amerika untuk menjual senjata kepada negara yang bermusuhan. Negara Nono, yang merupakan musuh Amerika, memiliki beberapa misil, dan seluruh misilnya dijual kepadanya oleh Kolonel West, yang adalah warga Amerika. Selain itu, setiap misil adalah senjata, dan setiap musuh Amerika dihitung sebagai negara bermusuhan."</i></p>
      <p><b>Query:</b> Buktikan bahwa <code>Criminal(West)</code> bernilai benar!</p>
    `,
    subQuestions: [
      { id: "a", pts: 5, text: "Ubah seluruh fakta dan aturan pada narasi di atas menjadi <b>Knowledge Base (KB) berbentuk Definite / Horn Clauses dalam FOL</b> (gunakan predikat <code>American, Weapon, Sells, Hostile, Criminal, Missile, Owns, Enemy</code>) serta jelaskan syarat suatu klausa disebut <b>Horn Clause</b>!" },
      { id: "b", pts: 5, text: "Jelaskan perbedaan <b>Universal Instantiation (UI)</b> dan <b>Existential Instantiation (EI)</b>, lalu terapkan EI untuk menghilangkan kuantor eksistensial pada fakta 'Nono memiliki beberapa misil' (mis. dengan konstanta <code>M1</code>)!" },
      { id: "c", pts: 6, text: "Lakukan inferensi <b>Forward Chaining (FC)</b> langkah demi langkah dari fakta awal hingga <code>Criminal(West)</code> terbukti (tunjukkan setiap substitusi/unifikasi dan aturan yang di-<i>fire</i>)!" },
      { id: "d", pts: 4, text: "Gambarkan alur <b>Backward Chaining (BC)</b> mulai dari goal <code>Criminal(West)</code> dan jelaskan perbedaan utama kompleksitas serta skenario penggunaan FC vs BC!" }
    ],
    solutions: [
      {
        id: "a",
        title: "(a) Representasi FOL (Horn Clauses)",
        html: `<p><b>Syarat Horn Clause:</b> Klausa disjungsi literal yang memiliki <b>paling banyak satu literal positif</b> (berupa fakta atomik atau implikasi <code>P₁ ∧ ... ∧ Pₙ ⇒ Q</code>).</p>
        <div class="formula">R1: American(x) ∧ Weapon(y) ∧ Sells(x,y,z) ∧ Hostile(z) ⇒ Criminal(x)
R2: Missile(x) ⇒ Weapon(x)
R3: Missile(x) ∧ Owns(Nono,x) ⇒ Sells(West,x,Nono)
R4: Enemy(x,America) ⇒ Hostile(x)
F1: American(West)
F2: Enemy(Nono,America)
F3: ∃x (Owns(Nono,x) ∧ Missile(x))</div>`
      },
      {
        id: "b",
        title: "(b) Universal Instantiation (UI) vs Existential Instantiation (EI)",
        html: `<ul>
          <li><b>UI (∀):</b> Mengganti variabel berkuantor ∀ dengan <i>sembarang</i> konstanta/ground term yang sudah ada di domain.</li>
          <li><b>EI (∃):</b> Mengganti variabel berkuantor ∃ dengan <b>satu konstanta baru (Skolem constant)</b> yang belum pernah dipakai sebelumnya, lalu buang kalimat berkuantor ∃ tersebut.</li>
          <li><b>Penerapan EI pada F3</b> (pakai konstanta baru <code>M1</code>):<br>
          <code>F3a: Owns(Nono, M1)</code> dan <code>F3b: Missile(M1)</code>.</li>
        </ul>`
      },
      {
        id: "c",
        title: "(c) Langkah Forward Chaining (Data-Driven)",
        html: `<div class="formula">Fakta Awal: { American(West), Enemy(Nono,America), Owns(Nono,M1), Missile(M1) }
Iterasi 1:
  • Fire R2 dengan {x/M1}: Missile(M1) ⇒ Weapon(M1)                 [Fakta baru!]
  • Fire R3 dengan {x/M1}: Missile(M1) ∧ Owns(Nono,M1) ⇒ Sells(West,M1,Nono) [Fakta baru!]
  • Fire R4 dengan {x/Nono}: Enemy(Nono,America) ⇒ Hostile(Nono)    [Fakta baru!]
Iterasi 2:
  • Fire R1 dengan {x/West, y/M1, z/Nono}:
    American(West) ∧ Weapon(M1) ∧ Sells(West,M1,Nono) ∧ Hostile(Nono)
    ⇒ Criminal(West)   [QUERY TERBUKTI!]</div>`
      },
      {
        id: "d",
        title: "(d) Backward Chaining & Perbandingan FC vs BC",
        html: `<div class="formula">Goal: Criminal(West)  [cocok head R1 dengan {x/West}]
 ├── Subgoal 1: American(West)            → Cocok F1 ✓
 ├── Subgoal 2: Weapon(y)                 → via R2: Missile(y) → Cocok F3b {y/M1} ✓
 ├── Subgoal 3: Sells(West, M1, z)        → via R3 {z/Nono}: Missile(M1) ✓ ∧ Owns(Nono,M1) ✓
 └── Subgoal 4: Hostile(Nono)             → via R4: Enemy(Nono,America) → Cocok F2 ✓
Semua subgoal terpenuhi ⇒ Criminal(West) TERBUKTI!</div>
        <p><b>FC vs BC:</b> FC bersifat <i>data-driven</i> (berangkat dari fakta; bisa menurunkan banyak fakta tak relevan ke goal), cocok untuk pemrosesan rutin/otomatis. BC bersifat <i>goal-driven</i> (fokus pada subgoal query sehingga kompleksitasnya sering jauh lebih kecil dari ukuran KB), sangat cocok untuk <i>problem solving</i> & diagnosis.</p>`
      }
    ],
    tutorial: {
      diagram: "chaining",
      steps: [
        { title: "1. Terjemahkan Cerita ke Horn Clauses (FOL)", narration: "Pertama, kita ubah tiap kalimat menjadi aturan Horn Clause dalam First-Order Logic. Ingat, Horn Clause punya paling banyak satu literal positif di sisi kanan panah. Kita dapat 4 aturan R1 sampai R4 dan fakta awal tentang West, Nono, dan misil.", drawState: 0 },
        { title: "2. Hilangkan Kuantor Eksistensial (EI) dengan M1", narration: "Fakta Nono memiliki beberapa misil memakai kuantor eksistensial. Kita terapkan Existential Instantiation dengan menciptakan satu konstanta baru M1, sehingga menjadi dua fakta dasar: Owns Nono M1 dan Missile M1.", drawState: 1 },
        { title: "3. Forward Chaining — Iterasi 1 (Data-Driven)", narration: "Pada Forward Chaining, kita bergerak maju dari fakta yang ada. Pada iterasi pertama, tiga aturan langsung menyala: R2 menghasilkan Weapon M1, R3 menghasilkan Sells West M1 Nono, dan R4 menghasilkan Hostile Nono.", drawState: 2 },
        { title: "4. Forward Chaining — Iterasi 2 → Terbukti!", narration: "Di iterasi kedua, seluruh empat premis aturan R1 sekarang sudah lengkap di Knowledge Base dengan substitusi x sama dengan West, y sama dengan M1, dan z sama dengan Nono. Maka R1 menyala dan menghasilkan Criminal West. Terbukti!", drawState: 3 },
        { title: "5. Backward Chaining (Goal-Driven) & Perbandingan", narration: "Sebaliknya, Backward Chaining mulai mundur dari target Criminal West, memecahnya menjadi 4 subgoal hingga bertemu fakta dasar. Keunggulan Backward Chaining adalah fokus hanya pada aturan relevan sehingga kompleksitasnya bisa jauh lebih kecil daripada Forward Chaining.", drawState: 4 }
      ]
    }
  },

  // ======================== SOAL 3: BAB 9A (YHY - PERSIS BOCORAN UAS 2025!) ========================
  {
    id: 3,
    bab: "Bab 9A (Pertemuan 10)",
    dosen: "YHY",
    type: "hitungan",
    hot: true,
    title: "Statistical Inference — Naive Bayes + Laplace Smoothing α = 1 (Model Bocoran UAS 2025!)",
    totalPoints: 20,
    contextHtml: `
      <p>Suatu sistem pertanian cerdas ingin memprediksi apakah tanaman jagung akan tumbuh baik (<code>Good</code>) atau tidak baik (<code>Poor</code>) berdasarkan tiga kondisi lingkungan berikut:</p>
      <table class="q-table">
        <thead><tr><th>No</th><th>Curah Hujan</th><th>pH Tanah</th><th>Suhu</th><th>Klasifikasi</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Tinggi</td><td>Asam</td><td>Dingin</td><td><b>Poor</b></td></tr>
          <tr><td>2</td><td>Rendah</td><td>Netral</td><td>Panas</td><td><b>Good</b></td></tr>
          <tr><td>3</td><td>Sedang</td><td>Netral</td><td>Normal</td><td><b>Good</b></td></tr>
          <tr><td>4</td><td>Rendah</td><td>Asam</td><td>Normal</td><td><b>Poor</b></td></tr>
          <tr><td>5</td><td>Sedang</td><td>Netral</td><td>Panas</td><td><b>Good</b></td></tr>
          <tr><td>6</td><td>Tinggi</td><td>Asam</td><td>Normal</td><td><b>Poor</b></td></tr>
        </tbody>
      </table>
      <p>Gunakan model <b>Naive Bayes dengan Laplace Smoothing α = 1</b> untuk kondisi input baru:<br>
      <code>X = (Curah Hujan = Sedang, pH Tanah = Asam, Suhu = Normal)</code>.</p>
    `,
    subQuestions: [
      { id: "a", pts: 3, text: "Hitung probabilitas prior <code>P(Good)</code> dan <code>P(Poor)</code> serta tentukan jumlah kategori unik (<code>k</code>) pada masing-masing fitur!" },
      { id: "b", pts: 4, text: "Tunjukkan di mana munculnya <b>Zero-Frequency Problem</b> jika tidak menggunakan smoothing, dan tuliskan rumus <b>Laplace Smoothing (α = 1)</b>!" },
      { id: "c", pts: 9, text: "Hitung seluruh probabilitas likelihood ter-smooth, skor tak-ternormalisasi, dan probabilitas posterior ternormalisasi <code>P(Good | X)</code> serta <code>P(Poor | X)</code>!" },
      { id: "d", pts: 4, text: "Tentukan hasil klasifikasi akhirnya (<code>Good</code> atau <code>Poor</code>) dan jelaskan mengapa metode ini disebut <b>'Naive'</b>!" }
    ],
    solutions: [
      {
        id: "a",
        title: "(a) Probabilitas Prior & Jumlah Nilai Unik (k)",
        html: `<div class="formula">Total data N = 6  →  Good = 3 data, Poor = 3 data
P(Good) = 3/6 = 0.50   |   P(Poor) = 3/6 = 0.50

Nilai unik per fitur:
• Curah Hujan ∈ {Tinggi, Sedang, Rendah} → k₁ = 3
• pH Tanah    ∈ {Asam, Netral}           → k₂ = 2
• Suhu        ∈ {Dingin, Normal, Panas}  → k₃ = 3</div>`
      },
      {
        id: "b",
        title: "(b) Zero-Frequency Problem & Rumus Laplace Smoothing",
        html: `<p>Tanpa smoothing, muncul frekuensi nol di kedua kelas: <code>count(pH=Asam, Good) = 0</code> dan <code>count(Curah Hujan=Sedang, Poor) = 0</code>. Hal ini membuat perkalian likelihood kedua kelas menjadi <b>0</b> sehingga klasifikasi gagal dilakukan!</p>
        <div class="formula">P(Xi = v | Y = c) = ( count(Xi = v, Y = c) + α ) / ( count(Y = c) + α · k_i ),  dengan α = 1</div>`
      },
      {
        id: "c",
        title: "(c) Perhitungan Likelihood & Posterior (α = 1)",
        html: `<div class="formula">--- Kelas Good (n_Good = 3) ---
P(Hujan=Sedang | Good) = (2 + 1) / (3 + 3) = 3/6 = 0.5000
P(pH=Asam      | Good) = (0 + 1) / (3 + 2) = 1/5 = 0.2000
P(Suhu=Normal  | Good) = (1 + 1) / (3 + 3) = 2/6 = 0.3333
Skor(Good) = P(Good) × 3/6 × 1/5 × 2/6 = 0.5 × 0.5 × 0.2 × 0.3333 = 1/60 ≈ 0.01667

--- Kelas Poor (n_Poor = 3) ---
P(Hujan=Sedang | Poor) = (0 + 1) / (3 + 3) = 1/6 = 0.1667
P(pH=Asam      | Poor) = (3 + 1) / (3 + 2) = 4/5 = 0.8000
P(Suhu=Normal  | Poor) = (2 + 1) / (3 + 3) = 3/6 = 0.5000
Skor(Poor) = P(Poor) × 1/6 × 4/5 × 3/6 = 0.5 × 0.1667 × 0.8 × 0.5 = 2/60 ≈ 0.03333

--- Normalisasi Posterior ---
Total = 1/60 + 2/60 = 3/60 = 0.0500
P(Good | X) = (1/60) / (3/60) = 1/3 ≈ 0.3333 (33.33%)
P(Poor | X) = (2/60) / (3/60) = 2/3 ≈ 0.6667 (66.67%)</div>`
      },
      {
        id: "d",
        title: "(d) Keputusan Klasifikasi & Makna 'Naive'",
        html: `<p><b>Keputusan:</b> Karena <code>P(Poor | X) = 66.67% &gt; P(Good | X) = 33.33%</code>, maka tanaman jagung diklasifikasikan sebagai <b><code>Poor</code></b>.</p>
        <p><b>Mengapa disebut 'Naive'?</b> Karena model membuat asumsi naif bahwa seluruh fitur input (Curah Hujan, pH Tanah, Suhu) <b>saling bebas bersyarat (conditionally independent)</b> jika kelasnya diketahui, meskipun di dunia nyata fitur-fitur tersebut bisa saling berkorelasi.</p>`
      }
    ],
    tutorial: {
      diagram: "naivebayes",
      steps: [
        { title: "1. Hitung Prior & Jumlah Kategori Unik (k)", narration: "Soal ini persis model bocoran UAS 2025! Langkah pertama, hitung prior dari 6 baris data: ada 3 kelas Good dan 3 kelas Poor, jadi P Good dan P Poor masing-masing 3 per 6 sama dengan 0 koma 5. Lalu catat nilai k unik tiap kolom: Curah Hujan punya k sama dengan 3, pH Tanah k sama dengan 2, dan Suhu k sama dengan 3.", drawState: 0 },
        { title: "2. Identifikasi Zero-Frequency & Rumus Laplace α=1", narration: "Perhatikan kondisi input: Curah Hujan Sedang, pH Asam, Suhu Normal. Pada kelas Good, pH Asam muncul 0 kali. Pada kelas Poor, Curah Hujan Sedang muncul 0 kali. Tanpa smoothing, hasil perkalian jadi nol! Maka kita wajib pakai Laplace Smoothing alfa sama dengan 1: tambah 1 di pembilang, dan tambah k di penyebut.", drawState: 1 },
        { title: "3. Hitung Likelihood & Skor Kelas Good", narration: "Untuk kelas Good dengan jumlah data 3: peluang Hujan Sedang adalah 2 plus 1 dibagi 3 plus 3 sama dengan 3 per 6. Peluang pH Asam adalah 0 plus 1 dibagi 3 plus 2 sama dengan 1 per 5. Peluang Suhu Normal adalah 1 plus 1 dibagi 3 plus 3 sama dengan 2 per 6. Kalikan dengan prior 0 koma 5, kita dapat skor Good sama dengan 1 per 60 atau 0 koma 0167.", drawState: 2 },
        { title: "4. Hitung Likelihood & Skor Kelas Poor", narration: "Sekarang kelas Poor dengan jumlah data 3: Hujan Sedang 0 plus 1 per 6 sama dengan 1 per 6. pH Asam 3 plus 1 per 5 sama dengan 4 per 5. Suhu Normal 2 plus 1 per 6 sama dengan 3 per 6. Kalikan dengan prior 0 koma 5, skor Poor adalah 2 per 60 atau 0 koma 0333.", drawState: 3 },
        { title: "5. Normalisasi Posterior & Keputusan Akhir", narration: "Terakhir, normalisasi! Jumlahkan 1 per 60 tambah 2 per 60 sama dengan 3 per 60. Maka P Good given X sama dengan 1 per 3 atau 33 koma 33 persen, dan P Poor given X sama dengan 2 per 3 atau 66 koma 67 persen. Karena Poor lebih besar, hasil klasifikasinya adalah Poor!", drawState: 4 }
      ]
    }
  },

  // ======================== SOAL 4: BAB 9B (YHY) ========================
  {
    id: 4,
    bab: "Bab 9B (Pertemuan 10)",
    dosen: "YHY",
    type: "hitungan",
    hot: false,
    title: "Naive Bayes Zona Penangkapan Ikan, Sifat Komutatif & Evaluasi Confusion Matrix",
    totalPoints: 20,
    contextHtml: `
      <p>Sebuah sistem prediksi potensi zona penangkapan ikan (<code>Tinggi</code> / <code>Rendah</code>) dilatih menggunakan 8 data oseanografi berikut:</p>
      <table class="q-table">
        <thead><tr><th>No</th><th>Suhu Laut</th><th>Klorofil</th><th>Arus</th><th>Potensi</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Hangat</td><td>Tinggi</td><td>Tenang</td><td><b>Tinggi</b></td></tr>
          <tr><td>2</td><td>Hangat</td><td>Tinggi</td><td>Kuat</td><td><b>Tinggi</b></td></tr>
          <tr><td>3</td><td>Dingin</td><td>Tinggi</td><td>Tenang</td><td><b>Tinggi</b></td></tr>
          <tr><td>4</td><td>Hangat</td><td>Rendah</td><td>Tenang</td><td><b>Tinggi</b></td></tr>
          <tr><td>5</td><td>Dingin</td><td>Rendah</td><td>Kuat</td><td><b>Rendah</b></td></tr>
          <tr><td>6</td><td>Dingin</td><td>Rendah</td><td>Tenang</td><td><b>Rendah</b></td></tr>
          <tr><td>7</td><td>Hangat</td><td>Rendah</td><td>Kuat</td><td><b>Rendah</b></td></tr>
          <tr><td>8</td><td>Dingin</td><td>Tinggi</td><td>Kuat</td><td><b>Rendah</b></td></tr>
        </tbody>
      </table>
      <p>Selain itu, pengujian model pada 50 titik uji menghasilkan Confusion Matrix: <b>TP = 18, FP = 2, FN = 5, TN = 25</b>.</p>
    `,
    subQuestions: [
      { id: "a", pts: 8, text: "Hitung posterior ternormalisasi <code>P(Tinggi | X)</code> dan <code>P(Rendah | X)</code> menggunakan <b>Naive Bayes (Laplace α = 1)</b> untuk zona baru <code>X = (Suhu=Hangat, Klorofil=Tinggi, Arus=Kuat)</code>, lalu tentukan kelasnya!" },
      { id: "b", pts: 3, text: "Apakah <b>urutan variabel fitur</b> (misal dibalik menjadi Arus, Klorofil, Suhu) mempengaruhi hasil prediksi Naive Bayes? Jelaskan secara matematis!" },
      { id: "c", pts: 6, text: "Dari Confusion Matrix (<code>TP=18, FP=2, FN=5, TN=25</code>), hitung nilai <b>Accuracy, Precision, Recall, dan F1-Score</b>!" },
      { id: "d", pts: 3, text: "Dalam konteks deteksi wabah penyakit tanaman atau skrining medis, metrik mana yang lebih kritis antara <b>Precision</b> vs <b>Recall</b>? Jelaskan alasannya!" }
    ],
    solutions: [
      {
        id: "a",
        title: "(a) Perhitungan Naive Bayes Zona Ikan (α = 1)",
        html: `<div class="formula">Prior: P(Tinggi) = 4/8 = 0.5  |  P(Rendah) = 4/8 = 0.5  |  Semua fitur biner: k1=k2=k3=2
Penyebut setiap likelihood = 4 + 2 = 6.

Kelas Tinggi (n=4):
• P(Hangat|Tinggi) = (3+1)/6 = 4/6 = 2/3
• P(Tinggi|Tinggi) = (3+1)/6 = 4/6 = 2/3
• P(Kuat  |Tinggi) = (1+1)/6 = 2/6 = 1/3
Skor(Tinggi) = 0.5 × (2/3) × (2/3) × (1/3) = 4/54 ≈ 0.07407

Kelas Rendah (n=4):
• P(Hangat|Rendah) = (1+1)/6 = 2/6 = 1/3
• P(Tinggi|Rendah) = (1+1)/6 = 2/6 = 1/3
• P(Kuat  |Rendah) = (3+1)/6 = 4/6 = 2/3
Skor(Rendah) = 0.5 × (1/3) × (1/3) × (2/3) = 2/54 ≈ 0.03704

Normalisasi (Total = 6/54):
P(Tinggi | X) = (4/54)/(6/54) = 2/3 ≈ 0.6667 (66.67%)
P(Rendah | X) = (2/54)/(6/54) = 1/3 ≈ 0.3333 (33.33%)  →  Prediksi: TINGGI!</div>`
      },
      {
        id: "b",
        title: "(b) Pengaruh Urutan Variabel",
        html: `<p><b>Tidak berpengaruh.</b> Karena asumsi independensi bersyarat, likelihood adalah hasil perkalian skalar <code>P(x₁|Y)·P(x₂|Y)·P(x₃|Y)</code>, dan operasi perkalian bersifat <b>komutatif</b> (<code>a·b·c = c·b·a</code>).</p>`
      },
      {
        id: "c",
        title: "(c) Evaluasi Confusion Matrix",
        html: `<div class="formula">Total N = 18 + 2 + 5 + 25 = 50
• Accuracy  = (TP + TN) / N = (18 + 25) / 50 = 43/50 = 0.8600 (86.00%)
• Precision = TP / (TP + FP) = 18 / (18 + 2) = 18/20 = 0.9000 (90.00%)
• Recall    = TP / (TP + FN) = 18 / (18 + 5) = 18/23 ≈ 0.7826 (78.26%)
• F1-Score  = 2 × (0.9000 × 0.7826) / (0.9000 + 0.7826) = 1.4087 / 1.6826 ≈ 0.8372 (83.72%)</div>`
      },
      {
        id: "d",
        title: "(d) Prioritas Recall vs Precision",
        html: `<p><b>Recall lebih kritis</b> pada deteksi penyakit/wabah, karena <b>False Negative (FN)</b> — yaitu tanaman sakit/pasien positif yang lolos terdeteksi sebagai sehat — berdampak fatal (penularan luas/gagal panen), sehingga FN harus ditekan serendah mungkin.</p>`
      }
    ],
    tutorial: {
      diagram: "confusion",
      steps: [
        { title: "1. Hitung Prior & Parameter Smoothing", narration: "Pada soal zona penangkapan ikan, terdapat 8 data seimbang: 4 kelas Tinggi dan 4 kelas Rendah, jadi prior masing-masing 0 koma 5. Setiap fitur hanya punya 2 nilai unik sehingga k sama dengan 2, membuat penyebut Laplace untuk semua fitur adalah 4 tambah 2 sama dengan 6.", drawState: 0 },
        { title: "2. Hitung Skor Kelas Tinggi vs Rendah", narration: "Untuk input Hangat, Klorofil Tinggi, dan Arus Kuat: skor kelas Tinggi adalah 0 koma 5 dikali 4 per 6, dikali 4 per 6, dikali 2 per 6, hasilnya 4 per 54. Sedangkan skor kelas Rendah adalah 0 koma 5 dikali 2 per 6, dikali 2 per 6, dikali 4 per 6, hasilnya 2 per 54.", drawState: 1 },
        { title: "3. Normalisasi & Sifat Komutatif", narration: "Setelah dinormalisasi, P Tinggi given X tepat 2 per 3 atau 66 koma 67 persen, dan P Rendah given X 33 koma 33 persen. Jadi prediksi adalah Tinggi. Ingat juga, urutan fitur tidak mempengaruhi hasil karena perkalian bersifat komutatif!", drawState: 2 },
        { title: "4. Hitung Accuracy, Precision, Recall & F1-Score", narration: "Masuk ke Confusion Matrix dengan TP 18, FP 2, FN 5, TN 25, total 50 data. Accuracy sama dengan 43 per 50 yaitu 86 persen. Precision adalah 18 per 20 yaitu 90 persen. Recall adalah 18 per 23 yaitu 78 koma 26 persen. Dan F1-Score adalah rata-rata harmoniknya, yaitu 83 koma 72 persen.", drawState: 3 },
        { title: "5. Kapan Recall Lebih Penting dari Precision?", narration: "Pada deteksi wabah penyakit, Recall jauh lebih kritis daripada Precision. Mengapa? Karena False Negative berarti kasus sakit lolos terdeteksi sehat, yang bisa memicu penyebaran wabah lebih luas.", drawState: 4 }
      ]
    }
  },

  // ======================== SOAL 5: BAB 10A (YHY - BAYESIAN NETWORK) ========================
  {
    id: 5,
    bab: "Bab 10A (Pertemuan 11)",
    dosen: "YHY",
    type: "hitungan",
    hot: true,
    title: "Bayesian Network: Causal, Diagnostic & Intercausal Inference (Explaining Away)",
    totalPoints: 20,
    contextHtml: `
      <p>Perhatikan <b>Bayesian Network</b> klasik untuk kejadian <b>Hujan (R)</b> dan <b>Sprinkler (S)</b> yang keduanya dapat menyebabkan <b>Rumput Basah (W)</b> (struktur <i>converging</i>: <code>R → W ← S</code>, di mana <code>R</code> dan <code>S</code> independen secara marjinal).</p>
      <div class="formula">Prior:  P(R = true) = 0.20   |   P(S = true) = 0.40</div>
      <table class="q-table">
        <thead><tr><th>R (Rain)</th><th>S (Sprinkler)</th><th>P(W = true | R, S)</th><th>P(W = false | R, S)</th></tr></thead>
        <tbody>
          <tr><td>true</td><td>true</td><td>0.99</td><td>0.01</td></tr>
          <tr><td>true</td><td>false</td><td>0.90</td><td>0.10</td></tr>
          <tr><td>false</td><td>true</td><td>0.80</td><td>0.20</td></tr>
          <tr><td>false</td><td>false</td><td>0.00</td><td>1.00</td></tr>
        </tbody>
      </table>
    `,
    subQuestions: [
      { id: "a", pts: 3, text: "Tuliskan persamaan faktorisasi <i>Joint Probability Distribution</i> <code>P(R, S, W)</code> dan hitung probabilitas marginal <code>P(W = true)</code>!" },
      { id: "b", pts: 5, text: "<b>[Causal Inference]</b> Hitung peluang rumput basah jika diketahui Sprinkler menyala (tanpa mengetahui status hujan), yaitu <code>P(W = true | S = true)</code>!" },
      { id: "c", pts: 6, text: "<b>[Diagnostic Inference]</b> Jika kita melihat rumput basah, hitung peluang bahwa telah turun hujan, yaitu <code>P(R = true | W = true)</code>!" },
      { id: "d", pts: 6, text: "<b>[Intercausal Inference / Explaining Away]</b> Jika ternyata kita juga melihat Sprinkler menyala, hitung <code>P(R = true | W = true, S = true)</code>! Bandingkan dengan hasil (c) dan jelaskan fenomena <b>Explaining Away</b>!" }
    ],
    solutions: [
      {
        id: "a",
        title: "(a) Joint Distribution & Marginal P(W = true)",
        html: `<div class="formula">Faktorisasi DAG: P(R, S, W) = P(R) · P(S) · P(W | R, S)

P(W=T) = Σ_{r,s} P(W=T | r, s)·P(r)·P(s)
       = (0.99)(0.20)(0.40) + (0.90)(0.20)(0.60) + (0.80)(0.80)(0.40) + (0.00)(0.80)(0.60)
       = 0.0792 + 0.1080 + 0.2560 + 0.0000
       = 0.4432  (44.32%)</div>`
      },
      {
        id: "b",
        title: "(b) Causal Inference: P(W = true | S = true)",
        html: `<p>Query = <code>W</code>, Evidence = <code>S=true</code>, Hidden Variable = <code>R</code> (dimarginalisasi):</p>
        <div class="formula">P(W=T | S=T) = P(W=T | R=T, S=T)·P(R=T) + P(W=T | R=F, S=T)·P(R=F)
             = (0.99)(0.20) + (0.80)(0.80)
             = 0.1980 + 0.6400
             = 0.8380  (83.80%)</div>`
      },
      {
        id: "c",
        title: "(c) Diagnostic Inference: P(R = true | W = true)",
        html: `<div class="formula">Langkah 1: Hitung P(W=T | R=T) dengan marginalisasi S:
  P(W=T | R=T) = P(W=T | R=T, S=T)·P(S=T) + P(W=T | R=T, S=F)·P(S=F)
               = (0.99)(0.40) + (0.90)(0.60) = 0.3960 + 0.5400 = 0.9360

Langkah 2: Terapkan Bayes Rule:
  P(R=T | W=T) = [ P(W=T | R=T) · P(R=T) ] / P(W=T)
               = (0.9360 × 0.20) / 0.4432
               = 0.1872 / 0.4432 ≈ 0.4224  (42.24%)</div>`
      },
      {
        id: "d",
        title: "(d) Intercausal Inference & Fenomena Explaining Away",
        html: `<div class="formula">P(R=T | W=T, S=T) = [ P(W=T | R=T, S=T) · P(R=T) ] / P(W=T | S=T)
                  = (0.99 × 0.20) / 0.8380
                  = 0.1980 / 0.8380 ≈ 0.2363  (23.63%)</div>
        <p><b>Analisis Explaining Away:</b> Peluang hujan turun drastis dari <b>42.24% → 23.63%</b> begitu kita mengetahui Sprinkler menyala! Karena <code>R → W ← S</code> adalah koneksi <i>converging</i> (V-structure), kedua penyebab yang awalnya independen menjadi <b>saling bergantung (bersaing)</b> saat efek bersama <code>W</code> diamati; keberadaan Sprinkler sudah cukup "menjelaskan" mengapa rumput basah, sehingga menurunkan keyakinan akan penyebab Hujan.</p>`
      }
    ],
    tutorial: {
      diagram: "bn_rain",
      steps: [
        { title: "1. Struktur DAG & Peluang Marginal P(W=true)", narration: "Kita punya graf Bayesian Network converging: Rain dan Sprinkler keduanya menunjuk ke Wet Grass. Joint distribution-nya adalah P R kali P S kali P W given R koma S. Untuk mendapat P W true, jumlahkan keempat kombinasi R dan S dari tabel CPT: 0 koma 0792 tambah 0 koma 1080 tambah 0 koma 2560 tambah 0, hasilnya 0 koma 4432.", drawState: 0 },
        { title: "2. Causal Inference: P(W=T | S=T)", narration: "Inferensi Kausal bergerak dari sebab ke akibat. Kita tahu Sprinkler menyala, tapi Rain adalah variabel tersembunyi. Marginalisasikan atas Rain: 0 koma 99 kali 0 koma 20 tambah 0 koma 80 kali 0 koma 80, hasilnya 0 koma 8380 atau 83 koma 8 persen.", drawState: 1 },
        { title: "3. Diagnostic Inference: P(R=T | W=T)", narration: "Inferensi Diagnostik bergerak mundur dari akibat ke sebab memakai aturan Bayes. Pertama hitung P W given R sama dengan 0 koma 99 kali 0 koma 40 tambah 0 koma 90 kali 0 koma 60 sama dengan 0 koma 9360. Lalu kalikan dengan P R 0 koma 20 dan bagi dengan P W 0 koma 4432. Hasilnya 42 koma 24 persen!", drawState: 2 },
        { title: "4. Intercausal Inference: P(R=T | W=T, S=T)", narration: "Sekarang bukti baru masuk: selain rumput basah, ternyata Sprinkler juga menyala! Hitung P R given W dan S yaitu 0 koma 99 kali 0 koma 20 dibagi P W given S yaitu 0 koma 8380. Hasilnya turun menjadi 23 koma 63 persen!", drawState: 3 },
        { title: "5. Makna Fenomena Explaining Away", narration: "Lihat penurunannya: dari 42 koma 24 persen anjlok ke 23 koma 63 persen! Inilah fenomena Explaining Away pada struktur converging V-structure. Saat efek rumput basah diketahui, dua penyebab yang tadinya bebas menjadi saling bersaing. Bukti Sprinkler sudah menjelaskan rumput basah, sehingga peluang Hujan menurun.", drawState: 4 }
      ]
    }
  },

  // ======================== SOAL 6: BAB 10B (YHY - BAYESIAN NETWORK LANJUT) ========================
  {
    id: 6,
    bab: "Bab 10B (Pertemuan 11)",
    dosen: "YHY",
    type: "hitungan",
    hot: true,
    title: "Bayesian Network: 3 Tipe Koneksi, Diagnostic & Mixed Inference (Penyakit Tanaman)",
    totalPoints: 20,
    contextHtml: `
      <p>Model diagnosis penyakit jamur tanaman (<code>D</code>) dipengaruhi oleh <b>Kelembaban Tinggi (H)</b> dan <b>Suhu Ekstrem (T)</b>, lalu menimbulkan dua gejala: <b>Daun Menguning (Y)</b> dan <b>Bercak Daun (B)</b> (graf: <code>H → D ← T</code> dan <code>Y ← D → B</code>).</p>
      <div class="formula">Prior: P(H=T) = 0.35  |  P(T=T) = 0.30
Gejala: P(Y=T | D=T) = 0.85,  P(Y=T | D=F) = 0.20  |  P(B=T | D=T) = 0.80,  P(B=T | D=F) = 0.15</div>
      <table class="q-table">
        <thead><tr><th>H</th><th>T</th><th>P(D = true | H, T)</th></tr></thead>
        <tbody>
          <tr><td>true</td><td>true</td><td>0.90</td></tr>
          <tr><td>true</td><td>false</td><td>0.65</td></tr>
          <tr><td>false</td><td>true</td><td>0.55</td></tr>
          <tr><td>false</td><td>false</td><td>0.10</td></tr>
        </tbody>
      </table>
    `,
    subQuestions: [
      { id: "a", pts: 4, text: "Sebutkan dan jelaskan aturan <i>Conditional Independence</i> pada <b>3 tipe koneksi</b> dalam Bayesian Network (Linear/Chain, Diverging, Converging), serta tunjukkan contohnya pada graf <code>H, T, D, Y, B</code> di atas!" },
      { id: "b", pts: 4, text: "Hitung probabilitas prior penyakit <code>P(D = true)</code> dengan memarginalisasi <code>H</code> dan <code>T</code>!" },
      { id: "c", pts: 6, text: "<b>[Diagnostic Inference]</b> Jika daun menguning (<code>Y=T</code>) dan muncul bercak daun (<code>B=T</code>), hitung <code>P(D = true | Y = true, B = true)</code>!" },
      { id: "d", pts: 6, text: "<b>[Mixed Inference]</b> Jika diketahui pula kelembaban tinggi (<code>H=T</code>) bersama kedua gejala (<code>Y=T, B=T</code>), hitung <code>P(D = true | H = true, Y = true, B = true)</code> dan jelaskan keunggulan BN dibanding Naive Bayes!" }
    ],
    solutions: [
      {
        id: "a",
        title: "(a) 3 Tipe Koneksi & Conditional Independence",
        html: `<ul>
          <li><b>Linear/Chain (<code>H → D → Y</code>):</b> H dan Y dependen, namun <b>independen bersyarat jika D diketahui</b>.</li>
          <li><b>Diverging / Common Cause (<code>Y ← D → B</code>):</b> Y dan B dependen, namun <b>independen bersyarat jika D diketahui</b> (sehingga <code>P(Y,B|D) = P(Y|D)·P(B|D)</code>!).</li>
          <li><b>Converging / V-Structure (<code>H → D ← T</code>):</b> H dan T <b>independen secara marjinal</b>, tetapi menjadi <b>dependen jika D (atau turunannya Y/B) diketahui</b>.</li>
        </ul>`
      },
      {
        id: "b",
        title: "(b) Prior P(D = true)",
        html: `<div class="formula">P(D=T) = (0.90)(0.35)(0.30) + (0.65)(0.35)(0.70) + (0.55)(0.65)(0.30) + (0.10)(0.65)(0.70)
       = 0.09450 + 0.15925 + 0.10725 + 0.04550
       = 0.4065  (40.65%)   |   P(D=F) = 1 - 0.4065 = 0.5935</div>`
      },
      {
        id: "c",
        title: "(c) Diagnostic Inference: P(D=T | Y=T, B=T)",
        html: `<p>Karena <code>Y ⊥ B | D</code> (koneksi diverging), maka:</p>
        <div class="formula">Pembilang (D=T): P(Y=T|D=T)·P(B=T|D=T)·P(D=T) = 0.85 × 0.80 × 0.4065 = 0.27642
Suku (D=F)     : P(Y=T|D=F)·P(B=T|D=F)·P(D=F) = 0.20 × 0.15 × 0.5935 = 0.017805
Total P(Y=T, B=T) = 0.27642 + 0.017805 = 0.294225

P(D=T | Y=T, B=T) = 0.27642 / 0.294225 ≈ 0.9395  (93.95%)</div>`
      },
      {
        id: "d",
        title: "(d) Mixed Inference: P(D=T | H=T, Y=T, B=T)",
        html: `<div class="formula">Langkah 1: Hitung P(D=T | H=T) dengan marginalisasi T:
  P(D=T | H=T) = (0.90)(0.30) + (0.65)(0.70) = 0.270 + 0.455 = 0.7250
  P(D=F | H=T) = 1 - 0.7250 = 0.2750

Langkah 2: Gabungkan dengan bukti gejala (Y, B independen dari H jika D diketahui):
  Pembilang (D=T) = 0.85 × 0.80 × 0.7250 = 0.49300
  Suku (D=F)      = 0.20 × 0.15 × 0.2750 = 0.00825
  P(D=T | H=T, Y=T, B=T) = 0.49300 / (0.49300 + 0.00825) = 0.49300 / 0.50125 ≈ 0.9835 (98.35%)</div>
        <p><b>Keunggulan BN vs Naive Bayes:</b> BN tidak memaksa seluruh fitur saling bebas, mampu memodelkan hubungan kausal multi-level secara eksplisit, dan mendukung 4 arah inferensi (causal, diagnostic, intercausal, mixed).</p>`
      }
    ],
    tutorial: {
      diagram: "bn_plant",
      steps: [
        { title: "1. Pahami 3 Tipe Koneksi pada Graf Penyakit Tanaman", narration: "Graf 5 simpul ini punya ketiganya sekaligus! H ke D ke Y adalah koneksi Linear. Y dan B dari D adalah koneksi Diverging, sehingga Y dan B saling bebas jika D diketahui. Sedangkan H dan T menuju D adalah koneksi Converging.", drawState: 0 },
        { title: "2. Hitung Prior P(D = true)", narration: "Hitung peluang dasar penyakit D dengan menjumlahkan keempat kombinasi H dan T: 0 koma 0945 tambah 0 koma 15925 tambah 0 koma 10725 tambah 0 koma 0455, hasilnya tepat 0 koma 4065 atau 40 koma 65 persen.", drawState: 1 },
        { title: "3. Diagnostic Inference: P(D=T | Y=T, B=T)", narration: "Karena Y dan B independen bersyarat pada D, kita kalikan langsung peluang gejala: untuk D true yaitu 0 koma 85 kali 0 koma 80 kali 0 koma 4065 sama dengan 0 koma 27642. Untuk D false yaitu 0 koma 20 kali 0 koma 15 kali 0 koma 5935 sama dengan 0 koma 0178. Normalisasi memberi hasil 93 koma 95 persen!", drawState: 2 },
        { title: "4. Mixed Inference: Tambah Bukti Sebab H=true", narration: "Pada Mixed Inference, kita punya bukti dari atas yaitu H true sekaligus bukti gejala dari bawah Y dan B! Pertama cari P D given H sama dengan 0 koma 90 kali 0 koma 30 tambah 0 koma 65 kali 0 koma 70 sama dengan 0 koma 725.", drawState: 3 },
        { title: "5. Gabungkan & Bandingkan dengan Naive Bayes", narration: "Kalikan P D given H 0 koma 725 dengan peluang gejala 0 koma 85 kali 0 koma 80, lalu normalisasi dengan kasus D false. Peluang penyakit naik menjadi 98 koma 35 persen! Inilah kekuatan Bayesian Network dibanding Naive Bayes: mampu memodelkan rantai sebab-akibat bertingkat.", drawState: 4 }
      ]
    }
  },

  // ======================== SOAL 7: BAB 11 (YHY - DECISION TREE ID3) ========================
  {
    id: 7,
    bab: "Bab 11 (Pertemuan 12)",
    dosen: "YHY",
    type: "hitungan",
    hot: true,
    title: "Learning from Observation — Decision Tree (ID3: Entropy, Information Gain & Rules)",
    totalPoints: 20,
    contextHtml: `
      <p>Seorang petani ingin membangun pohon keputusan menggunakan algoritma <b>ID3</b> untuk menentukan apakah lahan layak dipanen hari ini (<code>Panen: Ya / Tidak</code>) berdasarkan 8 data observasi berikut:</p>
      <table class="q-table">
        <thead><tr><th>No</th><th>Cuaca</th><th>Kelembaban</th><th>Angin</th><th>Panen</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Cerah</td><td>Tinggi</td><td>Lemah</td><td><b>Tidak</b></td></tr>
          <tr><td>2</td><td>Cerah</td><td>Tinggi</td><td>Kuat</td><td><b>Tidak</b></td></tr>
          <tr><td>3</td><td>Cerah</td><td>Normal</td><td>Lemah</td><td><b>Ya</b></td></tr>
          <tr><td>4</td><td>Mendung</td><td>Tinggi</td><td>Lemah</td><td><b>Ya</b></td></tr>
          <tr><td>5</td><td>Mendung</td><td>Normal</td><td>Kuat</td><td><b>Ya</b></td></tr>
          <tr><td>6</td><td>Hujan</td><td>Normal</td><td>Lemah</td><td><b>Ya</b></td></tr>
          <tr><td>7</td><td>Hujan</td><td>Normal</td><td>Kuat</td><td><b>Tidak</b></td></tr>
          <tr><td>8</td><td>Hujan</td><td>Tinggi</td><td>Lemah</td><td><b>Ya</b></td></tr>
        </tbody>
      </table>
    `,
    subQuestions: [
      { id: "a", pts: 3, text: "Sebutkan <b>4 komponen arsitektur Learning Agent</b> dan jelaskan perbedaan <b>Supervised, Unsupervised, dan Reinforcement Learning</b>!" },
      { id: "b", pts: 4, text: "Hitung <b>Entropy Awal <code>H(S)</code></b> dari keseluruhan dataset (8 data) secara lengkap!" },
      { id: "c", pts: 7, text: "Hitung <b>Information Gain (IG)</b> untuk ketiga atribut (<code>Cuaca</code>, <code>Kelembaban</code>, dan <code>Angin</code>), lalu tentukan atribut mana yang menjadi <b>Root Node</b>!" },
      { id: "d", pts: 6, text: "Lanjutkan pemecahan cabang yang belum murni hingga seluruh daun memiliki <code>Entropy = 0</code>, gambarkan pohon keputusan akhirnya, dan konversikan seluruh lintasan menjadi <b>IF–THEN Rules</b>!" }
    ],
    solutions: [
      {
        id: "a",
        title: "(a) Learning Agent & 3 Jenis Learning",
        html: `<ul>
          <li><b>4 Komponen Learning Agent:</b> <i>Performance Element</i> (memilih aksi), <i>Critic</i> (evaluasi umpan balik), <i>Learning Element</i> (memperbaiki pengetahuan), <i>Problem Generator</i> (eksplorasi pengalaman baru).</li>
          <li><b>Supervised:</b> belajar pemetaan input→output dari data berlabel; <b>Unsupervised:</b> mencari pola/klaster tanpa label; <b>Reinforcement:</b> belajar aksi optimal dari <i>reward/punishment</i> lingkungan.</li>
        </ul>`
      },
      {
        id: "b",
        title: "(b) Entropy Awal H(S)",
        html: `<div class="formula">Distribusi kelas: Ya = 5/8,  Tidak = 3/8
H(S) = -(5/8)·log2(5/8) - (3/8)·log2(3/8)
     = -(0.625)(-0.6781) - (0.375)(-1.4150)
     = 0.4238 + 0.5306 = 0.9544 bits</div>`
      },
      {
        id: "c",
        title: "(c) Information Gain & Pemilihan Root Node",
        html: `<div class="formula">1. Atribut CUACA:
   • Cerah   (3: 1 Ya, 2 Tidak) → H = -(1/3)log2(1/3) - (2/3)log2(2/3) = 0.9183
   • Mendung (2: 2 Ya, 0 Tidak) → H = 0.0000 (MURNI!)
   • Hujan   (3: 2 Ya, 1 Tidak) → H = 0.9183
   Remainder(Cuaca) = (3/8)(0.9183) + (2/8)(0) + (3/8)(0.9183) = 0.6887
   IG(S, Cuaca) = 0.9544 - 0.6887 = 0.2657  ← TERTINGGI!

2. Atribut KELEMBABAN:
   • Normal (4: 3 Ya, 1 Tidak) → H = 0.8113
   • Tinggi (4: 2 Ya, 2 Tidak) → H = 1.0000
   IG(S, Kelembaban) = 0.9544 - [(4/8)(0.8113) + (4/8)(1.0000)] = 0.9544 - 0.9056 = 0.0488

3. Atribut ANGIN:
   • Kuat  (3: 1 Ya, 2 Tidak) → H = 0.9183
   • Lemah (5: 4 Ya, 1 Tidak) → H = 0.7219
   IG(S, Angin) = 0.9544 - [(3/8)(0.9183) + (5/8)(0.7219)] = 0.9544 - 0.7956 = 0.1589

⇒ ROOT NODE = CUACA (IG tertinggi = 0.2657)!</div>`
      },
      {
        id: "d",
        title: "(d) Pemecahan Cabang, Pohon Akhir & IF–THEN Rules",
        html: `<div class="formula">• Cabang Cuaca = Mendung → MURNI (Ya) ✓
• Cabang Cuaca = Cerah (data 1,2,3; H=0.9183):
  - Split Kelembaban: Tinggi(2 Tidak, H=0), Normal(1 Ya, H=0) → IG = 0.9183 (MURNI!)
  - Split Angin: IG = 0.2516 → Pilih KELEMBABAN!
• Cabang Cuaca = Hujan (data 6,7,8; H=0.9183):
  - Split Angin: Lemah(2 Ya, H=0), Kuat(1 Tidak, H=0) → IG = 0.9183 (MURNI!)
  - Split Kelembaban: IG = 0.2516 → Pilih ANGIN!

IF–THEN Rules (5 Aturan):
R1: IF (Cuaca = Mendung) THEN Panen = Ya
R2: IF (Cuaca = Cerah) AND (Kelembaban = Tinggi) THEN Panen = Tidak
R3: IF (Cuaca = Cerah) AND (Kelembaban = Normal) THEN Panen = Ya
R4: IF (Cuaca = Hujan) AND (Angin = Lemah) THEN Panen = Ya
R5: IF (Cuaca = Hujan) AND (Angin = Kuat) THEN Panen = Tidak</div>`
      }
    ],
    tutorial: {
      diagram: "id3",
      steps: [
        { title: "1. Hitung Entropy Awal H(S)", narration: "Kita mulai algoritma ID3 dengan menghitung Entropy awal H S dari 8 data pertanian. Ada 5 kelas Ya dan 3 kelas Tidak. Gunakan rumus minus p log basis 2 p: minus 5 per 8 log 2 dari 5 per 8 dikurangi 3 per 8 log 2 dari 3 per 8, hasilnya 0 koma 9544 bit.", drawState: 0 },
        { title: "2. Hitung Information Gain Ketiga Atribut", narration: "Hitung Information Gain untuk setiap atribut. Cuaca menghasilkan IG 0 koma 2657 karena cabang Mendung langsung murni dengan entropy nol! Kelembaban hanya 0 koma 0488, dan Angin 0 koma 1589. Karena IG Cuaca paling besar, Cuaca terpilih sebagai Root Node!", drawState: 1 },
        { title: "3. Pecah Cabang Cuaca = Cerah", narration: "Cabang Mendung sudah menjadi daun Ya. Sekarang lihat cabang Cerah berisi 3 data dengan entropy 0 koma 9183. Jika kita pecah memakai Kelembaban, Tinggi seluruhnya Tidak dan Normal seluruhnya Ya, sehingga IG maksimal 0 koma 9183 dan langsung murni!", drawState: 2 },
        { title: "4. Pecah Cabang Cuaca = Hujan", narration: "Berikutnya cabang Hujan berisi 3 data. Jika dipecah memakai Angin, Lemah semuanya Ya dan Kuat semuanya Tidak! IG maksimal 0 koma 9183 dan langsung menjadi daun murni dengan entropy nol.", drawState: 3 },
        { title: "5. Pohon Lengkap & Konversi ke 5 IF–THEN Rules", narration: "Seluruh daun pohon keputusan kini murni. Langkah terakhir, ubah setiap jalur dari root sampai daun menjadi 5 aturan IF THEN yang rapi. Perhatikan bahwa pohon ini konsisten 100 persen dengan semua data latih!", drawState: 4 }
      ]
    }
  },

  // ======================== SOAL 8: BAB 12A (YHY - NN FORWARD PROP) ========================
  {
    id: 8,
    bab: "Bab 12A (Pertemuan 13)",
    dosen: "YHY",
    type: "hitungan",
    hot: true,
    title: "Neural Network: Fungsi Aktivasi, Forward Propagation (MLP 2–2–1) & MSE Loss",
    totalPoints: 20,
    contextHtml: `
      <p>Sebuah <b>Multilayer Perceptron (MLP)</b> berarsitektur <code>2–2–1</code> (2 input, 2 hidden neuron <code>h₁, h₂</code>, 1 output neuron <code>o</code>) menggunakan fungsi aktivasi <b>Sigmoid</b> di hidden layer dan output layer.</p>
      <div class="formula">Input  : x1 = 2.0,  x2 = 1.0     |   Target sebenarnya: t = 0.90
Hidden : w1,1 = 0.5,  w2,1 = -0.4,  bh1 = 0.2   (menuju h1)
         w1,2 = -0.3, w2,2 = 0.8,   bh2 = -0.1  (menuju h2)
Output : wh1,o = 1.2, wh2,o = -0.8, bo  = 0.3   (menuju output o)</div>
    `,
    subQuestions: [
      { id: "a", pts: 4, text: "Mengapa <b>fungsi aktivasi non-linear</b> wajib ada pada Neural Network? Bandingkan rumus dan rentang nilai output dari <b>Sigmoid, Tanh, dan ReLU</b>!" },
      { id: "b", pts: 6, text: "Hitung nilai input bersih <code>z<sub>h1</sub>, z<sub>h2</sub></code> dan aktivasi <code>a<sub>h1</sub> = σ(z<sub>h1</sub>), a<sub>h2</sub> = σ(z<sub>h2</sub>)</code> pada <b>Hidden Layer</b> (bulatkan 4 angka di belakang koma)!" },
      { id: "c", pts: 6, text: "Hitung nilai <code>z<sub>out</sub></code> dan prediksi akhir <code>y = σ(z<sub>out</sub>)</code> pada <b>Output Layer</b>!" },
      { id: "d", pts: 4, text: "Hitung nilai kesalahan (<b>Loss MSE</b>) menggunakan rumus <code>L = ½ (y - t)²</code> terhadap target <code>t = 0.90</code>!" }
    ],
    solutions: [
      {
        id: "a",
        title: "(a) Peran Fungsi Aktivasi & Perbandingan Sigmoid, Tanh, ReLU",
        html: `<p>Tanpa fungsi aktivasi non-linear, tumpukan layer linear hanya ekuivalen dengan <b>satu fungsi linear</b> sehingga tidak mampu mempelajari pola kompleks/non-linear (seperti XOR).</p>
        <ul>
          <li><b>Sigmoid:</b> <code>σ(z) = 1 / (1 + e⁻ᶻ)</code>, rentang <code>(0, 1)</code> — cocok untuk probabilitas biner.</li>
          <li><b>Tanh:</b> <code>(eᶻ - e⁻ᶻ)/(eᶻ + e⁻ᶻ)</code>, rentang <code>(-1, 1)</code> — simetris nol (zero-centered).</li>
          <li><b>ReLU:</b> <code>max(0, z)</code>, rentang <code>[0, ∞)</code> — komputasi cepat & mengurangi <i>vanishing gradient</i>.</li>
        </ul>`
      },
      {
        id: "b",
        title: "(b) Forward Pass Hidden Layer",
        html: `<div class="formula">Neuron h1:
  zh1 = w1,1·x1 + w2,1·x2 + bh1 = (0.5)(2.0) + (-0.4)(1.0) + 0.2 = 1.0 - 0.4 + 0.2 = 0.8000
  ah1 = σ(0.8) = 1 / (1 + e^-0.8) = 1 / (1 + 0.4493) ≈ 0.6900

Neuron h2:
  zh2 = w1,2·x1 + w2,2·x2 + bh2 = (-0.3)(2.0) + (0.8)(1.0) + (-0.1) = -0.6 + 0.8 - 0.1 = 0.1000
  ah2 = σ(0.1) = 1 / (1 + e^-0.1) = 1 / (1 + 0.9048) ≈ 0.5250</div>`
      },
      {
        id: "c",
        title: "(c) Forward Pass Output Layer",
        html: `<div class="formula">zout = wh1,o·ah1 + wh2,o·ah2 + bo
     = (1.2)(0.6900) + (-0.8)(0.5250) + 0.3
     = 0.8280 - 0.4200 + 0.3000 = 0.7080

y = σ(0.7080) = 1 / (1 + e^-0.7080) = 1 / (1 + 0.4926) ≈ 0.6700</div>`
      },
      {
        id: "d",
        title: "(d) Perhitungan Loss MSE",
        html: `<div class="formula">L = 1/2 · (y - t)^2
  = 0.5 × (0.6700 - 0.9000)^2
  = 0.5 × (-0.2300)^2
  = 0.5 × 0.0529 = 0.02645 (≈ 0.0265)</div>`
      }
    ],
    tutorial: {
      diagram: "nn_forward",
      steps: [
        { title: "1. Pahami Arsitektur 2–2–1 & Fungsi Aktivasi", narration: "Kita punya jaringan Multilayer Perceptron 2 input, 2 neuron hidden, dan 1 output dengan aktivasi Sigmoid. Ingat: tanpa aktivasi non-linear seperti Sigmoid, ReLU, atau Tanh, tumpukan banyak layer hanyalah fungsi linear biasa!", drawState: 0 },
        { title: "2. Hitung Neuron Hidden h1", narration: "Alirkan input x1 sama dengan 2 dan x2 sama dengan 1 ke neuron h1: z h1 sama dengan 0 koma 5 kali 2 tambah minus 0 koma 4 kali 1 tambah bias 0 koma 2, hasilnya 0 koma 8. Masukkan ke Sigmoid: 1 dibagi 1 plus e pangkat minus 0 koma 8, dapat aktivasi a h1 sama dengan 0 koma 6900.", drawState: 1 },
        { title: "3. Hitung Neuron Hidden h2", narration: "Lakukan hal sama untuk neuron h2: z h2 sama dengan minus 0 koma 3 kali 2 tambah 0 koma 8 kali 1 dikurangi 0 koma 1, hasilnya 0 koma 1. Sigmoid dari 0 koma 1 menghasilkan aktivasi a h2 sama dengan 0 koma 5250.", drawState: 2 },
        { title: "4. Hitung Prediksi Output Layer (y)", narration: "Sekarang alirkan a h1 dan a h2 ke output layer: z out sama dengan 1 koma 2 kali 0 koma 69 dikurangi 0 koma 8 kali 0 koma 525 tambah bias 0 koma 3, hasilnya tepat 0 koma 7080. Aktivasi Sigmoid menghasilkan prediksi akhir y sama dengan 0 koma 6700!", drawState: 3 },
        { title: "5. Hitung Loss MSE terhadap Target t = 0.90", narration: "Terakhir, ukur seberapa jauh prediksi 0 koma 67 dari target 0 koma 90 memakai Loss MSE setengah kali y minus t kuadrat. Selisihnya minus 0 koma 23, dikuadratkan lalu dibagi 2, hasilnya Loss sama dengan 0 koma 02645.", drawState: 4 }
      ]
    }
  },

  // ======================== SOAL 9: BAB 12B (YHY - NN BACKPROPAGATION) ========================
  {
    id: 9,
    bab: "Bab 12B (Pertemuan 13)",
    dosen: "YHY",
    type: "hitungan",
    hot: true,
    title: "Neural Network: Backward Propagation, Chain Rule & Update Bobot Gradient Descent",
    totalPoints: 20,
    contextHtml: `
      <p>Pada akhir satu langkah <i>Forward Propagation</i> di sebuah MLP beraktivasi <b>Sigmoid</b> (mengikuti format slide Prof. Yeni Herdiyeni), diketahui nilai-nilai berikut pada output layer:</p>
      <div class="formula">Aktivasi Hidden : ah1 = 0.80,   ah2 = 0.50
Bobot & Bias Out: wh1,o = 2.0,  wh2,o = -1.5,  bo = 0.5
Prediksi Output : y = 0.731   |   Target: t = 0.90   |   Learning rate: η = 0.1
Fungsi Loss     : L = 1/2 · (y - t)^2</div>
    `,
    subQuestions: [
      { id: "a", pts: 4, text: "Jelaskan prinsip kerja <b>Gradient Descent</b> dan dampak pemilihan <i>learning rate</i> (<code>η</code>) yang terlalu kecil maupun terlalu besar!" },
      { id: "b", pts: 7, text: "Hitung <b>Loss MSE</b>, turunan Sigmoid <code>y(1 - y)</code>, sinyal error <code>δ<sub>o</sub> = (y - t)·y(1 - y)</code>, serta gradien <code>∂L/∂w<sub>h1,o</sub></code>, <code>∂L/∂w<sub>h2,o</sub></code>, dan <code>∂L/∂b<sub>o</sub></code> dengan <i>Chain Rule</i>!" },
      { id: "c", pts: 6, text: "Hitung nilai bobot dan bias baru: <code>w<sub>h1,o</sub><sup>new</sup></code>, <code>w<sub>h2,o</sub><sup>new</sup></code>, dan <code>b<sub>o</sub><sup>new</sup></code> setelah 1 iterasi update Gradient Descent!" },
      { id: "d", pts: 3, text: "Jelaskan mengapa kedua bobot output di atas bertambah nilainya setelah update, dan apa kelemahan <b>Sigmoid</b> (<i>vanishing gradient</i>) pada jaringan yang sangat dalam?" }
    ],
    solutions: [
      {
        id: "a",
        title: "(a) Prinsip Gradient Descent & Learning Rate (η)",
        html: `<p><b>Gradient Descent</b> memperbarui bobot berlawanan arah dengan gradien loss (<code>w ← w - η·∂L/∂w</code>) untuk menuruni permukaan loss menuju titik minimum.</p>
        <ul>
          <li><b>η terlalu kecil:</b> langkah sangat kecil → pelatihan sangat lambat & berisiko terjebak di local minimum.</li>
          <li><b>η terlalu besar:</b> langkah melampaui titik minimum (<i>overshoot</i>) → loss berosilasi atau divergen.</li>
        </ul>`
      },
      {
        id: "b",
        title: "(b) Loss MSE & Perhitungan Gradien (Chain Rule)",
        html: `<div class="formula">1. Loss MSE: L = 0.5 × (0.731 - 0.900)^2 = 0.5 × (-0.169)^2 ≈ 0.01428
2. Turunan Sigmoid: σ'(zout) = y(1 - y) = 0.731 × (1 - 0.731) = 0.731 × 0.269 ≈ 0.19664
3. Sinyal Error Output (δo):
   δo = (∂L/∂y)·(∂y/∂zout) = (y - t) · y(1 - y) = (-0.169) × 0.19664 ≈ -0.03323

4. Gradien tiap parameter (Chain Rule):
   • ∂L/∂wh1,o = δo · ah1 = (-0.03323) × 0.80 ≈ -0.02659
   • ∂L/∂wh2,o = δo · ah2 = (-0.03323) × 0.50 ≈ -0.01662
   • ∂L/∂bo    = δo · 1   = -0.03323</div>`
      },
      {
        id: "c",
        title: "(c) Update Bobot & Bias Baru (η = 0.1)",
        html: `<div class="formula">• wh1,o_new = 2.0  - 0.1 × (-0.02659) = 2.0  + 0.00266 =  2.00266
• wh2,o_new = -1.5 - 0.1 × (-0.01662) = -1.5 + 0.00166 = -1.49834
• bo_new    = 0.5  - 0.1 × (-0.03323) = 0.5  + 0.00332 =  0.50332</div>`
      },
      {
        id: "d",
        title: "(d) Arah Update & Vanishing Gradient Sigmoid",
        html: `<p>Karena prediksi <code>y = 0.731</code> masih <b>lebih kecil</b> daripada target <code>t = 0.90</code> (gradien bernilai negatif), maka tanda minus pada aturan update (<code>- η·(-gradien)</code>) menaikkan bobot & bias sehingga <code>z<sub>out</sub></code> dan prediksi <code>y</code> meningkat mendekati 0.90.</p>
        <p><b>Vanishing Gradient:</b> Turunan maksimum sigmoid hanya <code>0.25</code> (saat <code>y=0.5</code>) dan mendekati 0 untuk <code>|z|</code> besar. Pada jaringan sangat dalam, perkalian berulang turunan kecil ini via Chain Rule membuat gradien di layer awal nyaris 0 sehingga bobot berhenti belajar (solusi: gunakan <b>ReLU</b>).</p>`
      }
    ],
    tutorial: {
      diagram: "nn_backprop",
      steps: [
        { title: "1. Hitung Loss MSE & Selisih Error (y - t)", narration: "Pada Backpropagation, kita bergerak mundur dari error output menuju bobot. Prediksi y adalah 0 koma 731 dan target t 0 koma 90, jadi selisih y minus t adalah minus 0 koma 169, dengan Loss MSE sebesar 0 koma 01428.", drawState: 0 },
        { title: "2. Turunan Sigmoid & Sinyal Error δo", narration: "Gunakan Chain Rule: pertama hitung turunan sigmoid y kali 1 minus y, yaitu 0 koma 731 kali 0 koma 269 sama dengan 0 koma 19664. Kalikan dengan minus 0 koma 169, kita dapatkan sinyal error delta o sebesar minus 0 koma 03323.", drawState: 1 },
        { title: "3. Gradien Bobot Output & Bias", narration: "Sekarang kalikan delta o dengan masing-masing aktivasi hidden! Gradien w h1 o adalah minus 0 koma 03323 kali 0 koma 80 sama dengan minus 0 koma 02659. Gradien w h2 o adalah minus 0 koma 03323 kali 0 koma 50 sama dengan minus 0 koma 01662. Dan gradien bias sama dengan delta o.", drawState: 2 },
        { title: "4. Update Bobot dengan Learning Rate η = 0.1", narration: "Masukkan ke rumus Gradient Descent w baru sama dengan w lama dikurangi eta kali gradien. Karena gradiennya negatif, minus ketemu minus menjadi plus! Bobot w1 naik menjadi 2 koma 00266, w2 naik menjadi minus 1 koma 49834, dan bias naik menjadi 0 koma 50332.", drawState: 3 },
        { title: "5. Mengapa Bobot Naik & Masalah Vanishing Gradient", narration: "Bobot naik karena prediksi 0 koma 731 masih kurang tinggi dibanding target 0 koma 90. Hati-hati juga pada soal teori: turunan maksimum sigmoid hanya 0 koma 25, sehingga pada jaringan sangat dalam perkalian gradien mengecil mendekati nol—inilah vanishing gradient yang diatasi oleh ReLU!", drawState: 4 }
      ]
    }
  },

  // ======================== SOAL 10: BAB 13 (YHY/KPR - DEEP LEARNING & DISK vs GEN) ========================
  {
    id: 10,
    bab: "Bab 13 (Pertemuan 14)",
    dosen: "KPR / YHY",
    type: "teori",
    hot: true,
    title: "Deep Learning, Generalization & Model Diskriminatif vs Generatif (Teori Wajib Kating!)",
    totalPoints: 20,
    contextHtml: `
      <p>Salah satu topik teori yang paling sering ditanyakan pada UAS Pengantar Kecerdasan Buatan adalah perbedaan paradigma <b>Traditional Machine Learning vs Deep Learning</b> serta perbedaan fundamental <b>Model Diskriminatif vs Model Generatif</b>.</p>
    `,
    subQuestions: [
      { id: "a", pts: 5, text: "Jelaskan perbedaan mendasar antara <b>Traditional Machine Learning</b> dan <b>Deep Learning</b> dalam hal ekstraksi fitur, dan jelaskan bagaimana Deep Learning mempelajari <i>hierarchical features</i> pada data citra!" },
      { id: "b", pts: 6, text: "<b>[Wajib Bocoran Kating!]</b> Jelaskan perbedaan antara <b>Model Diskriminatif</b> dan <b>Model Generatif</b> dari sisi probabilitas yang dipelajari, tujuan utama, serta sebutkan minimal <b>4 contoh algoritma untuk masing-masing model</b> sesuai materi kuliah!" },
      { id: "c", pts: 4, text: "Jelaskan fungsi pembagian data <b>Training, Validation, dan Testing</b> serta perbedaan <b>Underfitting vs Overfitting</b> beserta cara mengatasinya!" },
      { id: "d", pts: 5, text: "Bandingkan 4 arsitektur Deep Learning utama — <b>CNN, RNN/LSTM, Autoencoder/VAE, dan GAN</b> — dari cara kerja inti dan jenis data/masalah yang paling cocok!" }
    ],
    solutions: [
      {
        id: "a",
        title: "(a) Traditional ML vs Deep Learning",
        html: `<ul>
          <li><b>Traditional ML:</b> memerlukan <b>handcrafted features</b> (ekstraksi fitur manual oleh pakar domain) terlebih dahulu, baru dilanjutkan ke algoritma klasifikasi/regresi.</li>
          <li><b>Deep Learning (End-to-End):</b> memanfaatkan banyak layer tersembunyi untuk mempelajari representasi fitur secara otomatis langsung dari data mentah.</li>
          <li><b>Hierarchical Features pada Citra:</b> <i>Input Pixels → Low-level (Edges/Tepi) → Mid-level (Textures/Pola) → High-level (Parts/Bagian objek) → Object Class</i> (terinspirasi korteks visual manusia / <i>Ventral Visual Stream</i>).</li>
        </ul>`
      },
      {
        id: "b",
        title: "(b) Model Diskriminatif vs Model Generatif",
        html: `<ul>
          <li><b>Model Diskriminatif:</b> mempelajari probabilitas bersyarat <b><code>P(Y | X)</code></b> atau langsung memetakan batas keputusan (<i>decision boundary</i>) pemisah antar kelas. Tidak dapat menghasilkan sampel data baru.
          <br><i>Contoh (Slide YHY):</i> <b>KNN, Logistic Regression, Support Vector Machine (SVM), Decision Tree, Random Forest, Neural Network (MLP/CNN), CRF</b>.</li>
          <li><b>Model Generatif:</b> mempelajari distribusi probabilitas bersama <b><code>P(X, Y) = P(X | Y)·P(Y)</code></b> (memahami bagaimana data pada tiap kelas dibangkitkan), sehingga <b>mampu men-generate sampel data sintetis baru</b> dan tetap bisa melakukan klasifikasi lewat Teorema Bayes.
          <br><i>Contoh (Slide YHY):</i> <b>Naive Bayes, Bayesian Network, Gaussian Mixture Model (GMM/EM), Hidden Markov Model (HMM), LDA, Variational Autoencoder (VAE), GAN, Restricted Boltzmann Machine (RBM)</b>.</li>
        </ul>`
      },
      {
        id: "c",
        title: "(c) Training/Validation/Testing & Underfitting vs Overfitting",
        html: `<ul>
          <li><b>Training Set:</b> melatih parameter/bobot model; <b>Validation Set:</b> memilih model & tuning hyperparameter; <b>Testing Set:</b> mengukur performa generalisasi akhir secara objektif.</li>
          <li><b>Underfitting:</b> model terlalu sederhana → error training & validation sama-sama tinggi (solusi: tambah kapasitas model/fitur, latih lebih lama).</li>
          <li><b>Overfitting:</b> model menghafal noise data latih → error training sangat rendah tetapi error validation/testing tinggi (solusi: tambah data latih, regularisasi/dropout, early stopping, penyederhanaan model).</li>
        </ul>`
      },
      {
        id: "d",
        title: "(d) Perbandingan 4 Arsitektur Deep Learning",
        html: `<ul>
          <li><b>CNN (Convolutional Neural Network):</b> memakai filter konvolusi & pooling untuk ekstraksi fitur spasial → cocok untuk <b>citra/video/computer vision</b>.</li>
          <li><b>RNN / LSTM:</b> memiliki koneksi berulang (memori state) untuk menangkap ketergantungan urutan; LSTM menambah <i>gate</i> untuk mengatasi <i>vanishing gradient</i> → cocok untuk <b>teks, ucapan, deret waktu (time-series)</b>.</li>
          <li><b>Autoencoder / VAE:</b> arsitektur Encoder–Latent Space–Decoder untuk kompresi fitur unsupervised, deteksi anomali, dan (pada VAE) membangkitkan data baru.</li>
          <li><b>GAN (Generative Adversarial Network):</b> dua jaringan bersaing (<i>Generator</i> membuat data palsu realistis vs <i>Discriminator</i> membedakan asli vs palsu) → sangat kuat untuk <b>sintesis citra/data generatif</b>.</li>
        </ul>`
      }
    ],
    tutorial: {
      diagram: "dl_compare",
      steps: [
        { title: "1. Traditional ML vs Deep Learning (End-to-End)", narration: "Pada Machine Learning tradisional, manusia harus merancang fitur secara manual atau handcrafted features sebelum masuk classifier. Sebaliknya, Deep Learning belajar end-to-end secara hierarkis: dari piksel mentah menjadi tepi, tekstur, bagian objek, hingga pengenalan objek utuh!", drawState: 0 },
        { title: "2. Model Diskriminatif: P(Y | X)", narration: "Ini bocoran wajib dari kakak tingkat! Model Diskriminatif fokus belajar garis pemisah atau decision boundary antar kelas, yaitu peluang bersyarat P Y given X. Contohnya: Logistic Regression, SVM, KNN, Decision Tree, Random Forest, dan Neural Network biasa.", drawState: 1 },
        { title: "3. Model Generatif: P(X, Y)", narration: "Sedangkan Model Generatif belajar distribusi bersama P X koma Y—artinya model benar-benar memahami bentuk distribusi data tiap kelas sehingga bisa menciptakan sampel data baru! Contohnya: Naive Bayes, Bayesian Network, GMM, HMM, Variational Autoencoder, dan GAN.", drawState: 2 },
        { title: "4. Generalization: Underfitting vs Overfitting", narration: "Ingat kurva error: jika error training dan validation sama-sama tinggi, itu Underfitting. Jika error training sangat rendah tapi error validation malah naik, itu Overfitting karena model menghafal noise. Atasi dengan tambah data, dropout, regularisasi, atau early stopping.", drawState: 3 },
        { title: "5. Peta 4 Arsitektur Deep Learning Utama", narration: "Terakhir hafalkan pasangan arsitektur dan datanya: CNN untuk citra spasial, RNN dan LSTM untuk sekuens atau deret waktu, Autoencoder dan VAE untuk kompresi laten dan generasi, serta GAN yang mempertandingkan Generator melawan Discriminator!", drawState: 4 }
      ]
    }
  }
];
