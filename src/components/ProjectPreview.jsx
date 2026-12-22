import {
  PhoneCall,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Flame,
  ScanEye,
  BarChart3,
  GraduationCap,
} from 'lucide-react';

const HEATMAP_LEVELS = [
  0, 1, 2, 1, 3, 2, 4, 2, 1, 0, 2, 3,
  1, 2, 4, 3, 2, 1, 3, 4, 2, 3, 1, 2,
  2, 3, 1, 4, 3, 2, 1, 2, 4, 3, 2, 1,
  0, 2, 3, 2, 4, 3, 2, 1, 3, 4, 3, 2,
  1, 3, 2, 1, 2, 4, 3, 2, 1, 2, 4, 3,
];

const HEATMAP_CLASS = [
  'bg-white/[0.04]',
  'bg-indigo-500/25',
  'bg-indigo-500/45',
  'bg-violet-400/70',
  'bg-sky-300/90',
];

const EQ_HEIGHTS = [10, 22, 14, 28, 18, 12, 26, 16, 22, 10, 20, 14];

const ML_MODELS = [
  { name: 'Language Classifier', metric: '94%', label: 'Accuracy', width: '94%', bar: 'from-indigo-400 to-sky-400' },
  { name: 'Pest Detection (CV)', metric: '91%', label: 'Accuracy', width: '91%', bar: 'from-violet-400 to-indigo-400' },
  { name: 'Sentiment Analysis', metric: '89%', label: 'F1-Score', width: '89%', bar: 'from-sky-400 to-emerald-400' },
  { name: 'Salary Prediction', metric: '0.89', label: 'R² Score', width: '89%', bar: 'from-emerald-400 to-teal-300' },
];

/**
 * Custom coded miniature UI artwork for each project card.
 * Avoids generic stock photos while illustrating each system's real architecture.
 */
export default function ProjectPreview({ type, compact = false }) {
  if (type === 'voice-ai') {
    return (
      <div className="relative h-full w-full min-h-[250px] overflow-hidden bg-[#08080f] p-5 sm:p-6 flex flex-col justify-between">
        {/* Ambient radial highlight */}
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-10 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-indigo-500/[0.06] to-transparent"
        />

        {/* Top bar */}
        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 px-2.5 py-1 font-mono text-[10.5px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            WebSocket Live
          </span>
          <span className="font-mono text-[10.5px] text-zinc-400">
            perceived &lt; 1.0s
          </span>
        </div>

        {/* Pipeline flow diagram */}
        <div className="relative my-5 space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { step: '01', name: 'Twilio', sub: 'Media WS' },
              { step: '02', name: 'Deepgram', sub: 'STT Stream' },
              { step: '03', name: 'Gemini', sub: 'Groq Failover' },
              { step: '04', name: 'ElevenLabs', sub: 'TTS Audio' },
            ].map((node, i) => (
              <div
                key={node.step}
                className="relative rounded-xl bg-white/[0.035] border border-white/[0.08] p-2.5 text-left"
              >
                <span className="font-mono text-[9px] text-indigo-300/80">{node.step}</span>
                <p className="text-[11.5px] font-semibold text-zinc-100 mt-0.5 truncate">
                  {node.name}
                </p>
                <p className="text-[10px] text-zinc-500 truncate">{node.sub}</p>
                {i < 3 && (
                  <ArrowRight className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-zinc-600 z-10" />
                )}
              </div>
            ))}
          </div>

          {/* Audio waveform strip */}
          <div className="rounded-xl bg-black/40 border border-white/[0.07] px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
                <PhoneCall className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[11px] font-medium text-zinc-200">Active Agent Session</p>
                <p className="font-mono text-[9.5px] text-zinc-500">Pipecat · Sliding Context</p>
              </div>
            </div>
            <div className="flex items-center gap-[3px] h-7">
              {EQ_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}px`, animationDelay: `${i * 0.09}s` }}
                  className="w-[3px] rounded-full bg-gradient-to-t from-indigo-500 via-violet-400 to-sky-300 animate-eq-bar"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom safety bar */}
        <div className="relative flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.06] font-mono text-[10px] text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Supabase RLS + Partial Unique Index
          </span>
          <span className="text-zinc-500">73 Pytest passed</span>
        </div>
      </div>
    );
  }

  if (type === 'dsa-tracker') {
    return (
      <div className="relative h-full w-full min-h-[250px] overflow-hidden bg-[#08080f] p-5 sm:p-6 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute -bottom-12 -left-10 h-52 w-52 rounded-full bg-sky-500/18 blur-3xl"
        />

        {/* Top header */}
        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 px-2.5 py-1 font-mono text-[10.5px] text-sky-300">
            <Flame className="h-3 w-3" />
            365-Day Sync
          </span>
          <span className="font-mono text-[10.5px] text-zinc-400">
            250 Problems · 17 Topics
          </span>
        </div>

        {/* Heatmap grid */}
        <div className="relative my-5 rounded-xl bg-black/40 border border-white/[0.07] p-3.5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="font-mono text-[10px] text-zinc-400">Multi-Platform Activity</span>
            <span className="font-mono text-[9.5px] text-zinc-500">LC · GFG · CF</span>
          </div>
          <div className="grid grid-cols-12 gap-1.5">
            {HEATMAP_LEVELS.map((lvl, idx) => (
              <span
                key={idx}
                className={`aspect-square rounded-[4px] ${HEATMAP_CLASS[lvl]}`}
              />
            ))}
          </div>
        </div>

        {/* Gemini AI Intelligence card */}
        <div className="relative rounded-xl bg-indigo-500/[0.08] border border-indigo-400/20 p-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-zinc-100 truncate">
                AI DSA Intelligence
              </p>
              <p className="text-[10px] text-zinc-400 truncate">
                Topic scoring (0–100) · 7-day study plan
              </p>
            </div>
          </div>
          <span className="shrink-0 font-mono text-[10px] text-indigo-300 bg-black/30 px-2 py-0.5 rounded border border-indigo-400/20">
            Gemini API
          </span>
        </div>
      </div>
    );
  }

  if (type === 'ai-detector') {
    return (
      <div className={`relative w-full overflow-hidden bg-[#08080f] p-5 flex flex-col justify-between ${compact ? 'h-48' : 'h-full min-h-[220px]'}`}>
        <div
          aria-hidden="true"
          className="absolute -top-10 right-0 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl"
        />

        {/* Mode tabs */}
        <div className="relative flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 rounded-lg bg-white/[0.03] border border-white/[0.07] p-0.5 font-mono text-[10px]">
            <span className="rounded-md bg-violet-500/20 text-violet-200 px-2 py-0.5">Image</span>
            <span className="text-zinc-500 px-2 py-0.5">Text</span>
            <span className="text-zinc-500 px-2 py-0.5">Video</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-300">&lt; 200ms</span>
        </div>

        {/* Scanner readout */}
        <div className="relative my-3 rounded-xl bg-black/45 border border-white/[0.07] p-3.5 flex items-center gap-3.5">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/12 border border-violet-400/25 text-violet-300">
            <ScanEye className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="text-zinc-200 font-medium">Forensics Classifier</span>
              <span className="font-mono text-violet-300">CNN + NLP</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
              <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-300" />
            </div>
            <p className="mt-1.5 font-mono text-[9.5px] text-zinc-500">
              REST API · Real-time confidence scoring
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'sgsits-predictor') {
    const sampleBranches = [
      { branch: 'IT', label: 'Information Tech', width: '78%', color: 'from-sky-400 to-indigo-400' },
      { branch: 'CS', label: 'Computer Science', width: '54%', color: 'from-violet-400 to-indigo-400' },
      { branch: 'ECE', label: 'Electronics & Comm.', width: '88%', color: 'from-emerald-400 to-sky-400' },
    ];

    return (
      <div className={`relative w-full overflow-hidden bg-[#08080f] p-5 flex flex-col justify-between ${compact ? 'h-48' : 'h-full min-h-[220px]'}`}>
        <div
          aria-hidden="true"
          className="absolute -top-10 left-4 h-40 w-40 rounded-full bg-sky-500/18 blur-3xl"
        />

        {/* Top bar */}
        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 px-2.5 py-0.5 font-mono text-[10px] text-sky-300">
            <GraduationCap className="h-3 w-3" />
            Cutoff Engine
          </span>
          <span className="font-mono text-[10px] text-zinc-500">SGSITS, Indore</span>
        </div>

        {/* Input chips */}
        <div className="relative flex flex-wrap gap-1.5 my-2.5">
          {['Rank', 'Category', 'Domicile'].map((chip) => (
            <span
              key={chip}
              className="rounded-md bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 font-mono text-[9.5px] text-zinc-300"
            >
              {chip}
            </span>
          ))}
        </div>

        {/* Sample branch probability bars */}
        <div className="relative rounded-xl bg-black/45 border border-white/[0.07] p-3 space-y-2">
          {sampleBranches.map((item) => (
            <div key={item.branch}>
              <div className="flex items-center justify-between text-[10px] mb-1">
                <span className="font-mono text-zinc-200">
                  {item.branch} <span className="text-zinc-500 font-sans">· {item.label}</span>
                </span>
                <span className="font-mono text-zinc-400">est.</span>
              </div>
              <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  style={{ width: item.width }}
                  className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Applied ML & Vision Suite
  return (
    <div className={`relative w-full overflow-hidden bg-[#08080f] p-5 flex flex-col justify-between ${compact ? 'h-48' : 'h-full min-h-[220px]'}`}>
      <div
        aria-hidden="true"
        className="absolute -bottom-10 right-4 h-40 w-40 rounded-full bg-emerald-500/15 blur-3xl"
      />

      <div className="relative flex items-center justify-between mb-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-300">
          <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
          Evaluated Pipelines
        </span>
        <span className="font-mono text-[9.5px] text-zinc-500">10,000+ records</span>
      </div>

      <div className="relative space-y-2.5 my-auto">
        {ML_MODELS.map((m) => (
          <div key={m.name}>
            <div className="flex items-center justify-between text-[10.5px] mb-1">
              <span className="text-zinc-300 truncate">{m.name}</span>
              <span className="font-mono text-zinc-200 shrink-0 ml-2">
                {m.metric}{' '}
                <span className="text-zinc-500 text-[9.5px]">{m.label}</span>
              </span>
            </div>
            <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
              <div
                style={{ width: m.width }}
                className={`h-full rounded-full bg-gradient-to-r ${m.bar}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
