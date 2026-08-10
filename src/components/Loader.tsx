import { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
  returning?: boolean;
}


export default function Loader({ onComplete, returning = false }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut]   = useState(false);

  useEffect(() => {
    let cur = 0;
    // Returning visitors: ~5× faster step so the loader clears in ~400ms
    const step     = returning ? () => Math.random() * 13 + 6  : () => Math.random() * 2.4 + 0.5;
    const holdMs   = returning ? 80  : 300;
    const intervalMs = returning ? 28 : 32;

    const id = setInterval(() => {
      cur = Math.min(cur + step(), 100);
      setProgress(Math.floor(cur));
      if (cur >= 100) {
        clearInterval(id);
        setTimeout(() => { setFadeOut(true); onComplete(); }, holdMs);
      }
    }, intervalMs);
    return () => clearInterval(id);
  }, [onComplete, returning]);


  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #0a1628 0%, #050816 100%)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      transition: 'opacity 0.65s ease',
      opacity: fadeOut ? 0 : 1,
      pointerEvents: fadeOut ? 'none' : 'all',
      overflow: 'hidden',
    }}>
      <style>{`
        @keyframes ring-out {
          0%   { transform: scale(0.92); opacity: 0.5; }
          100% { transform: scale(1.55); opacity: 0; }
        }
        @keyframes ring-out2 {
          0%   { transform: scale(0.92); opacity: 0.35; }
          100% { transform: scale(1.75); opacity: 0; }
        }
        @keyframes ticker {
          0%,85%  { opacity: 1; }
          90%     { opacity: 0.4; }
          100%    { opacity: 1; }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes corner-pulse {
          0%,100% { opacity: 0.35; }
          50%     { opacity: 0.65; }
        }
        @keyframes scanline {
          0%   { top: 0%; opacity: 0; }
          5%   { opacity: 0.6; }
          95%  { opacity: 0.6; }
          100% { top: 100%; opacity: 0; }
        }
        .ld-ring1 { animation: ring-out  2.8s ease-out infinite; }
        .ld-ring2 { animation: ring-out2 2.8s ease-out 1.4s infinite; }
        .ld-ticker { animation: ticker 1.8s ease-in-out infinite; }
        .ld-corner { animation: corner-pulse 2s ease-in-out infinite; }
        .ld-scan {
          position: absolute; left: 0; width: 100%; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(56,189,248,0.4), transparent);
          animation: scanline 3.5s linear infinite;
        }
        .ld-fadein { animation: fade-up 0.6s ease both; }
      `}</style>

      

      {/* ── main content ── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, position: 'relative' }}>

        {/* ── pulse rings ── */}
        <div style={{ position: 'relative', width: 180, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="ld-ring1" style={{
            position: 'absolute', width: 160, height: 160, borderRadius: '50%',
            border: '1px solid rgba(14,165,233,0.5)',
            transformOrigin: 'center',
          }} />
          <div className="ld-ring2" style={{
            position: 'absolute', width: 160, height: 160, borderRadius: '50%',
            border: '1px solid rgba(56,189,248,0.35)',
            transformOrigin: 'center',
          }} />

          {/* ── lucide Shield icon — same as navbar ── */}
          <Shield
            style={{
              width: 72,
              height: 72,
              color: '#38bdf8',
              filter: 'drop-shadow(0 0 8px rgba(56,189,248,0.7)) drop-shadow(0 0 22px rgba(14,165,233,0.4))',
            }}
            strokeWidth={2.5}
          />
        </div>

        {/* ── brand name ── */}
        <div className="ld-fadein" style={{ textAlign: 'center', lineHeight: 1 }}>
          <div style={{
            fontFamily: "'Inter Tight', 'Inter', system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: '0.18em',
            color: '#ffffff',
            textTransform: 'uppercase',
            textShadow: '0 0 24px rgba(14,165,233,0.6)',
          }}>
            Industrial Security
          </div>
          <div style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: '0.28em',
            color: '#38bdf8',
            textTransform: 'uppercase',
            marginTop: 6,
            opacity: 0.75,
          }}>
            Security Services · Nagpur
          </div>
        </div>

        {/* ── status line ── */}
        <div style={{
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 11,
          letterSpacing: '0.08em',
          color: '#64748b',
          minHeight: 16,
          transition: 'color 0.4s',
        }}>
        </div>

        {/* ── progress bar + percentage ── */}
        <div style={{ width: 280, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {/* track */}
          <div style={{
            width: '100%', height: 2,
            background: 'rgba(14,165,233,0.12)',
            borderRadius: 2,
            overflow: 'hidden',
            position: 'relative',
          }}>
            {/* fill */}
            <div style={{
              position: 'absolute', left: 0, top: 0, bottom: 0,
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #0369a1, #38bdf8, #7dd3fc)',
              borderRadius: 2,
              boxShadow: '0 0 8px #0ea5e9, 0 0 18px rgba(14,165,233,0.5)',
              transition: 'width 0.06s linear',
            }} />
            {/* leading glow dot */}
            <div style={{
              position: 'absolute', top: '50%',
              left: `${progress}%`,
              transform: 'translate(-50%, -50%)',
              width: 6, height: 6,
              borderRadius: '50%',
              background: '#7dd3fc',
              boxShadow: '0 0 8px #38bdf8, 0 0 16px #0ea5e9',
              transition: 'left 0.06s linear',
              opacity: progress > 0 && progress < 100 ? 1 : 0,
            }} />
          </div>

          {/* percentage */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <span style={{
              fontFamily: "'Inter Tight', 'Inter', system-ui, sans-serif",
              fontSize: 10, fontWeight: 700,
              letterSpacing: '0.14em',
              color: '#475569',
              textTransform: 'uppercase',
            }}>
              Loading
            </span>
            <span style={{
              fontFamily: "'Inter Tight', 'Inter', system-ui, sans-serif",
              fontSize: 13, fontWeight: 800,
              letterSpacing: '0.06em',
              color: '#38bdf8',
              textShadow: '0 0 12px rgba(56,189,248,0.6)',
              minWidth: 42, textAlign: 'right',
              transition: 'all 0.08s',
            }}>
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
