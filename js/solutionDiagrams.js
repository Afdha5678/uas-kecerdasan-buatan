// Crisp Inline SVG Step-by-Step Visual Diagrams embedded directly inside Kunci & Pembahasan (Zero API Key, Instant Render)
window.SOLUTION_DIAGRAMS = {
  // ======================== SOAL 1: WUMPUS WORLD + RESOLUTION TREE ========================
  "1_c": {
    caption: "Ilustrasi Grid Wumpus World [1,1] & Pohon Bukti Resolution (Proof by Contradiction → Empty Clause □)",
    svg: `<svg viewBox="0 0 820 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <defs>
        <marker id="arr-b1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#2563eb"/>
        </marker>
        <marker id="arr-g1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#16a34a"/>
        </marker>
      </defs>
      <rect width="820" height="310" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>

      <!-- Left: Wumpus 3x3 Mini Grid -->
      <text x="145" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">1. Kondisi Grid Wumpus World</text>
      <g transform="translate(35,44)">
        <!-- Grid cells (row 3 top, row 1 bottom) -->
        <rect x="0" y="0" width="74" height="68" fill="#ffffff" stroke="#94a3b8"/>
        <rect x="74" y="0" width="74" height="68" fill="#ffffff" stroke="#94a3b8"/>
        <rect x="148" y="0" width="74" height="68" fill="#ffffff" stroke="#94a3b8"/>
        <rect x="0" y="68" width="74" height="68" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <rect x="74" y="68" width="74" height="68" fill="#ffffff" stroke="#94a3b8"/>
        <rect x="148" y="68" width="74" height="68" fill="#ffffff" stroke="#94a3b8"/>
        <rect x="0" y="136" width="74" height="68" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
        <rect x="74" y="136" width="74" height="68" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <rect x="148" y="136" width="74" height="68" fill="#ffffff" stroke="#94a3b8"/>

        <!-- Coordinates -->
        <text x="6" y="15" font-size="10" fill="#64748b">[1,3]</text>
        <text x="80" y="15" font-size="10" fill="#64748b">[2,3]</text>
        <text x="154" y="15" font-size="10" fill="#64748b">[3,3]</text>
        <text x="6" y="83" font-size="10" font-weight="700" fill="#166534">[1,2]</text>
        <text x="80" y="83" font-size="10" fill="#64748b">[2,2]</text>
        <text x="154" y="83" font-size="10" fill="#64748b">[3,2]</text>
        <text x="6" y="151" font-size="10" font-weight="700" fill="#1d4ed8">[1,1]</text>
        <text x="80" y="151" font-size="10" font-weight="700" fill="#166534">[2,1]</text>
        <text x="154" y="151" font-size="10" fill="#64748b">[3,1]</text>

        <!-- Labels inside cells -->
        <text x="37" y="175" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">AGEN</text>
        <text x="37" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">¬B1,1 (Aman)</text>

        <text x="37" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">¬P1,2 ✓</text>
        <text x="37" y="122" text-anchor="middle" font-size="10" fill="#166534">(Query Terbukti)</text>

        <text x="111" y="175" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">¬P2,1 ✓</text>
        <text x="111" y="191" text-anchor="middle" font-size="10" fill="#166534">(Bebas Pit)</text>
      </g>
      <text x="145" y="274" text-anchor="middle" font-size="11" fill="#475569">Karena [1,1] tidak berangin (¬B1,1),</text>
      <text x="145" y="290" text-anchor="middle" font-size="11" fill="#475569">tetangga [1,2] &amp; [2,1] pasti bebas Pit.</text>

      <!-- Divider -->
      <line x1="290" y1="20" x2="290" y2="292" stroke="#cbd5e1" stroke-dasharray="5,4"/>

      <!-- Right: Resolution Refutation Tree -->
      <text x="555" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">2. Pohon Bukti Algoritma Resolution (KB ∧ ¬α)</text>

      <!-- Top clauses -->
      <rect x="315" y="48" width="185" height="48" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="407" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Klausa C2 (dari KB)</text>
      <text x="407" y="86" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">¬P1,2  ∨  B1,1</text>

      <rect x="528" y="48" width="132" height="48" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="594" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Klausa C4 (KB)</text>
      <text x="594" y="86" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">¬B1,1</text>

      <rect x="678" y="48" width="122" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="739" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">Klausa C5 (¬α)</text>
      <text x="739" y="86" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">P1,2</text>

      <!-- Step 1 arrows -->
      <line x1="407" y1="96" x2="480" y2="146" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-b1)"/>
      <line x1="594" y1="96" x2="520" y2="146" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-b1)"/>
      <rect x="440" y="106" width="125" height="20" rx="10" fill="#fee2e2"/>
      <text x="502" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">Coret B1,1 &amp; ¬B1,1</text>

      <!-- C6 -->
      <rect x="415" y="150" width="170" height="48" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="500" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">Resolusi 1 → Klausa C6</text>
      <text x="500" y="188" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">¬P1,2</text>

      <!-- Step 2 arrows -->
      <line x1="500" y1="198" x2="585" y2="236" stroke="#16a34a" stroke-width="2.5" marker-end="url(#arr-g1)"/>
      <line x1="739" y1="96" x2="640" y2="236" stroke="#16a34a" stroke-width="2.5" marker-end="url(#arr-g1)"/>
      <rect x="595" y="195" width="128" height="20" rx="10" fill="#fee2e2"/>
      <text x="659" y="209" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">Coret ¬P1,2 &amp; P1,2</text>

      <!-- Empty clause -->
      <rect x="455" y="240" width="320" height="52" rx="10" fill="#166534" stroke="#14532d" stroke-width="2"/>
      <text x="615" y="263" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">□  EMPTY CLAUSE (KONTRADIKSI!)</text>
      <text x="615" y="282" text-anchor="middle" font-size="11.5" font-weight="600" fill="#bbf7d0">KB ∧ ¬α Unsatisfiable ⇒ KB ⊨ ¬P1,2 TERBUKTI ✓</text>
    </svg>`
  },

  // ======================== SOAL 2C: FORWARD CHAINING (DATA-DRIVEN) ========================
  "2_c": {
    caption: "Diagram Graf Forward Chaining (Data-Driven / Bottom-Up): Mulai dari 4 Fakta Awal → Menuju Kesimpulan Criminal(West)",
    svg: `<svg viewBox="0 0 860 365" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <defs>
        <marker id="arr-fc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#2563eb"/>
        </marker>
        <marker id="arr-fcg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#16a34a"/>
        </marker>
      </defs>
      <rect width="860" height="365" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>

      <!-- Title & Direction Arrow -->
      <text x="430" y="26" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">FORWARD CHAINING (DATA-DRIVEN · BAWAH → ATAS)</text>
      <rect x="20" y="54" width="22" height="270" rx="11" fill="#dbeafe"/>
      <text x="31" y="190" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8" transform="rotate(-90,31,190)">ARAH INFERENSI: FAKTA → KESIMPULAN  ▲</text>

      <!-- LEVEL 3 (TOP): FINAL GOAL -->
      <rect x="295" y="42" width="290" height="52" rx="10" fill="#166534" stroke="#14532d" stroke-width="2.5"/>
      <text x="440" y="65" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">Criminal(West)  ✓ TERBUKTI!</text>
      <text x="440" y="83" text-anchor="middle" font-size="11" font-weight="600" fill="#bbf7d0">Iterasi 2 · Fire R1 dengan {x/West, y/M1, z/Nono}</text>

      <!-- Arrows Level 2 -> Level 3 -->
      <path d="M 145 274 C 145 135, 310 120, 355 96" fill="none" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-fcg)"/>
      <line x1="315" y1="162" x2="405" y2="96" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-fcg)"/>
      <line x1="510" y1="162" x2="465" y2="96" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-fcg)"/>
      <line x1="720" y1="162" x2="525" y2="96" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-fcg)"/>

      <rect x="372" y="114" width="136" height="20" rx="10" fill="#dcfce7" stroke="#16a34a"/>
      <text x="440" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">Aturan R1 (4 Premis)</text>

      <!-- LEVEL 2 (MIDDLE): DERIVED FACTS (ITERASI 1) -->
      <rect x="225" y="162" width="175" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="312" y="183" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">Weapon(M1)</text>
      <text x="312" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Iterasi 1 · R2 {x/M1}</text>

      <rect x="420" y="162" width="195" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="517" y="183" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">Sells(West, M1, Nono)</text>
      <text x="517" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Iterasi 1 · R3 {x/M1}</text>

      <rect x="635" y="162" width="190" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="730" y="183" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">Hostile(Nono)</text>
      <text x="730" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Iterasi 1 · R4 {x/Nono}</text>

      <!-- Arrows Level 1 -> Level 2 -->
      <line x1="330" y1="274" x2="312" y2="215" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-fc)"/>
      <line x1="365" y1="274" x2="480" y2="215" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-fc)"/>
      <line x1="535" y1="274" x2="525" y2="215" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-fc)"/>
      <line x1="730" y1="274" x2="730" y2="215" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-fc)"/>

      <!-- Rule labels -->
      <rect x="285" y="236" width="52" height="18" rx="9" fill="#dbeafe"/>
      <text x="311" y="249" text-anchor="middle" font-size="10" font-weight="800" fill="#1e40af">R2</text>
      <rect x="468" y="236" width="52" height="18" rx="9" fill="#dbeafe"/>
      <text x="494" y="249" text-anchor="middle" font-size="10" font-weight="800" fill="#1e40af">R3</text>
      <rect x="704" y="236" width="52" height="18" rx="9" fill="#dbeafe"/>
      <text x="730" y="249" text-anchor="middle" font-size="10" font-weight="800" fill="#1e40af">R4</text>

      <!-- LEVEL 1 (BOTTOM): INITIAL FACTS -->
      <rect x="65" y="274" width="165" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="147" y="295" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">American(West)</text>
      <text x="147" y="313" text-anchor="middle" font-size="10" fill="#3b82f6">Fakta Awal F1</text>

      <rect x="250" y="274" width="170" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="335" y="295" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">Missile(M1)</text>
      <text x="335" y="313" text-anchor="middle" font-size="10" fill="#3b82f6">Fakta F3b (hasil EI)</text>

      <rect x="440" y="274" width="175" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="527" y="295" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">Owns(Nono, M1)</text>
      <text x="527" y="313" text-anchor="middle" font-size="10" fill="#3b82f6">Fakta F3a (hasil EI)</text>

      <rect x="635" y="274" width="195" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="732" y="295" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">Enemy(Nono, America)</text>
      <text x="732" y="313" text-anchor="middle" font-size="10" fill="#3b82f6">Fakta Awal F2</text>

      <text x="445" y="350" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">💡 Tip Ujian: Forward Chaining selalu mulai dari baris FAKTA paling bawah, lalu panah naik tiap iterasi sampai ketemu Query!</text>
    </svg>`
  },

  // ======================== SOAL 2D: BACKWARD CHAINING (GOAL-DRIVEN) ========================
  "2_d": {
    caption: "Diagram AND-OR Goal Tree Backward Chaining (Goal-Driven / Top-Down): Mulai dari Query Criminal(West) → Pecah 4 Subgoal → Cocokkan Fakta",
    svg: `<svg viewBox="0 0 860 390" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <defs>
        <marker id="arr-bc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#7c3aed"/>
        </marker>
        <marker id="arr-bcg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#16a34a"/>
        </marker>
      </defs>
      <rect width="860" height="390" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>

      <text x="430" y="26" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">BACKWARD CHAINING (GOAL-DRIVEN · ATAS → BAWAH)</text>
      <rect x="20" y="50" width="22" height="305" rx="11" fill="#ede9fe"/>
      <text x="31" y="202" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6d28d9" transform="rotate(-90,31,202)">▼  ARAH INFERENSI: GOAL → SUBGOAL → FAKTA</text>

      <!-- TOP: QUERY GOAL -->
      <rect x="305" y="42" width="275" height="48" rx="10" fill="#6d28d9" stroke="#5b21b6" stroke-width="2.5"/>
      <text x="442" y="63" text-anchor="middle" font-size="14.5" font-weight="800" fill="#ffffff">GOAL: Criminal(West) ?</text>
      <text x="442" y="81" text-anchor="middle" font-size="10.5" font-weight="600" fill="#ddd6fe">Cocokkan kepala R1 {x / West} → butuh 4 subgoal (AND)</text>

      <!-- 4 Down Arrows from Goal -->
      <line x1="350" y1="90" x2="140" y2="146" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#arr-bc)"/>
      <line x1="415" y1="90" x2="320" y2="146" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#arr-bc)"/>
      <line x1="470" y1="90" x2="545" y2="146" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#arr-bc)"/>
      <line x1="535" y1="90" x2="745" y2="146" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#arr-bc)"/>

      <!-- AND arc linking all 4 branches -->
      <path d="M 278 109 Q 442 135 612 109" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <rect x="412" y="112" width="60" height="18" rx="9" fill="#fee2e2" stroke="#dc2626"/>
      <text x="442" y="125" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">AND (∧)</text>

      <!-- LEVEL 2: 4 SUBGOALS -->
      <!-- Subgoal 1 -->
      <rect x="62" y="150" width="160" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
      <text x="142" y="171" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">1. American(West)</text>
      <text x="142" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Cocok Fakta F1 ✓</text>

      <!-- Subgoal 2 -->
      <rect x="242" y="150" width="160" height="52" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="322" y="171" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">2. Weapon(y) ?</text>
      <text x="322" y="190" text-anchor="middle" font-size="10" fill="#6d28d9">Pecah via R2</text>

      <!-- Subgoal 3 -->
      <rect x="435" y="150" width="215" height="52" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="542" y="171" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">3. Sells(West, M1, z) ?</text>
      <text x="542" y="190" text-anchor="middle" font-size="10" fill="#6d28d9">Pecah via R3 {y/M1, z/Nono}</text>

      <!-- Subgoal 4 -->
      <rect x="670" y="150" width="165" height="52" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="752" y="171" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">4. Hostile(Nono) ?</text>
      <text x="752" y="190" text-anchor="middle" font-size="10" fill="#6d28d9">Pecah via R4 {z/Nono}</text>

      <!-- LEVEL 3: LEAF SUBGOALS MATCHING FACTS -->
      <!-- From Subgoal 2 -->
      <line x1="322" y1="202" x2="322" y2="255" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bcg)"/>
      <rect x="240" y="258" width="164" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
      <text x="322" y="279" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">Missile(y) → y = M1</text>
      <text x="322" y="298" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Cocok Fakta F3b ✓</text>

      <!-- From Subgoal 3 (2 AND leaves) -->
      <line x1="510" y1="202" x2="470" y2="255" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bcg)"/>
      <line x1="575" y1="202" x2="600" y2="255" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bcg)"/>
      <path d="M 488 232 Q 542 246 588 232" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <rect x="422" y="258" width="106" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
      <text x="475" y="279" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">Missile(M1)</text>
      <text x="475" y="298" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">Fakta F3b ✓</text>

      <rect x="538" y="258" width="128" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
      <text x="602" y="279" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">Owns(Nono,M1)</text>
      <text x="602" y="298" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">Fakta F3a ✓</text>

      <!-- From Subgoal 4 -->
      <line x1="752" y1="202" x2="752" y2="255" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bcg)"/>
      <rect x="676" y="258" width="162" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
      <text x="757" y="279" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">Enemy(Nono,America)</text>
      <text x="757" y="298" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Cocok Fakta F2 ✓</text>

      <!-- Summary Banner -->
      <rect x="62" y="332" width="776" height="40" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
      <text x="450" y="357" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Semua 4 cabang AND berakhir di kotak hijau (Fakta KB) ⇒ Criminal(West) TERBUKTI! (Hanya mengecek fakta relevan → lebih efisien)</text>
    </svg>`
  },

  // ======================== SOAL 3: NAIVE BAYES JAGUNG + POSTERIOR BAR ========================
  "3_c": {
    caption: "Visualisasi Alur Naive Bayes (Laplace α = 1) & Perbandingan Probabilitas Posterior (Model Bocoran UAS 2025)",
    svg: `<svg viewBox="0 0 820 270" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <defs>
        <marker id="arr-nb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#475569"/>
        </marker>
      </defs>
      <rect width="820" height="270" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="410" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">ALUR PERHITUNGAN NAIVE BAYES (LAPLACE α = 1) → PREDIKSI POOR</text>

      <!-- Left: Input Box -->
      <rect x="20" y="50" width="188" height="130" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="114" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">Input Uji X</text>
      <text x="34" y="96" font-size="11.5" fill="#0f172a">• Hujan = <tspan font-weight="700">Sedang</tspan> (k=3)</text>
      <text x="34" y="118" font-size="11.5" fill="#0f172a">• pH    = <tspan font-weight="700">Asam</tspan> (k=2)</text>
      <text x="34" y="140" font-size="11.5" fill="#0f172a">• Suhu  = <tspan font-weight="700">Normal</tspan> (k=3)</text>
      <text x="34" y="165" font-size="10.5" font-weight="700" fill="#b91c1c">Zero-Freq → α = 1</text>

      <!-- Arrows to 2 classes -->
      <line x1="208" y1="90" x2="248" y2="80" stroke="#475569" stroke-width="2" marker-end="url(#arr-nb)"/>
      <line x1="208" y1="140" x2="248" y2="155" stroke="#475569" stroke-width="2" marker-end="url(#arr-nb)"/>

      <!-- Middle: 2 Class Cards -->
      <rect x="252" y="45" width="275" height="66" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
      <text x="266" y="65" font-size="12" font-weight="800" fill="#15803d">Kelas GOOD (Prior = 3/6 = 0.5)</text>
      <text x="266" y="84" font-size="11" font-family="Consolas, monospace" fill="#0f172a">0.5 × (3/6) × (1/5) × (2/6)</text>
      <text x="266" y="101" font-size="11.5" font-weight="800" fill="#15803d">= 1/60 ≈ 0.01667</text>

      <rect x="252" y="124" width="275" height="66" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2.2"/>
      <text x="266" y="144" font-size="12" font-weight="800" fill="#b91c1c">Kelas POOR (Prior = 3/6 = 0.5)</text>
      <text x="266" y="163" font-size="11" font-family="Consolas, monospace" fill="#0f172a">0.5 × (1/6) × (4/5) × (3/6)</text>
      <text x="266" y="180" font-size="11.5" font-weight="800" fill="#b91c1c">= 2/60 ≈ 0.03333</text>

      <!-- Arrows to Posterior Bar Chart -->
      <line x1="527" y1="78" x2="562" y2="95" stroke="#475569" stroke-width="2" marker-end="url(#arr-nb)"/>
      <line x1="527" y1="157" x2="562" y2="145" stroke="#475569" stroke-width="2" marker-end="url(#arr-nb)"/>

      <!-- Right: Normalized Bar Chart -->
      <rect x="566" y="45" width="234" height="145" rx="9" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="683" y="67" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Posterior Ternormalisasi</text>
      <text x="683" y="83" text-anchor="middle" font-size="10" fill="#64748b">(dibagi Total = 3/60 = 0.05)</text>

      <!-- Bar Good -->
      <text x="582" y="108" font-size="11.5" font-weight="700" fill="#15803d">P(Good | X)</text>
      <rect x="582" y="114" width="196" height="18" rx="4" fill="#e2e8f0"/>
      <rect x="582" y="114" width="65" height="18" rx="4" fill="#22c55e"/>
      <text x="655" y="127" font-size="11" font-weight="800" fill="#15803d">1/3 = 33.33%</text>

      <!-- Bar Poor -->
      <text x="582" y="152" font-size="11.5" font-weight="700" fill="#b91c1c">P(Poor | X)  ★ MENANG</text>
      <rect x="582" y="158" width="196" height="18" rx="4" fill="#e2e8f0"/>
      <rect x="582" y="158" width="131" height="18" rx="4" fill="#dc2626"/>
      <text x="647" y="171" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">2/3 = 66.67%</text>

      <!-- Bottom Banner -->
      <rect x="20" y="206" width="780" height="46" rx="8" fill="#166534"/>
      <text x="410" y="234" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">KESIMPULAN: P(Poor | X) = 66.67% &gt; P(Good | X) = 33.33%  ⇒  Klasifikasi Akhir = POOR ✓</text>
    </svg>`
  },

  // ======================== SOAL 4: CONFUSION MATRIX + METRICS ========================
  "4_c": {
    caption: "Visualisasi Matriks Confusion Matrix (N = 50) & Grafik Perbandingan Accuracy, Precision, Recall, F1-Score",
    svg: `<svg viewBox="0 0 820 265" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <rect width="820" height="265" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="205" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">1. Matriks Confusion Matrix (N = 50)</text>
      <text x="610" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">2. Hasil 4 Metrik Evaluasi</text>

      <!-- Matrix headers -->
      <text x="190" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">Prediksi (+)</text>
      <text x="315" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">Prediksi (−)</text>
      <text x="68" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">Aktual (+)</text>
      <text x="68" y="184" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">Aktual (−)</text>

      <!-- 4 cells -->
      <rect x="130" y="64" width="120" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="190" y="96" text-anchor="middle" font-size="19" font-weight="800" fill="#14532d">TP = 18</text>
      <text x="190" y="118" text-anchor="middle" font-size="10.5" fill="#166534">Tepat Positif</text>

      <rect x="256" y="64" width="120" height="72" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="316" y="96" text-anchor="middle" font-size="19" font-weight="800" fill="#991b1b">FN = 5</text>
      <text x="316" y="118" text-anchor="middle" font-size="10.5" fill="#b91c1c">Lolos (Berbahaya!)</text>

      <rect x="130" y="142" width="120" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="190" y="174" text-anchor="middle" font-size="19" font-weight="800" fill="#92400e">FP = 2</text>
      <text x="190" y="196" text-anchor="middle" font-size="10.5" fill="#b45309">Alarm Palsu</text>

      <rect x="256" y="142" width="120" height="72" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="316" y="174" text-anchor="middle" font-size="19" font-weight="800" fill="#1e3a8a">TN = 25</text>
      <text x="316" y="196" text-anchor="middle" font-size="10.5" fill="#1d4ed8">Tepat Negatif</text>

      <text x="252" y="242" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Total Benar (TP+TN) = 43 / 50  |  Salah (FP+FN) = 7 / 50</text>

      <line x1="408" y1="20" x2="408" y2="245" stroke="#cbd5e1" stroke-dasharray="5,4"/>

      <!-- Metric Bars -->
      <g transform="translate(432,55)">
        <text x="0" y="14" font-size="12" font-weight="700" fill="#0f172a">Accuracy  = (18+25)/50</text>
        <rect x="0" y="22" width="355" height="20" rx="5" fill="#e2e8f0"/>
        <rect x="0" y="22" width="305" height="20" rx="5" fill="#2563eb"/>
        <text x="296" y="36" text-anchor="end" font-size="11.5" font-weight="800" fill="#ffffff">86.00%</text>

        <text x="0" y="64" font-size="12" font-weight="700" fill="#0f172a">Precision = 18 / (18+2)</text>
        <rect x="0" y="72" width="355" height="20" rx="5" fill="#e2e8f0"/>
        <rect x="0" y="72" width="320" height="20" rx="5" fill="#16a34a"/>
        <text x="312" y="86" text-anchor="end" font-size="11.5" font-weight="800" fill="#ffffff">90.00%</text>

        <text x="0" y="114" font-size="12" font-weight="700" fill="#0f172a">Recall    = 18 / (18+5)  [Prioritas Medis/Wabah!]</text>
        <rect x="0" y="122" width="355" height="20" rx="5" fill="#e2e8f0"/>
        <rect x="0" y="122" width="278" height="20" rx="5" fill="#ea580c"/>
        <text x="270" y="136" text-anchor="end" font-size="11.5" font-weight="800" fill="#ffffff">78.26%</text>

        <text x="0" y="164" font-size="12" font-weight="700" fill="#0f172a">F1-Score  = 2·(P·R)/(P+R)</text>
        <rect x="0" y="172" width="355" height="20" rx="5" fill="#e2e8f0"/>
        <rect x="0" y="172" width="297" height="20" rx="5" fill="#7c3aed"/>
        <text x="289" y="186" text-anchor="end" font-size="11.5" font-weight="800" fill="#ffffff">83.72%</text>
      </g>
    </svg>`
  },

  // ======================== SOAL 5: BAYESIAN NETWORK RAIN-SPRINKLER-WETGRASS + EXPLAINING AWAY ========================
  "5_d": {
    caption: "Diagram DAG Bayesian Network (Converging V-Structure: R → W ← S) & Efek Penurunan Probabilitas Explaining Away",
    svg: `<svg viewBox="0 0 820 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <defs>
        <marker id="arr-bn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#1d4ed8"/>
        </marker>
        <marker id="arr-exp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#dc2626"/>
        </marker>
      </defs>
      <rect width="820" height="300" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>

      <!-- Left: DAG -->
      <text x="195" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">1. Struktur DAG (Converging / V-Structure)</text>

      <!-- Explaining away dashed link -->
      <path d="M 248 92 Q 195 56 142 92" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,4" marker-end="url(#arr-exp)"/>
      <text x="195" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">Explaining Away (saat W diamati!)</text>

      <!-- Causal arrows -->
      <line x1="126" y1="142" x2="173" y2="195" stroke="#1d4ed8" stroke-width="3" marker-end="url(#arr-bn)"/>
      <line x1="264" y1="142" x2="217" y2="195" stroke="#1d4ed8" stroke-width="3" marker-end="url(#arr-bn)"/>

      <!-- Nodes -->
      <circle cx="105" cy="112" r="38" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
      <text x="105" y="109" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">Rain (R)</text>
      <text x="105" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">P=0.20 (Query)</text>

      <circle cx="285" cy="112" r="38" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
      <text x="285" y="109" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">Sprink (S)</text>
      <text x="285" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Evidence = T</text>

      <circle cx="195" cy="226" r="40" fill="#dbeafe" stroke="#16a34a" stroke-width="3"/>
      <text x="195" y="222" text-anchor="middle" font-size="13" font-weight="800" fill="#14532d">Wet (W)</text>
      <text x="195" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Evidence = T</text>

      <text x="195" y="286" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">Emas = Query (Dicari)  |  Biru = Evidence (Diamati)</text>

      <line x1="382" y1="20" x2="382" y2="282" stroke="#cbd5e1" stroke-dasharray="5,4"/>

      <!-- Right: Explaining Away Comparison -->
      <text x="600" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">2. Perubahan Peluang Hujan (R = true)</text>

      <g transform="translate(405,48)">
        <text x="0" y="16" font-size="11.5" font-weight="700" fill="#475569">Prior awal: P(R=T) — belum lihat apa-apa</text>
        <rect x="0" y="23" width="380" height="22" rx="5" fill="#e2e8f0"/>
        <rect x="0" y="23" width="76" height="22" rx="5" fill="#64748b"/>
        <text x="84" y="39" font-size="11.5" font-weight="800" fill="#334155">20.00%</text>

        <text x="0" y="72" font-size="11.5" font-weight="700" fill="#166534">Diagnostic: P(R=T | W=T) — tahu rumput basah</text>
        <rect x="0" y="79" width="380" height="22" rx="5" fill="#e2e8f0"/>
        <rect x="0" y="79" width="161" height="22" rx="5" fill="#16a34a"/>
        <text x="169" y="95" font-size="11.5" font-weight="800" fill="#166534">42.24%  (NAIK 2× lipat!)</text>

        <text x="0" y="128" font-size="11.5" font-weight="700" fill="#b91c1c">Intercausal: P(R=T | W=T, S=T) — tahu Sprinkler NYALA!</text>
        <rect x="0" y="135" width="380" height="22" rx="5" fill="#e2e8f0"/>
        <rect x="0" y="135" width="90" height="22" rx="5" fill="#dc2626"/>
        <text x="98" y="151" font-size="11.5" font-weight="800" fill="#b91c1c">23.63%  (TURUN −18.61% → Explaining Away!)</text>

        <rect x="0" y="176" width="388" height="58" rx="8" fill="#fff7ed" stroke="#f59e0b"/>
        <text x="12" y="196" font-size="11" font-weight="800" fill="#9a3412">Makna Explaining Away:</text>
        <text x="12" y="212" font-size="10.8" fill="#7c2d12">Bukti Sprinkler nyala sudah cukup menjelaskan rumput basah,</text>
        <text x="12" y="226" font-size="10.8" fill="#7c2d12">sehingga kebutuhan akan penyebab alternatif (Hujan) menurun!</text>
      </g>
    </svg>`
  },

  // ======================== SOAL 6: BAYESIAN NETWORK 5-NODE PENYAKIT TANAMAN ========================
  "6_a": {
    caption: "Diagram DAG 5-Simpul Penyakit Tanaman (H, T → D → Y, B): 3 Tipe Koneksi, Diagnostic (93.95%) & Mixed Inference (98.35%)",
    svg: `<svg viewBox="0 0 820 315" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <defs>
        <marker id="arr-p6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#2563eb"/>
        </marker>
        <marker id="arr-g6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#16a34a"/>
        </marker>
      </defs>
      <rect width="820" height="315" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="215" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">1. Graf DAG 5-Simpul (Penyakit Tanaman)</text>

      <!-- Arrows -->
      <line x1="125" y1="95" x2="188" y2="145" stroke="#2563eb" stroke-width="2.8" marker-end="url(#arr-p6)"/>
      <line x1="305" y1="95" x2="242" y2="145" stroke="#2563eb" stroke-width="2.8" marker-end="url(#arr-p6)"/>
      <line x1="188" y1="195" x2="125" y2="242" stroke="#16a34a" stroke-width="2.8" marker-end="url(#arr-g6)"/>
      <line x1="242" y1="195" x2="305" y2="242" stroke="#16a34a" stroke-width="2.8" marker-end="url(#arr-g6)"/>

      <!-- Top Parents -->
      <circle cx="102" cy="76" r="32" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="102" y="73" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">H (Lembab)</text>
      <text x="102" y="89" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">P=0.35</text>

      <circle cx="328" cy="76" r="32" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>
      <text x="328" y="73" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">T (Suhu)</text>
      <text x="328" y="89" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">P=0.30</text>

      <!-- Center Node D -->
      <circle cx="215" cy="170" r="38" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
      <text x="215" y="167" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">D (Jamur)</text>
      <text x="215" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Query Utama</text>

      <!-- Bottom Symptoms -->
      <circle cx="102" cy="262" r="32" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
      <text x="102" y="259" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">Y (Kuning)</text>
      <text x="102" y="275" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">Evidence=T</text>

      <circle cx="328" cy="262" r="32" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
      <text x="328" y="259" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">B (Bercak)</text>
      <text x="328" y="275" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">Evidence=T</text>

      <!-- Labels on Graph -->
      <text x="215" y="78" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">Converging (H→D←T)</text>
      <text x="215" y="268" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">Diverging (Y←D→B)</text>

      <line x1="405" y1="20" x2="405" y2="295" stroke="#cbd5e1" stroke-dasharray="5,4"/>

      <!-- Right: 3 Connections + Results -->
      <text x="610" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">2. Tiga Koneksi &amp; Perkembangan Peluang P(D=T)</text>

      <rect x="425" y="42" width="375" height="108" rx="8" fill="#ffffff" stroke="#94a3b8"/>
      <text x="438" y="62" font-size="11.5" font-weight="800" fill="#1e3a8a">• Linear (H → D → Y): <tspan font-weight="500" fill="#334155">H ⊥ Y | D (terputus jika D diketahui)</tspan></text>
      <text x="438" y="84" font-size="11.5" font-weight="800" fill="#15803d">• Diverging (Y ← D → B): <tspan font-weight="500" fill="#334155">Y ⊥ B | D ⇒ P(Y,B|D) = P(Y|D)·P(B|D)</tspan></text>
      <text x="438" y="106" font-size="11.5" font-weight="800" fill="#b91c1c">• Converging (H → D ← T): <tspan font-weight="500" fill="#334155">H &amp; T jadi dependen jika D/Y/B diamati</tspan></text>
      <text x="438" y="132" font-size="10.8" font-weight="700" fill="#b45309">Inilah alasan kenapa P(Y,B|D) boleh langsung dikalikan!</text>

      <!-- Progression bars -->
      <g transform="translate(425,164)">
        <text x="0" y="14" font-size="11.5" font-weight="700" fill="#475569">Prior P(D=T): <tspan fill="#0f172a">40.65%</tspan></text>
        <rect x="0" y="20" width="375" height="16" rx="4" fill="#e2e8f0"/>
        <rect x="0" y="20" width="152" height="16" rx="4" fill="#64748b"/>

        <text x="0" y="56" font-size="11.5" font-weight="700" fill="#15803d">Diagnostic P(D=T | Y=T, B=T): <tspan fill="#14532d">93.95%</tspan> (gejala dari bawah)</text>
        <rect x="0" y="62" width="375" height="16" rx="4" fill="#e2e8f0"/>
        <rect x="0" y="62" width="352" height="16" rx="4" fill="#16a34a"/>

        <text x="0" y="98" font-size="11.5" font-weight="700" fill="#1d4ed8">Mixed P(D=T | H=T, Y=T, B=T): <tspan fill="#1e3a8a">98.35%</tspan> (sebab atas + gejala bawah!)</text>
        <rect x="0" y="104" width="375" height="16" rx="4" fill="#e2e8f0"/>
        <rect x="0" y="104" width="369" height="16" rx="4" fill="#2563eb"/>
      </g>
    </svg>`
  },

  // ======================== SOAL 7: DECISION TREE ID3 ========================
  "7_c": {
    caption: "Diagram Pohon Keputusan ID3 Lengkap (Root = Cuaca, IG = 0.2657) dengan Seluruh Cabang & Daun Murni (H = 0)",
    svg: `<svg viewBox="0 0 820 335" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <defs>
        <marker id="arr-dt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#475569"/>
        </marker>
      </defs>
      <rect width="820" height="335" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="410" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">POHON KEPUTUSAN ID3 LENGKAP (H(S) = 0.9544 bits · 8 Data Latih)</text>

      <!-- ROOT: CUACA -->
      <rect x="315" y="42" width="190" height="48" rx="10" fill="#b45309" stroke="#92400e" stroke-width="2.5"/>
      <text x="410" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">CUACA (ROOT)</text>
      <text x="410" y="81" text-anchor="middle" font-size="10.5" font-weight="600" fill="#fde68a">IG = 0.2657 (Tertinggi)</text>

      <!-- Root Branches -->
      <line x1="355" y1="90" x2="180" y2="152" stroke="#475569" stroke-width="2.2" marker-end="url(#arr-dt)"/>
      <line x1="410" y1="90" x2="410" y2="152" stroke="#475569" stroke-width="2.2" marker-end="url(#arr-dt)"/>
      <line x1="465" y1="90" x2="640" y2="152" stroke="#475569" stroke-width="2.2" marker-end="url(#arr-dt)"/>

      <rect x="218" y="108" width="60" height="20" rx="10" fill="#fef3c7" stroke="#d97706"/>
      <text x="248" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Cerah</text>

      <rect x="372" y="108" width="76" height="20" rx="10" fill="#dcfce7" stroke="#16a34a"/>
      <text x="410" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Mendung</text>

      <rect x="542" y="108" width="60" height="20" rx="10" fill="#ede9fe" stroke="#7c3aed"/>
      <text x="572" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">Hujan</text>

      <!-- LEVEL 2 NODES -->
      <!-- Left: KELEMBABAN -->
      <rect x="85" y="156" width="185" height="46" rx="8" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2"/>
      <text x="177" y="177" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">KELEMBABAN</text>
      <text x="177" y="193" text-anchor="middle" font-size="10" fill="#bfdbfe">H=0.9183 → IG=0.9183</text>

      <!-- Center: MENDUNG LEAF -->
      <rect x="342" y="156" width="136" height="46" rx="23" fill="#166534" stroke="#14532d" stroke-width="2.5"/>
      <text x="410" y="177" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">PANEN = YA</text>
      <text x="410" y="193" text-anchor="middle" font-size="10" fill="#bbf7d0">(2 Ya, 0 Tdk · H=0)</text>

      <!-- Right: ANGIN -->
      <rect x="550" y="156" width="185" height="46" rx="8" fill="#6d28d9" stroke="#5b21b6" stroke-width="2"/>
      <text x="642" y="177" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">ANGIN</text>
      <text x="642" y="193" text-anchor="middle" font-size="10" fill="#ddd6fe">H=0.9183 → IG=0.9183</text>

      <!-- LEVEL 3 BRANCHES -->
      <!-- From Kelembaban -->
      <line x1="145" y1="202" x2="105" y2="255" stroke="#475569" stroke-width="2" marker-end="url(#arr-dt)"/>
      <line x1="210" y1="202" x2="255" y2="255" stroke="#475569" stroke-width="2" marker-end="url(#arr-dt)"/>
      <text x="95" y="236" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">Tinggi</text>
      <text x="262" y="236" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">Normal</text>

      <rect x="42" y="258" width="120" height="44" rx="22" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <text x="102" y="279" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">TIDAK</text>
      <text x="102" y="294" text-anchor="middle" font-size="9.5" fill="#fecaca">(0 Ya, 2 Tdk)</text>

      <rect x="195" y="258" width="120" height="44" rx="22" fill="#166534" stroke="#14532d" stroke-width="2"/>
      <text x="255" y="279" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">YA</text>
      <text x="255" y="294" text-anchor="middle" font-size="9.5" fill="#bbf7d0">(1 Ya, 0 Tdk)</text>

      <!-- From Angin -->
      <line x1="610" y1="202" x2="565" y2="255" stroke="#475569" stroke-width="2" marker-end="url(#arr-dt)"/>
      <line x1="675" y1="202" x2="720" y2="255" stroke="#475569" stroke-width="2" marker-end="url(#arr-dt)"/>
      <text x="556" y="236" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">Lemah</text>
      <text x="728" y="236" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">Kuat</text>

      <rect x="502" y="258" width="120" height="44" rx="22" fill="#166534" stroke="#14532d" stroke-width="2"/>
      <text x="562" y="279" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">YA</text>
      <text x="562" y="294" text-anchor="middle" font-size="9.5" fill="#bbf7d0">(2 Ya, 0 Tdk)</text>

      <rect x="658" y="258" width="120" height="44" rx="22" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <text x="718" y="279" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">TIDAK</text>
      <text x="718" y="294" text-anchor="middle" font-size="9.5" fill="#fecaca">(0 Ya, 1 Tdk)</text>

      <text x="410" y="324" text-anchor="middle" font-size="10.8" font-weight="600" fill="#475569">5 Daun Murni (H = 0) ⇒ menghasilkan tepat 5 IF–THEN Rules yang 100% konsisten dengan seluruh data latih!</text>
    </svg>`
  },

  // ======================== SOAL 8: NN FORWARD PROPAGATION MLP 2-2-1 ========================
  "8_b": {
    caption: "Diagram Arsitektur MLP 2–2–1 Forward Propagation (Aktivasi Sigmoid): Bobot, Bias, Aktivasi Hidden & Prediksi Output",
    svg: `<svg viewBox="0 0 820 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <defs>
        <marker id="arr-nn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#2563eb"/>
        </marker>
        <marker id="arr-nno" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#ea580c"/>
        </marker>
      </defs>
      <rect width="820" height="310" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="410" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">FORWARD PROPAGATION: MLP 2–2–1 (INPUT → HIDDEN → OUTPUT → LOSS MSE)</text>

      <!-- Layer headers -->
      <text x="105" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Input Layer</text>
      <text x="365" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">Hidden Layer (Sigmoid)</text>
      <text x="615" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">Output Layer</text>

      <!-- Edges Input -> Hidden -->
      <line x1="142" y1="102" x2="316" y2="96" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-nn)"/>
      <line x1="142" y1="226" x2="320" y2="115" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr-nn)"/>
      <line x1="142" y1="115" x2="320" y2="215" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr-nn)"/>
      <line x1="142" y1="226" x2="316" y2="232" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-nn)"/>

      <!-- Weight labels Input->Hidden -->
      <rect x="205" y="76" width="54" height="18" rx="4" fill="#ffffff" stroke="#93c5fd"/>
      <text x="232" y="89" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">w = 0.5</text>

      <rect x="172" y="132" width="60" height="18" rx="4" fill="#ffffff" stroke="#93c5fd"/>
      <text x="202" y="145" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">w = −0.3</text>

      <rect x="242" y="130" width="60" height="18" rx="4" fill="#ffffff" stroke="#93c5fd"/>
      <text x="272" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">w = −0.4</text>

      <rect x="205" y="236" width="54" height="18" rx="4" fill="#ffffff" stroke="#93c5fd"/>
      <text x="232" y="249" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">w = 0.8</text>

      <!-- Edges Hidden -> Output -->
      <line x1="414" y1="108" x2="564" y2="152" stroke="#ea580c" stroke-width="2.5" marker-end="url(#arr-nno)"/>
      <line x1="414" y1="220" x2="564" y2="176" stroke="#ea580c" stroke-width="2.5" marker-end="url(#arr-nno)"/>

      <rect x="462" y="106" width="58" height="18" rx="4" fill="#fff7ed" stroke="#fdba74"/>
      <text x="491" y="119" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">w = 1.2</text>
      <rect x="462" y="202" width="60" height="18" rx="4" fill="#fff7ed" stroke="#fdba74"/>
      <text x="492" y="215" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">w = −0.8</text>

      <!-- Input Nodes -->
      <circle cx="105" cy="105" r="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2.8"/>
      <text x="105" y="101" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">x1</text>
      <text x="105" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">2.0</text>

      <circle cx="105" cy="225" r="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2.8"/>
      <text x="105" y="221" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">x2</text>
      <text x="105" y="240" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1.0</text>

      <!-- Hidden Nodes -->
      <circle cx="365" cy="102" r="46" fill="#dcfce7" stroke="#16a34a" stroke-width="2.8"/>
      <text x="365" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#14532d">h1 (b=+0.2)</text>
      <text x="365" y="106" text-anchor="middle" font-size="11" fill="#166534">z = 0.80</text>
      <text x="365" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">a = 0.6900</text>

      <circle cx="365" cy="228" r="46" fill="#dcfce7" stroke="#16a34a" stroke-width="2.8"/>
      <text x="365" y="214" text-anchor="middle" font-size="13" font-weight="800" fill="#14532d">h2 (b=−0.1)</text>
      <text x="365" y="232" text-anchor="middle" font-size="11" fill="#166534">z = 0.10</text>
      <text x="365" y="250" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">a = 0.5250</text>

      <!-- Output Node -->
      <circle cx="615" cy="164" r="48" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/>
      <text x="615" y="149" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">y (b=+0.3)</text>
      <text x="615" y="167" text-anchor="middle" font-size="11" fill="#c2410c">z = 0.7080</text>
      <text x="615" y="186" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">y = 0.6700</text>

      <!-- Loss Box -->
      <line x1="664" y1="164" x2="692" y2="164" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr-nno)"/>
      <rect x="696" y="114" width="108" height="100" rx="9" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
      <text x="750" y="138" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">MSE Loss</text>
      <text x="750" y="158" text-anchor="middle" font-size="10.5" fill="#7f1d1d">t = 0.90</text>
      <text x="750" y="176" text-anchor="middle" font-size="10.5" fill="#7f1d1d">½(y − t)²</text>
      <text x="750" y="198" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">0.02645</text>

      <text x="410" y="294" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Aliran selalu dari KIRI → KANAN: hitung z = Σ(w·x) + b, lalu masukkan ke fungsi aktivasi Sigmoid σ(z) = 1 / (1 + e⁻ᶻ).</text>
    </svg>`
  },

  // ======================== SOAL 9: NN BACKPROPAGATION + CHAIN RULE ========================
  "9_b": {
    caption: "Diagram Aliran Gradien Mundur (Backpropagation Chain Rule) & Update Bobot Gradient Descent (η = 0.1)",
    svg: `<svg viewBox="0 0 820 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <defs>
        <marker id="arr-bp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#dc2626"/>
        </marker>
      </defs>
      <rect width="820" height="300" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="410" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">BACKPROPAGATION: ALIRAN GRADIEN DARI KANAN → KIRI (CHAIN RULE)</text>

      <!-- Left Hidden Nodes -->
      <circle cx="95" cy="105" r="38" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="95" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">ah1</text>
      <text x="95" y="121" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">0.80</text>

      <circle cx="95" cy="225" r="38" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="95" y="222" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">ah2</text>
      <text x="95" y="241" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">0.50</text>

      <!-- Output Node -->
      <circle cx="445" cy="165" r="52" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>
      <text x="445" y="147" text-anchor="middle" font-size="12.5" font-weight="800" fill="#991b1b">Output y = 0.731</text>
      <text x="445" y="165" text-anchor="middle" font-size="11" fill="#7f1d1d">Target t = 0.90</text>
      <text x="445" y="185" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">δo = −0.03323</text>

      <!-- Loss Box Right -->
      <rect x="595" y="110" width="202" height="110" rx="10" fill="#991b1b"/>
      <text x="696" y="134" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">1. Hitung Error &amp; δo</text>
      <text x="696" y="154" text-anchor="middle" font-size="11" font-family="Consolas, monospace" fill="#fecaca">(y − t) = −0.169</text>
      <text x="696" y="172" text-anchor="middle" font-size="11" font-family="Consolas, monospace" fill="#fecaca">y(1−y) = 0.19664</text>
      <text x="696" y="192" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fde68a">δo = −0.03323</text>
      <text x="696" y="210" text-anchor="middle" font-size="10" fill="#fecaca">bo: 0.5 → 0.50332 (NAIK)</text>

      <!-- Backward Red Arrows -->
      <line x1="595" y1="165" x2="502" y2="165" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-bp)"/>
      <line x1="392" y1="150" x2="140" y2="108" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-bp)"/>
      <line x1="392" y1="180" x2="140" y2="222" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-bp)"/>

      <!-- Weight Update Cards on Arrows -->
      <rect x="165" y="54" width="215" height="58" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
      <text x="272" y="73" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">∂L/∂wh1,o = δo·ah1 = −0.02659</text>
      <text x="272" y="91" text-anchor="middle" font-size="11" font-family="Consolas, monospace" fill="#0f172a">2.0 − 0.1(−0.02659)</text>
      <text x="272" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">wh1,o_new = 2.00266 ↑</text>

      <rect x="165" y="214" width="215" height="58" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
      <text x="272" y="233" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">∂L/∂wh2,o = δo·ah2 = −0.01662</text>
      <text x="272" y="251" text-anchor="middle" font-size="11" font-family="Consolas, monospace" fill="#0f172a">−1.5 − 0.1(−0.01662)</text>
      <text x="272" y="266" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">wh2,o_new = −1.49834 ↑</text>

      <text x="410" y="290" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Karena y (0.731) &lt; t (0.90), gradien negatif → rumus w_new = w − η·grad membuat SEMUA bobot NAIK mendekati target!</text>
    </svg>`
  },

  // ======================== SOAL 10B: DISKRIMINATIF VS GENERATIF ========================
  "10_b": {
    caption: "Ilustrasi Kunci (Bocoran Kating!): Model Diskriminatif P(Y|X) [Garis Pemisah] vs Model Generatif P(X,Y) [Distribusi Kelas]",
    svg: `<svg viewBox="0 0 820 265" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <rect width="820" height="265" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>

      <!-- Left Panel: Discriminative -->
      <rect x="18" y="18" width="382" height="229" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
      <text x="209" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">MODEL DISKRIMINATIF: P(Y | X)</text>
      <text x="209" y="59" text-anchor="middle" font-size="10.8" fill="#475569">Fokus mencari GARIS PEMISAH (Decision Boundary)</text>

      <!-- Axes Left -->
      <line x1="48" y1="205" x2="375" y2="205" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="48" y1="74" x2="48" y2="205" stroke="#94a3b8" stroke-width="1.5"/>
      <!-- Shaded regions -->
      <polygon points="49,75 245,75 170,204 49,204" fill="#dbeafe" opacity="0.45"/>
      <polygon points="245,75 374,75 374,204 170,204" fill="#fee2e2" opacity="0.45"/>
      <!-- Decision Boundary -->
      <line x1="245" y1="74" x2="170" y2="205" stroke="#0f172a" stroke-width="3" stroke-dasharray="6,4"/>
      <rect x="160" y="128" width="118" height="20" rx="4" fill="#0f172a"/>
      <text x="219" y="142" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Decision Boundary</text>
      <!-- Class A dots (blue) -->
      <circle cx="95" cy="110" r="6" fill="#2563eb"/><circle cx="135" cy="98" r="6" fill="#2563eb"/>
      <circle cx="115" cy="145" r="6" fill="#2563eb"/><circle cx="85" cy="168" r="6" fill="#2563eb"/>
      <circle cx="152" cy="120" r="6" fill="#2563eb"/>
      <!-- Class B dots (red) -->
      <circle cx="285" cy="115" r="6" fill="#dc2626"/><circle cx="325" cy="145" r="6" fill="#dc2626"/>
      <circle cx="268" cy="172" r="6" fill="#dc2626"/><circle cx="315" cy="182" r="6" fill="#dc2626"/>
      <circle cx="342" cy="108" r="6" fill="#dc2626"/>

      <text x="209" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Contoh: SVM, Logistic Reg, KNN, Decision Tree, MLP/CNN</text>
      <text x="209" y="240" text-anchor="middle" font-size="10" fill="#b91c1c">✗ Tidak bisa membuat sampel data baru</text>

      <!-- Right Panel: Generative -->
      <rect x="420" y="18" width="382" height="229" rx="10" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
      <text x="611" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">MODEL GENERATIF: P(X, Y)</text>
      <text x="611" y="59" text-anchor="middle" font-size="10.8" fill="#475569">Memodelkan DISTRIBUSI tiap kelas → bisa generate data!</text>

      <!-- Axes Right -->
      <line x1="450" y1="205" x2="777" y2="205" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="450" y1="74" x2="450" y2="205" stroke="#94a3b8" stroke-width="1.5"/>
      <!-- Gaussian Contours Class A -->
      <ellipse cx="525" cy="134" rx="58" ry="44" fill="#dbeafe" opacity="0.45" stroke="#2563eb" stroke-dasharray="4,3"/>
      <ellipse cx="525" cy="134" rx="34" ry="25" fill="#bfdbfe" opacity="0.6" stroke="#2563eb"/>
      <text x="525" y="84" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">P(X | Y=A)</text>
      <!-- Gaussian Contours Class B -->
      <ellipse cx="705" cy="148" rx="58" ry="44" fill="#fee2e2" opacity="0.45" stroke="#dc2626" stroke-dasharray="4,3"/>
      <ellipse cx="705" cy="148" rx="34" ry="25" fill="#fecaca" opacity="0.6" stroke="#dc2626"/>
      <text x="705" y="98" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">P(X | Y=B)</text>
      <!-- Dots + New Generated Star -->
      <circle cx="512" cy="128" r="5" fill="#2563eb"/><circle cx="538" cy="142" r="5" fill="#2563eb"/><circle cx="520" cy="150" r="5" fill="#2563eb"/>
      <circle cx="692" cy="140" r="5" fill="#dc2626"/><circle cx="718" cy="158" r="5" fill="#dc2626"/><circle cx="702" cy="162" r="5" fill="#dc2626"/>
      <text x="546" y="124" font-size="14" font-weight="800" fill="#15803d">★</text>
      <text x="598" y="122" font-size="9.5" font-weight="800" fill="#15803d">Sampel Baru!</text>

      <text x="611" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Contoh: Naive Bayes, Bayesian Net, GMM, HMM, VAE, GAN</text>
      <text x="611" y="240" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">✓ Bisa men-generate (sampling) data sintetis baru!</text>
    </svg>`
  },

  // ======================== SOAL 10C: UNDERFITTING VS OVERFITTING CURVE ========================
  "10_c": {
    caption: "Grafik Generalization: Underfitting (High Bias) vs Sweet Spot vs Overfitting (High Variance)",
    svg: `<svg viewBox="0 0 820 225" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, Arial, sans-serif">
      <rect width="820" height="225" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="410" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">KURVA ERROR TRAINING VS VALIDATION (UNDERFITTING · OPTIMAL · OVERFITTING)</text>

      <!-- Zones -->
      <rect x="75" y="42" width="195" height="145" fill="#fef3c7" opacity="0.4"/>
      <rect x="270" y="42" width="160" height="145" fill="#dcfce7" opacity="0.45"/>
      <rect x="430" y="42" width="335" height="145" fill="#fee2e2" opacity="0.4"/>

      <!-- Axes -->
      <line x1="75" y1="187" x2="768" y2="187" stroke="#334155" stroke-width="2"/>
      <line x1="75" y1="42" x2="75" y2="187" stroke="#334155" stroke-width="2"/>
      <text x="420" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Kompleksitas Model / Jumlah Epoch →</text>
      <text x="38" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90,38,115)">Error / Loss</text>

      <!-- Optimal dashed line -->
      <line x1="350" y1="42" x2="350" y2="187" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,4"/>

      <!-- Training Error Curve (keeps dropping) -->
      <path d="M 90 66 Q 220 140 350 156 T 750 176" fill="none" stroke="#2563eb" stroke-width="3"/>
      <!-- Validation Error Curve (U-shape) -->
      <path d="M 90 58 Q 220 125 350 132 T 750 64" fill="none" stroke="#dc2626" stroke-width="3"/>

      <!-- Zone Titles -->
      <text x="172" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">UNDERFITTING (High Bias)</text>
      <text x="172" y="72" text-anchor="middle" font-size="9.5" fill="#92400e">Train &amp; Val Error TINGGI</text>

      <text x="350" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">OPTIMAL ✓</text>
      <text x="350" y="72" text-anchor="middle" font-size="9.5" fill="#166534">(Sweet Spot)</text>

      <text x="595" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">OVERFITTING (High Variance)</text>
      <text x="595" y="72" text-anchor="middle" font-size="9.5" fill="#991b1b">Train Error RENDAH, Val Error NAIK!</text>

      <!-- Curve Legend -->
      <text x="640" y="102" font-size="11" font-weight="800" fill="#dc2626">━━ Validation Error</text>
      <text x="640" y="166" font-size="11" font-weight="800" fill="#2563eb">━━ Training Error</text>
    </svg>`
  }
};
