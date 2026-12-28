# Quantum Computing Ecosystem Map & Strategic Paths (Dec 2026)

Internal reference for QuantaLabs long-term quantum computing strategy.

---

## 1. The Quantum Computing Ecosystem by Category

### Category A: Hardware Builders (Physical Chips / QPUs)
Requires $100M-$1B+ in labs, cryostats, lasers, or fabs.
- **Superconducting:** IBM Quantum, Google Quantum AI, Rigetti, IQM (Finland), Oxford Quantum Circuits (OQC), Alice & Bob (cat qubits), Nord Quantique (bosonic cavities), Seeqc, D-Wave (quantum annealing).
- **Trapped-Ion:** IonQ, Quantinuum (Honeywell + Cambridge Quantum), Oxford Ionics, Universal Quantum, AQT.
- **Neutral Atoms:** QuEra, Pasqal, Atom Computing, Infleqtion, Planqc.
- **Photonic:** PsiQuantum ($1B+ raised), Xanadu (also builds PennyLane), Orca Computing, Quandela.
- **Silicon Spin / Diamond / Topological:** Diraq, Silicon Quantum Computing, Quantum Motion, Microsoft Azure Quantum (Majorana / topological).

### Category B: Quantum Error Correction (QEC) & Control Infrastructure
Making noisy hardware reliable enough to run large fault-tolerant programs.
- **QEC Stack & Decoders:** Riverlane (Deltaflow, Ambiguity Clustering), Iceberg Quantum (qLDPC / co-compilation), IBM (Relay-BP on Gross Code).
- **Noise Suppression & Control:** Q-CTRL (Fire Opal / Boulder Opal), QEDMA, Quantum Machines (control hardware + software).

### Category C: Compilers, Middleware & Developer Platforms
Translating code and managing jobs across different QPUs.
- **Compilers / Modeling:** Classiq, Quantinuum (TKET / TKET2), Horizon Quantum Computing, Agnostiq (Covalent), Strangeworks, qBraid, BlueQubit.
- **Cloud Platforms:** AWS Braket, Microsoft Azure Quantum, NVIDIA CUDA-Q / cuQuantum (GPU simulation).

### Category D: Positive-Impact Applications (Chemistry, Drug Discovery, Materials, Optimization)
Using quantum and quantum-inspired algorithms to solve real-world scientific and industrial problems.
- **Materials & Chemistry (Batteries, Catalysts, Solar):** Phasecraft (UK), QSimulate, Algorithmiq (Finland), HQS Quantum Simulations (Germany).
- **Drug Discovery & Biology:** Menten AI (protein design), ProteinQure, Kipu Quantum.
- **Quantum-Inspired AI & Optimization (Runs on Classical GPUs Today):** Multiverse Computing (Spain, tensor-network LLM compression), SandboxAQ (AI + quantum simulation + PQC), Terra Quantum, 1QBit.

### Category E: Quantum Cryptography & PQC
- **QKD / QRNG Hardware:** ID Quantique, Toshiba, QuintessenceLabs, QNu Labs (India), QIRIS (India, quantum comms & sensing).
- **PQC Software:** QuantaLabs / QuantaCipher, PQShield, CryptoNext.

---

## 2. Four Realistic Software-First Paths for QuantaLabs

1. **Path 1: QEC / Real-Time Decoding (Long-Term $1B Infrastructure Bet)**
   - Build faster, realistic-noise / leakage-aware decoders (e.g., qLDPC decoding in Rust) using Stim + open benchmarks.
   - Directly enables positive-impact chemistry/drug discovery (which cannot run without fault-tolerant logical qubits).
2. **Path 2: Quantum-Inspired / Tensor-Network Simulation & AI (Positive Impact + Revenue Today)**
   - Use tensor networks (MPS/PEPS) on classical GPUs for materials, chemistry, or AI compression without waiting for 1,000-logical-qubit hardware.
3. **Path 3: Chemistry / Materials Algorithm Co-Design (Phasecraft Style)**
   - Shrink quantum circuit depth 10x-100x for concrete battery/catalyst/biology workloads in partnership with academic labs (IIT Madras, IISc).
4. **Path 4: `qsynx` Compiler Wedge**
   - Keep `qsynx` private until adding either Rust ZX phase teleportation (beating PyZX T-count at Rust speed) or fault-tolerant surface-code/qLDPC resource estimation, then open-source cleanly.
