import React, { useState } from "react";

// Irys Eternals — Pioneer-only Eligibility Checker (Background Image Edition)

const PIONEER_USERNAMES = [
  "0xgala",
  "lew_xyz",
  "josh_benaron",
  "dmaconchain",
  "xaitoshi_",
  "misterwestwol",
  "pukerrainbrow",
  "quang250802",
  "retreeq_",
  "0xchine",
  "0xteecrypt",
];

const normalize = (name) => {
  if (!name) return "";
  return name.toString().trim().replace(/^@+/, "").toLowerCase();
};

export default function IrysEligibilityChecker() {
  const [input, setInput] = useState("");
  const [singleResult, setSingleResult] = useState(null);

  const checkSingle = () => {
    const n = normalize(input);
    if (!n) return setSingleResult(null);
    const eligible = PIONEER_USERNAMES.includes(n);
    setSingleResult({ username: input, normalized: n, eligible });
  };

  const clearInput = () => setInput("");

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 bg-cover bg-center"
      style={{
        backgroundImage: `url('https://pbs.twimg.com/media/G4jRVjfa8AQphcx?format=jpg&name=large')`,
      }}
    >
      <style>{`
        @keyframes glowText { 0%,100%{ text-shadow: 0 0 12px #f97316, 0 0 20px #fb923c, 0 0 40px #f59e0b;} 50%{ text-shadow: 0 0 25px #fb923c, 0 0 50px #fbbf24, 0 0 80px #f59e0b;} }
        .glow-title { animation: glowText 2.8s ease-in-out infinite; position: relative; z-index: 10; }
      `}</style>

      <div className="relative max-w-lg w-full backdrop-blur-md bg-black/40 border border-white/10 rounded-3xl shadow-2xl p-6">
        <header className="flex items-center justify-between mb-4 relative">
          <div className="flex items-center gap-4 relative">
            <img src="https://pbs.twimg.com/profile_images/1879776802563891200/cdpcRzVY_400x400.jpg" alt="Irys logo" className="w-12 h-12 rounded-lg shadow-lg relative z-10" />
            <div className="relative z-10">
              <h1 className="text-4xl font-extrabold text-white tracking-wide glow-title relative">𝙸𝚁𝚈𝚂&nbsp;𝙴𝚃𝙴𝚁𝙽𝙰𝙻𝚂</h1>
              <div className="mt-1 text-sm text-white/70">
                <span className="px-3 py-1 rounded-full bg-orange-500/30 text-xs font-semibold tracking-wider animate-pulse">🔥 𝙿𝙸𝙾𝙽𝙴𝙴𝚁 🔥</span>
              </div>
            </div>
          </div>

          <button onClick={clearInput} aria-label="Clear input" className="ml-4 p-2 rounded-full bg-white/6 border border-white/8 text-white/80 hover:bg-white/12 transition transform hover:rotate-90 duration-500" title="Clear input">✕</button>
        </header>

        <main>
          <section className="p-4 rounded-2xl border border-white/10 shadow-inner">
            <label className="block font-medium text-white/90 mb-3">Enter X username and press Check</label>
            <div className="flex gap-3 items-center">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && checkSingle()}
                placeholder="Enter X username (e.g. @0xGala)"
                className="flex-1 rounded-xl px-4 py-3 bg-transparent border border-white/8 placeholder-white/40 text-white outline-none transition duration-300 focus:shadow-[0_0_20px_rgba(245,158,11,0.6)]"
              />
              <button
                onClick={checkSingle}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-400 text-white font-semibold shadow-md transform transition hover:scale-110 active:scale-95 hover:shadow-[0_0_18px_rgba(245,158,11,0.8)]"
              >
                Check
              </button>
            </div>

            {singleResult && (
              <div className="mt-5 p-4 rounded-lg bg-white/6 border border-white/10 shadow-lg">
                <p className="text-sm text-white/80"><strong>Input:</strong> {singleResult.username}</p>
                <p className="text-sm text-white/60 mt-1"><strong>Normalized:</strong> {singleResult.normalized}</p>
                <div className="mt-3">
                  {singleResult.eligible ? (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-600/90 text-white font-semibold shadow-md transform transition hover:scale-110 animate-pulse">
                      🔥 ELIGIBLE — 𝙿𝙸𝙾𝙽𝙴𝙴𝚁 🔥
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/90 text-white font-semibold shadow-md transform transition hover:scale-110 animate-bounce">
                      ✖ NOT ELIGIBLE
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        </main>

        <footer className="mt-6 text-xs text-white/60 flex items-center justify-end">
          <p className="text-white/80 text-sm">Made with ❤️</p>
        </footer>
      </div>
    </div>
  );
}
