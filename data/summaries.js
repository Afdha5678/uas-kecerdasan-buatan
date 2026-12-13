window.AI_SUMMARIES = [
  {
    bab: "Bab 8 (Pertemuan 9)",
    dosen: "KPR",
    title: "Logical Inference: Propositional Logic, FOL, Resolution, Forward & Backward Chaining",
    tags: ["Soundness & Completeness", "CNF & Resolution", "FC vs BC", "FOL"],
    bullets: [
      "<b>Entailment (KB ⊨ α):</b> α bernilai benar pada setiap model di mana Knowledge Base (KB) bernilai benar. Derivasi (KB ⊢<sub>i</sub> α) berarti α diturunkan dari KB oleh prosedur inferensi <i>i</i>.",
      "<b>Soundness (Kesahihan):</b> Prosedur <i>i</i> disebut <b>sound</b> jika setiap kali <code>KB ⊢<sub>i</sub> α</code>, maka pasti <code>KB ⊨ α</code> (tidak pernah menurunkan kesimpulan salah).",
      "<b>Completeness (Kelengkapan):</b> Prosedur <i>i</i> disebut <b>complete</b> jika setiap kali <code>KB ⊨ α</code>, maka pasti <code>KB ⊢<sub>i</sub> α</code> (semua konsekuensi logis yang benar pasti bisa ditemukan).",
      "<b>Deduction Theorem & Proof by Contradiction:</b> <code>KB ⊨ α ⇔ (KB ⇒ α) valid</code> dan <code>KB ⊨ α ⇔ (KB ∧ ¬α) unsatisfiable</code>.",
      "<b>Konversi ke CNF (4 Langkah):</b> (1) Hapus ⇔: <code>α⇔β ≡ (α⇒β)∧(β⇒α)</code>; (2) Hapus ⇒: <code>α⇒β ≡ ¬α∨β</code>; (3) Geser ¬ ke dalam (De Morgan); (4) Distributif ∧ atas ∨.",
      "<b>Algoritma Resolution:</b> Ubah <code>KB ∧ ¬α</code> ke CNF → pasangkan klausa dengan literal komplementer (<code>P</code> dan <code>¬P</code>) → berhenti jika muncul <b>empty clause (□)</b> berarti <code>KB ⊨ α</code> (α terbukti benar), atau tidak ada klausa baru berarti α tidak terbukti.",
      "<b>Horn Clause:</b> Klausa dengan paling banyak 1 literal positif (fakta atau <code>P₁ ∧ ... ∧ Pₙ ⇒ Q</code>). Forward Chaining & Backward Chaining bersifat <b>sound & complete</b> untuk Horn KB.",
      "<b>FOL → PL:</b> Gunakan <b>Universal Instantiation (UI)</b> untuk kuantor ∀ (substitusi konstanta apa saja) dan <b>Existential Instantiation (EI)</b> untuk ∃ (substitusi satu konstanta baru/Skolem)."
    ],
    formula: "Soundness: (KB ⊢i α) ⇒ (KB ⊨ α)\nCompleteness: (KB ⊨ α) ⇒ (KB ⊢i α)\nResolution: (l1 ∨ ... ∨ P) ∧ (m1 ∨ ... ∨ ¬P) ⊢ (l1 ∨ ... ∨ m1 ∨ ...)",
    table: {
      headers: ["Aspek", "Forward Chaining (FC)", "Backward Chaining (BC)"],
      rows: [
        ["Arah Penalaran", "Data-driven (dari fakta → kesimpulan)", "Goal-driven (dari query → subgoal → fakta)"],
        ["Kelebihan", "Cocok untuk pemrosesan otomatis/rutin", "Fokus pada query; kompleksitas bisa < linear"],
        ["Kelemahan", "Banyak menurunkan fakta tak relevan ke goal", "Perlu cek goal stack agar tidak infinite loop"]
      ]
    }
  },
  {
    bab: "Bab 9 (Pertemuan 10)",
    dosen: "YHY",
    title: "Statistical Inference: Teorema Bayes, Naive Bayes & Laplace Smoothing",
    tags: ["Hitungan Wajib", "Bocoran UAS 2025", "Laplace α=1", "Zero-Frequency"],
    bullets: [
      "<b>Teorema Bayes:</b> Memperbarui keyakinan prior <code>P(Y)</code> menjadi posterior <code>P(Y|X)</code> setelah melihat bukti fitur <code>X</code>.",
      "<b>Asumsi 'Naive':</b> Semua fitur <code>X₁, X₂, ..., Xₙ</code> diasumsikan <b>saling bebas bersyarat (conditionally independent)</b> jika kelas <code>Y</code> diketahui. Karena perkalian bersifat komutatif, <b>urutan fitur tidak mempengaruhi hasil</b>.",
      "<b>Zero-Frequency Problem:</b> Jika satu nilai fitur belum pernah muncul pada kelas tertentu (count = 0), maka <code>P(xᵢ|Y) = 0</code> sehingga seluruh perkalian posterior menjadi 0.",
      "<b>Solusi — Laplace (Additive) Smoothing (α = 1):</b> Tambah α di pembilang dan <code>α · k</code> di penyebut, di mana <b>k = jumlah nilai unik yang mungkin dimiliki fitur tersebut</b>.",
      "<b>Normalisasi Posterior:</b> Setelah menghitung nilai tak-ternormalisasi <code>S(Y₁)</code> dan <code>S(Y₂)</code>, bagi masing-masing dengan <code>S(Y₁) + S(Y₂)</code> agar jumlah probabilitas = 1.",
      "<b>Frequentist vs Bayesian:</b> Frequentist melihat probabilitas sebagai frekuensi jangka panjang tanpa prior; Bayesian memodelkan derajat keyakinan yang diperbarui dari prior → posterior."
    ],
    formula: "P(Y | X1..Xn) ∝ P(Y) × Π P(Xi | Y)\nLaplace Smoothing (α=1):  P(Xi = v | Y = c) = ( count(Xi=v, Y=c) + 1 ) / ( count(Y=c) + k_i )\nEvaluasi: Acc=(TP+TN)/N | Prec=TP/(TP+FP) | Rec=TP/(TP+FN) | F1=2·P·R/(P+R)"
  },
  {
    bab: "Bab 10 (Pertemuan 11)",
    dosen: "YHY",
    title: "Bayesian Network: DAG, Conditional Independence & 4 Tipe Inferensi",
    tags: ["Hitungan Wajib", "Explaining Away", "Causal / Diagnostic / Mixed"],
    bullets: [
      "<b>Definisi:</b> Graf berarah tanpa siklus (<b>DAG</b>) di mana simpul = variabel acak, panah = ketergantungan kausal langsung, dan tiap simpul punya <b>CPT (Conditional Probability Table)</b>.",
      "<b>Faktorisasi Joint Distribution:</b> Peluang gabungan semua variabel = hasil kali peluang setiap simpul bersyarat pada orang tuanya (<code>Parents</code>) saja — jauh lebih hemat parameter daripada tabel joint penuh.",
      "<b>3 Tipe Koneksi & Conditional Independence:</b><br>• <i>Linear/Chain (A→B→C):</i> A dan C dependen, tapi <b>independen jika B diketahui</b>.<br>• <i>Diverging/Common Cause (A←B→C):</i> A dan C dependen, tapi <b>independen jika B diketahui</b>.<br>• <i>Converging/V-Structure (A→B←C):</i> A dan C <b>awalnya independen</b>, tapi menjadi <b>DEPENDEN jika B (atau turunannya) diketahui</b> → memicu <b>Explaining Away</b>!",
      "<b>4 Tipe Inferensi BN:</b><br>• <b>Causal (Top-Down):</b> dari sebab (evidence) ke akibat (query), mis. <code>P(W|S)</code>.<br>• <b>Diagnostic (Bottom-Up):</b> dari akibat ke sebab, mis. <code>P(R|W)</code>.<br>• <b>Intercausal (Explaining Away):</b> 2 sebab bersaing menjelaskan 1 akibat; saat 1 sebab dikonfirmasi, peluang sebab lain turun, mis. <code>P(R|W,S) < P(R|W)</code>.<br>• <b>Mixed:</b> gabungan bukti sebab & akibat sekaligus, mis. <code>P(D|H,Y,B)</code>."
    ],
    formula: "Joint Distribution: P(X1..Xn) = Π P(Xi | Parents(Xi))\nMarginalisasi Hidden Variable H: P(Q | E) = α · Σ_h P(Q, E, H=h)\nBayes Rule: P(Cause | Effect) = [ P(Effect | Cause) · P(Cause) ] / P(Effect)"
  },
  {
    bab: "Bab 11 (Pertemuan 12)",
    dosen: "YHY",
    title: "Learning from Observation & Decision Tree (ID3)",
    tags: ["Hitungan Wajib", "Entropy & Info Gain", "IF-THEN Rules"],
    bullets: [
      "<b>Arsitektur Learning Agent (4 Komponen):</b> <i>Performance Element</i> (memilih aksi), <i>Critic</i> (evaluasi feedback), <i>Learning Element</i> (memperbaiki performa), <i>Problem Generator</i> (eksplorasi pengalaman baru).",
      "<b>3 Jenis Learning:</b> <i>Supervised</i> (data berlabel input→output), <i>Unsupervised</i> (tanpa label, cari pola/klaster), <i>Reinforcement</i> (belajar dari reward/punishment).",
      "<b>Inductive Learning & Occam's Razor:</b> Mencari hipotesis <i>h</i> yang konsisten dengan data latih dan paling sederhana (generalization terbaik).",
      "<b>Algoritma ID3 (Decision Tree):</b> Memilih atribut pemecah (split) dengan <b>Information Gain tertinggi</b> secara rekursif hingga semua daun murni (<code>Entropy = 0</code>).",
      "<b>Konversi Tree ke Aturan:</b> Setiap lintasan dari Root ke Leaf menjadi 1 aturan <code>IF (kondisi1 AND kondisi2) THEN Kelas</code>."
    ],
    formula: "Entropy:  H(S) = - Σ p_i · log2(p_i)    [H=0 jika murni; H=1 jika 50:50 biner]\nInformation Gain:  IG(S, A) = H(S) - Σ (|S_v| / |S|) · H(S_v)\nNilai log2 cepat: log2(1/2)=-1 | log2(1/3)≈-1.585 | log2(2/3)≈-0.585 | log2(1/4)=-2 | log2(3/4)≈-0.415"
  },
  {
    bab: "Bab 12 (Pertemuan 13)",
    dosen: "YHY",
    title: "Neural Network: Aktivasi, Forward Propagation & Backpropagation",
    tags: ["Hitungan Wajib", "Sigmoid / ReLU / Tanh", "Gradient Descent", "Chain Rule"],
    bullets: [
      "<b>Peran Fungsi Aktivasi:</b> Menambahkan <b>non-linearitas</b> agar jaringan mampu mempelajari pola non-linear (tanpa aktivasi, tumpukan layer tetap menjadi fungsi linear biasa!).",
      "<b>3 Fungsi Aktivasi Utama:</b><br>• <b>Sigmoid:</b> <code>σ(z)=1/(1+e⁻ᶻ)</code>, rentang <code>(0,1)</code>, turunan <code>σ'(z)=y(1-y)</code> (rawan <i>vanishing gradient</i>).<br>• <b>Tanh:</b> <code>(eᶻ-e⁻ᶻ)/(eᶻ+e⁻ᶻ)</code>, rentang <code>(-1,1)</code>, zero-centered.<br>• <b>ReLU:</b> <code>max(0,z)</code>, rentang <code>[0,∞)</code>, cepat & kurangi vanishing gradient.",
      "<b>Forward Propagation:</b> Hitung kombinasi linear <code>z = Σ wᵢxᵢ + b</code> lalu aktivasi <code>a = f(z)</code> dari Input → Hidden → Output.",
      "<b>Backward Propagation & Gradient Descent:</b> Hitung Loss MSE <code>L = ½(y - t)²</code> → hitung gradien <code>∂L/∂w</code> dengan <b>Chain Rule</b> → perbarui bobot ke arah negatif gradien: <code>w_new = w_old - η · (∂L/∂w)</code>.",
      "<b>Peran Learning Rate (η):</b> Terlalu kecil → konvergensi sangat lambat; terlalu besar → melewati minimum (<i>overshoot</i> / divergen)."
    ],
    formula: "Forward: z = Σ w_i·x_i + b  →  a = σ(z) = 1 / (1 + e^-z)\nLoss MSE: L = 1/2 · (y - t)^2\nGradien Output (Sigmoid): ∂L/∂w_{h,o} = (y - t) · y(1 - y) · a_h\nUpdate Bobot: w_new = w_old - η · (∂L/∂w)   |   b_new = b_old - η · (y - t)·y(1 - y)"
  },
  {
    bab: "Bab 13 (Pertemuan 14)",
    dosen: "YHY / KPR",
    title: "Deep Learning, Generalization & Model Diskriminatif vs Generatif",
    tags: ["Teori Wajib Kating!", "Diskriminatif vs Generatif", "CNN / RNN / GAN"],
    bullets: [
      "<b>Traditional ML vs Deep Learning:</b> Traditional ML butuh <b>handcrafted features</b> (rekayasa fitur manual oleh pakar) sebelum classifier; Deep Learning bersifat <b>end-to-end</b> dengan banyak layer yang mempelajari <b>representasi fitur hierarkis secara otomatis</b> (citra: <i>pixels → edges → textures → parts → objects</i>).",
      "<b>Generalization (Training / Validation / Testing):</b> <b>Training</b> untuk belajar bobot, <b>Validation</b> untuk tuning hyperparameter & cegah overfitting, <b>Testing</b> untuk evaluasi akhir tak-bias. <b>Underfitting</b> (error train & val sama-sama tinggi, model terlalu sederhana) vs <b>Overfitting</b> (error train sangat rendah tapi error val tinggi, model menghafal noise).",
      "<b>Taksonomi Arsitektur DL:</b><br>• <b>CNN:</b> data grid/citra (konvolusi + pooling, ekstraksi fitur spasial).<br>• <b>RNN / LSTM / GRU:</b> data sekuensial/deret waktu/teks (memori konteks; LSTM atasi vanishing gradient).<br>• <b>Autoencoder / VAE:</b> kompresi representasi laten (unsupervised) & generasi data.<br>• <b>GAN (Generative Adversarial Network):</b> dua jaringan bersaing — <i>Generator</i> membuat data sintetis & <i>Discriminator</i> membedakan asli vs palsu."
    ],
    formula: "Diskriminatif: belajar P(Y | X) langsung (batas keputusan / decision boundary)\nGeneratif: belajar P(X, Y) = P(X | Y) · P(Y) (distribusi bersama → bisa generate data baru!)",
    table: {
      headers: ["Aspek", "Model Diskriminatif", "Model Generatif"],
      rows: [
        ["Yang Dipelajari", "Peluang bersyarat P(Y|X) / decision boundary antar kelas", "Distribusi bersama P(X,Y) atau P(X|Y) & P(Y)"],
        ["Kemampuan Generate Data", "Tidak bisa menghasilkan sampel data baru", "Bisa menghasilkan (generate) sampel data sintetis baru"],
        ["Contoh Algoritma (Slide YHY)", "KNN, Logistic Regression, SVM, Decision Tree, Random Forest, CRF, Neural Network (MLP/CNN)", "Naive Bayes, Bayesian Network, GMM (EM), HMM, LDA, RBM/DBN, VAE, GAN"]
      ]
    }
  }
];
