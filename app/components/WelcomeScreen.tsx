'use client';

import { useState, useEffect } from 'react';
import { Theme, useTheme } from '@/app/context/ThemeContext';

interface WelcomeScreenProps {
  onComplete: () => void;
  hasTheme: boolean; // true if user already has a saved theme
}

export default function WelcomeScreen({ onComplete, hasTheme }: WelcomeScreenProps) {
  const { setTheme } = useTheme();
  // phases: 'logo' | 'brand' | 'tagline' | 'picker' | 'exit'
  const [phase, setPhase] = useState<'logo' | 'brand' | 'tagline' | 'picker' | 'exit'>('logo');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('brand'), 900);
    const t2 = setTimeout(() => setPhase('tagline'), 1700);
    const t3 = setTimeout(() => {
      if (hasTheme) {
        // Skip picker — just exit
        setPhase('exit');
        setTimeout(onComplete, 600);
      } else {
        setPhase('picker');
      }
    }, 2500);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelect = (t: Theme) => {
    setTheme(t);
    setPhase('exit');
    setTimeout(onComplete, 700);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: '#070710',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: phase === 'exit' ? 0 : 1,
        transition: 'opacity 0.6s ease',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @keyframes ws-ring-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes ws-ring-spin-rev {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }
        @keyframes ws-pulse-glow {
          0%, 100% { opacity: 0.6; box-shadow: 0 0 24px 6px rgba(42,186,255,0.25); }
          50%       { opacity: 1;   box-shadow: 0 0 48px 16px rgba(42,186,255,0.5); }
        }
        @keyframes ws-scan-line {
          0%   { transform: translateY(-56px); opacity: 0.8; }
          100% { transform: translateY(56px);  opacity: 0; }
        }
        @keyframes ws-fade-up {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes ws-card-in {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1); }
        }
        @keyframes ws-card-hover-glow {
          0%, 100% { box-shadow: 0 0 0 0 transparent; }
        }
        .ws-card:hover {
          transform: translateY(-4px) scale(1.015);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .ws-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          cursor: pointer;
        }
        /* Grid of faint dots in background */
        .ws-bg-dots {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(42,186,255,0.07) 1px, transparent 1px);
          background-size: 36px 36px;
          pointer-events: none;
        }
      `}</style>

      {/* Background dot grid */}
      <div className="ws-bg-dots" />

      {/* Ambient glow orb */}
      <div style={{
        position: 'absolute',
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(78,22,131,0.22) 0%, transparent 70%)',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
      }} />

      {/* ── Logo / Scan animation ── */}
      <div style={{ position: 'relative', width: 120, height: 120, marginBottom: 40 }}>
        {/* Outer spinning ring */}
        <div style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '1.5px solid transparent',
          borderTopColor: '#2ABAFF',
          borderRightColor: 'rgba(42,186,255,0.3)',
          animation: 'ws-ring-spin 1.8s linear infinite',
        }} />
        {/* Inner spinning ring (reverse) */}
        <div style={{
          position: 'absolute',
          inset: 10,
          borderRadius: '50%',
          border: '1px solid transparent',
          borderTopColor: '#7B13E8',
          borderLeftColor: 'rgba(123,19,232,0.3)',
          animation: 'ws-ring-spin-rev 2.4s linear infinite',
        }} />
        {/* Center icon */}
        <div style={{
          position: 'absolute',
          inset: 18,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #4E1683 0%, #2ABAFF 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'ws-pulse-glow 2.5s ease-in-out infinite',
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="white" strokeWidth="2" />
            <path d="m21 21-4-4" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <circle cx="11" cy="11" r="3.5" fill="rgba(255,255,255,0.3)" stroke="none" />
          </svg>
          {/* Scan line */}
          <div style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            overflow: 'hidden',
            pointerEvents: 'none',
          }}>
            <div style={{
              position: 'absolute',
              left: 0,
              right: 0,
              height: 2,
              background: 'linear-gradient(90deg, transparent 0%, rgba(42,186,255,0.9) 50%, transparent 100%)',
              animation: 'ws-scan-line 1.6s ease-in-out infinite',
            }} />
          </div>
        </div>
      </div>

      {/* ── Brand name ── */}
      <div style={{
        textAlign: 'center',
        opacity: phase === 'logo' ? 0 : 1,
        animation: phase !== 'logo' ? 'ws-fade-up 0.7s ease both' : 'none',
        marginBottom: 8,
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          {/* Armis logo mark */}
          <svg width="52" height="46" viewBox="0 0 52 46" fill="none" style={{ marginBottom: 4 }}>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M26 0L52 46H0L26 0ZM26 16L42 44H10L26 16Z"
              fill="#AA56FD"
            />
          </svg>
          {/* ARMIS wordmark */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
            <span style={{
              fontSize: 28,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.25em',
              lineHeight: 1,
            }}>ARMIS</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: 4 }}>®</span>
          </div>
          {/* SPYGLASS subtitle */}
          <div style={{
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '0.3em',
            color: '#AA56FD',
            marginTop: -4,
          }}>
            SPYGLASS
          </div>
        </div>
      </div>

      {/* ── Tagline ── */}
      <div style={{
        opacity: phase === 'logo' || phase === 'brand' ? 0 : 1,
        animation: phase !== 'logo' && phase !== 'brand' ? 'ws-fade-up 0.6s ease both' : 'none',
        marginBottom: 56,
      }}>
        <div style={{ fontSize: 13, color: '#5A5A8A', letterSpacing: '0.12em', fontWeight: 500 }}>
          GTM INTELLIGENCE PLATFORM
        </div>
        <div style={{
          height: 1,
          background: 'linear-gradient(90deg, transparent, #2ABAFF55, transparent)',
          marginTop: 10,
        }} />
      </div>

      {/* ── Theme picker ── */}
      {phase === 'picker' && (
        <div style={{ textAlign: 'center', animation: 'ws-fade-up 0.7s ease both' }}>
          <p style={{
            fontSize: 14,
            color: '#8A8AB0',
            marginBottom: 28,
            letterSpacing: '0.04em',
          }}>
            Choose your experience
          </p>
          <div style={{ display: 'flex', gap: 20, justifyContent: 'center' }}>
            {/* Dark mode card */}
            <button
              className="ws-card"
              onClick={() => handleSelect('dark')}
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                animation: 'ws-card-in 0.5s 0.1s ease both',
              }}
            >
              <div style={{
                width: 200,
                borderRadius: 14,
                border: '1.5px solid #2A2A40',
                overflow: 'hidden',
                background: '#0D0D17',
              }}>
                {/* Mini dark UI preview */}
                <div style={{ padding: '12px 14px', background: '#13131F', borderBottom: '1px solid #1E1E32' }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <div style={{ width: 24, height: 24, borderRadius: 6, background: 'linear-gradient(135deg, #4E1683, #2ABAFF)' }} />
                    <div>
                      <div style={{ width: 50, height: 5, borderRadius: 3, background: '#FFFFFF', marginBottom: 3 }} />
                      <div style={{ width: 36, height: 4, borderRadius: 3, background: '#3A3A5A' }} />
                    </div>
                  </div>
                </div>
                <div style={{ padding: '10px 14px', display: 'flex', gap: 8 }}>
                  <div style={{ flex: 1 }}>
                    {[1,2,3].map(i => (
                      <div key={i} style={{ height: 6, borderRadius: 3, background: i === 1 ? '#2A2A40' : '#1C1C2E', marginBottom: 5, width: i === 2 ? '70%' : '90%' }} />
                    ))}
                  </div>
                </div>
                <div style={{ padding: '8px 14px' }}>
                  <div style={{ height: 32, borderRadius: 6, background: '#13131F', border: '1px solid #1E1E32', display: 'flex', gap: 6, alignItems: 'center', padding: '0 8px' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#2ABAFF' }} />
                    <div style={{ width: 60, height: 4, borderRadius: 3, background: '#2A2A40' }} />
                  </div>
                </div>
                <div style={{ padding: '10px 14px 12px', display: 'flex', gap: 6 }}>
                  {['#4E1683','#2ABAFF','#ED8905'].map(c => (
                    <div key={c} style={{ flex: 1, height: 28, borderRadius: 6, background: `${c}22`, border: `1px solid ${c}44` }} />
                  ))}
                </div>
              </div>
              <div style={{ paddingTop: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF', marginBottom: 3 }}>Dark</div>
                <div style={{ fontSize: 11, color: '#5A5A8A' }}>Optimized for low-light</div>
              </div>
            </button>

            {/* Light mode card */}
            <button
              className="ws-card"
              onClick={() => handleSelect('light')}
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                animation: 'ws-card-in 0.5s 0.25s ease both',
              }}
            >
              <div style={{
                width: 200,
                borderRadius: 14,
                border: '1.5px solid #D4D4E8',
                overflow: 'hidden',
                background: '#F4F4FA',
              }}>
                {/* Mini light UI preview */}
                <div style={{ padding: '12px 14px', background: '#EDE8F8', borderBottom: '1px solid #D4D4E8' }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <div style={{ width: 24, height: 24, borderRadius: 6, background: 'linear-gradient(135deg, #4E1683, #2ABAFF)' }} />
                    <div>
                      <div style={{ width: 50, height: 5, borderRadius: 3, background: '#1A1A2E', marginBottom: 3 }} />
                      <div style={{ width: 36, height: 4, borderRadius: 3, background: '#9090B0' }} />
                    </div>
                  </div>
                </div>
                <div style={{ padding: '10px 14px', display: 'flex', gap: 8 }}>
                  <div style={{ flex: 1 }}>
                    {[1,2,3].map(i => (
                      <div key={i} style={{ height: 6, borderRadius: 3, background: i === 1 ? '#D4D4E8' : '#E8E8F2', marginBottom: 5, width: i === 2 ? '70%' : '90%' }} />
                    ))}
                  </div>
                </div>
                <div style={{ padding: '8px 14px' }}>
                  <div style={{ height: 32, borderRadius: 6, background: '#FFFFFF', border: '1px solid #D4D4E8', display: 'flex', gap: 6, alignItems: 'center', padding: '0 8px' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#2ABAFF' }} />
                    <div style={{ width: 60, height: 4, borderRadius: 3, background: '#D4D4E8' }} />
                  </div>
                </div>
                <div style={{ padding: '10px 14px 12px', display: 'flex', gap: 6 }}>
                  {['#4E1683','#2ABAFF','#ED8905'].map(c => (
                    <div key={c} style={{ flex: 1, height: 28, borderRadius: 6, background: `${c}18`, border: `1px solid ${c}55` }} />
                  ))}
                </div>
              </div>
              <div style={{ paddingTop: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF', marginBottom: 3 }}>Light</div>
                <div style={{ fontSize: 11, color: '#5A5A8A' }}>Optimized for bright spaces</div>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
