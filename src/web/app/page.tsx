import { AgentsLoader } from "./agents-loader";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50 p-6">
      <header className="mb-8 border-b border-cyan-500/20 pb-6">
        <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
          U-for-Us Mesh Control
        </h1>
        <p className="text-gray-400">
          Multi-Agent System Orchestration Platform
        </p>
      </header>

      <div className="max-w-6xl mx-auto">
        <AgentsLoader />

        <section className="mt-8 rounded border border-purple-500/40 bg-purple-900/10 px-6 py-4">
          <h2 className="text-lg font-semibold text-purple-300 mb-3">Core Invariant</h2>
          <p className="text-gray-300 italic">
            "I Love Us for Us for All"
          </p>
          <p className="text-sm text-gray-400 mt-2">
            All agents and coordinators preserve this invariant through truth-aligned, 
            peace-preserving, healing-aware, and prosperity-regenerative operations.
          </p>
        </section>

        <section className="mt-6 rounded border border-blue-500/40 bg-blue-900/10 px-6 py-4">
          <h2 className="text-lg font-semibold text-blue-300 mb-3">Operational Modes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-300">
            <div>• Co-evolutionary Dialogue</div>
            <div>• Audit-Intensive</div>
            <div>• Fabrication-Support</div>
            <div>• Grant-Narrative</div>
            <div>• Prosperity-Regenerative</div>
            <div>• Explanation</div>
          </div>
        </section>

        <footer className="mt-8 text-center text-xs text-gray-500">
          <p>U-for-Us Multi-Agent Mesh v1.0.0 | Conductor Online | All Knights Active</p>
        </footer>
      </div>
    </main>
  );
}
