"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CircuitDemo {
  id: string;
  label: string;
  qubits: number;
  summary: string;
  command: string;
  inputQasm: string;
  outputQasm: string;
  tCount: number;
  tDepth: string;
  cnots: number;
  unitaryError: string;
  compileMs: string;
}

const DEMOS: CircuitDemo[] = [
  {
    id: "heisenberg_3q",
    label: "Heisenberg (3q)",
    qubits: 3,
    summary: "Applies exact 3-CNOT XX+YY+ZZ rewrites and inverse cancellation before Clifford+T synthesis.",
    command: "qsynx compile bench/circuits/heisenberg_3q.qasm --eps 1e-3 -o out.qasm",
    inputQasm: `OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
h q[0];
h q[1];
cx q[0],q[1];
rz(0.4) q[1];
cx q[0],q[1];
h q[0];
rx(pi/2) q[0];
h q[1];
rx(pi/2) q[1];
cx q[0],q[1];
rz(0.4) q[1];
cx q[0],q[1];
rx(-pi/2) q[0];`,
    outputQasm: `OPENQASM 3.0;
include "stdgates.inc";
qubit[3] q;
h q[1];
h q[0];
cx q[1], q[0];
z q[0];
h q[0];
t q[0];
tdg q[1];
x q[2];
h q[2];
tdg q[2];
h q[0];
t q[0];
h q[1];`,
    tCount: 824,
    tDepth: "550",
    cnots: 18,
    unitaryError: "2.43e-4",
    compileMs: "42.9 ms",
  },
  {
    id: "ising_3q",
    label: "Ising (3q)",
    qubits: 3,
    summary: "Synthesizes continuous Rz/Rx rotations with angle-conjugation memoization (18 cache hits of 20 Rz).",
    command: "qsynx compile bench/circuits/ising_3q.qasm --eps 1e-3 -o out.qasm",
    inputQasm: `OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
cx q[0],q[1];
rz(-0.5) q[1];
cx q[0],q[1];
rx(-0.35) q[0];
cx q[1],q[2];
rz(-0.5) q[2];
cx q[1],q[2];
rx(-0.35) q[1];
cx q[0],q[1];
rz(-0.5) q[1];
cx q[0],q[1];
rx(-0.35) q[0];
rx(-0.35) q[2];`,
    outputQasm: `OPENQASM 3.0;
include "stdgates.inc";
qubit[3] q;
cx q[0], q[1];
y q[1];
h q[1];
tdg q[1];
h q[1];
tdg q[1];
sdg q[1];
h q[1];
tdg q[1];
sdg q[1];
h q[1];
tdg q[1];
h q[1];`,
    tCount: 920,
    tDepth: "552",
    cnots: 16,
    unitaryError: "2.48e-4",
    compileMs: "32.9 ms",
  },
  {
    id: "qpe_10q",
    label: "QPE (10q)",
    qubits: 10,
    summary: "Reduces Rz count from 135 to 99 and cuts T-depth from 1,165 down to 507 via commutation scheduling.",
    command: "qsynx compile bench/circuits/qpe_10q.qasm --eps 1e-3 -o out.qasm",
    inputQasm: `OPENQASM 2.0;
include "qelib1.inc";
qreg q[10];
h q[0];
h q[1];
h q[2];
h q[3];
h q[4];
h q[5];
h q[6];
h q[7];
h q[8];
x q[9];
rz(-1.346835131763593) q[9];
cx q[9],q[0];
rz(1.346835131763593) q[0];`,
    outputQasm: `OPENQASM 3.0;
include "stdgates.inc";
qubit[10] q;
x q[9];
h q[0];
cx q[9], q[0];
h q[1];
cx q[9], q[1];
h q[3];
cx q[9], q[3];
h q[4];
cx q[9], q[4];
z q[5];
h q[5];
cx q[9], q[5];
y q[0];`,
    tCount: 2609,
    tDepth: "507",
    cnots: 90,
    unitaryError: "1.35e-4",
    compileMs: "306.9 ms",
  },
];

export default function QSynxPlayground() {
  const [selectedId, setSelectedId] = useState<string>(DEMOS[0].id);
  const demo = DEMOS.find((d) => d.id === selectedId) ?? DEMOS[0];

  return (
    <div className="bg-white rounded-3xl border border-[#E4E8DA] p-6 sm:p-10 lg:p-12 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-4xl font-display font-light text-[#0D0F0C] mb-3">
            Try QSynx: Circuit Compilation Preview
          </h2>
          <p className="text-base text-[#4A4F44] leading-relaxed">
            Inspect verified <code className="font-mono text-xs text-[#0D0F0C]">qsynx compile</code> &amp; <code className="font-mono text-xs text-[#0D0F0C]">qsynx verify</code> outputs at <code className="font-mono text-xs text-[#0D0F0C]">eps = 1e-3</code>, no sign-in required.
          </p>
        </div>

        <a
          href="https://github.com/quantalabss/qsynx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D9F94C] text-[#0D0F0C] font-mono text-xs uppercase tracking-widest font-medium hover:bg-[#0D0F0C] hover:text-[#D9F94C] transition-colors shrink-0 self-start lg:self-auto"
        >
          <span>Run Locally (GitHub)</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Circuit Selector Pills */}
      <div className="flex flex-wrap items-center gap-2.5 mb-6">
        {DEMOS.map((item) => {
          const active = item.id === demo.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                active
                  ? "bg-[#D9F94C] text-[#0D0F0C] border-[#D9F94C] font-semibold"
                  : "bg-white text-[#4A4F44] border-[#E4E8DA] hover:border-[#0D0F0C] hover:text-[#0D0F0C]"
              }`}
            >
              <Play className="w-3 h-3 fill-current" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={demo.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          {/* Command & Summary */}
          <div className="rounded-2xl bg-[#F6F8F0] border border-[#E4E8DA] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="font-mono text-xs text-[#0D0F0C] overflow-x-auto">
              <span className="text-[#4E6300] font-bold mr-2">$</span>
              {demo.command}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#4E6300] font-semibold shrink-0">
              <CheckCircle2 className="w-4 h-4" />
              Exact Unitary Verified
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#4A4F44] leading-relaxed">
            {demo.summary}
          </p>

          {/* Side-by-Side QASM Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#E4E8DA] bg-white overflow-hidden min-w-0">
              <div className="px-5 py-3 border-b border-[#E4E8DA] flex items-center justify-between text-xs font-mono text-[#5E6457]">
                <span>Input (OpenQASM 2.0)</span>
                <span>{demo.qubits} qubits</span>
              </div>
              <pre className="p-5 font-mono text-xs leading-relaxed text-[#0D0F0C] overflow-x-auto">
                {demo.inputQasm}
              </pre>
            </div>

            <div className="rounded-2xl border border-[#E4E8DA] bg-[#F6F8F0]/60 overflow-hidden min-w-0">
              <div className="px-5 py-3 border-b border-[#E4E8DA] flex items-center justify-between text-xs font-mono text-[#4E6300] font-semibold">
                <span>Compiled Clifford+T (OpenQASM 3.0)</span>
                <span>truncated preview</span>
              </div>
              <pre className="p-5 font-mono text-xs leading-relaxed text-[#0D0F0C] overflow-x-auto">
                {demo.outputQasm}
              </pre>
            </div>
          </div>

          {/* Verified Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
            <div className="rounded-2xl border border-[#E4E8DA] bg-white p-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#5E6457]">T-Count</div>
              <div className="text-xl font-display font-normal text-[#0D0F0C] mt-1">{demo.tCount}</div>
            </div>
            <div className="rounded-2xl border border-[#E4E8DA] bg-white p-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#5E6457]">T-Depth</div>
              <div className="text-xl font-display font-normal text-[#0D0F0C] mt-1">{demo.tDepth}</div>
            </div>
            <div className="rounded-2xl border border-[#E4E8DA] bg-white p-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#5E6457]">CNOTs</div>
              <div className="text-xl font-display font-normal text-[#0D0F0C] mt-1">{demo.cnots}</div>
            </div>
            <div className="rounded-2xl border border-[#E4E8DA] bg-white p-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#5E6457]">Unitary Error</div>
              <div className="text-xl font-display font-normal text-[#4E6300] mt-1">{demo.unitaryError}</div>
            </div>
            <div className="rounded-2xl border border-[#E4E8DA] bg-white p-4 col-span-2 sm:col-span-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#5E6457]">Compile Time</div>
              <div className="text-xl font-display font-normal text-[#0D0F0C] mt-1">{demo.compileMs}</div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
