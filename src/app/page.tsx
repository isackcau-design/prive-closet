'use client';

import React, { useState, useEffect, useRef } from 'react';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
const OFFICIAL_RECEIVER = process.env.NEXT_PUBLIC_OFFICIAL_RECEIVER || 'PRIVÉ CLOSET OFICIAL';

const JAZZ_CHORDS = [
  [174.61, 220.0, 261.63, 329.63],
  [164.81, 196.0, 246.94, 293.66],
  [146.83, 174.61, 220.0, 261.63],
  [196.0, 246.94, 293.66, 329.63],
];

const COLLECTIONS = [
  {
    tag: 'DROP 01 • CAMAROTE & CLUB',
    title: 'Midnight Gold Edition',
    desc: 'Vestidos de brilho metálico, recortes estratégicos e caimento escultural para dominar a noite.',
    vibe: 'Camarote & Club',
    img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80',
  },
  {
    tag: 'DROP 02 • FLASH & REELS',
    title: 'Influencer Statement Edit',
    desc: 'Peças desenhadas para câmeras, holofotes e eventos privados de alto impacto.',
    vibe: 'Shooting & Conteúdo',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
  },
  {
    tag: 'ESSENCIAL • DIA A DIA',
    title: 'Casual Chic Collection',
    desc: 'Conjuntos modernos e peças versáteis para manter o padrão VIP na sua rotina.',
    vibe: 'Dia a Dia',
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
  },
];

export default function PriveClosetHome() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [cardTilt, setCardTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [copiedLink, setCopiedLink] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'security' | null>(null);

  const [isPlayingJazz, setIsPlayingJazz] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const chordIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const chordStepRef = useRef(0);

  const [selectedVibe, setSelectedVibe] = useState('Camarote & Club');
  const [selectedSize, setSelectedSize] = useState('P');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 14, minutes: 38, seconds: 45 });

  const [vipName, setVipName] = useState('');
  const [vipInsta, setVipInsta] = useState('');
  const [vipRole, setVipRole] = useState('Comprar Look Exclusivo');
  const [vipReach, setVipReach] = useState('10k - 50k seguidores');

  const playJazzChord = (ctx: AudioContext, freqs: number[]) => {
    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now);
    filter.connect(ctx.destination);

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      const startTime = now + idx * 0.09;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.055, startTime + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 3.4);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + 3.5);
    });
  };

  const toggleJazz = async () => {
    if (isPlayingJazz) {
      setIsPlayingJazz(false);
      if (chordIntervalRef.current) clearInterval(chordIntervalRef.current);
      if (audioCtxRef.current?.state === 'running') audioCtxRef.current.suspend();
      return;
    }
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioContextClass();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') await ctx.resume();
      if (chordIntervalRef.current) clearInterval(chordIntervalRef.current);

      setIsPlayingJazz(true);
      playJazzChord(ctx, JAZZ_CHORDS[chordStepRef.current % JAZZ_CHORDS.length]);
      chordStepRef.current += 1;
      chordIntervalRef.current = setInterval(() => {
        if (audioCtxRef.current?.state === 'running') {
          playJazzChord(audioCtxRef.current, JAZZ_CHORDS[chordStepRef.current % JAZZ_CHORDS.length]);
          chordStepRef.current += 1;
        }
      }, 3400);
    } catch {
      setIsPlayingJazz(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowPreloader(false), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const openWhatsApp = (message: string) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyVipLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ rotateX: -y * 16, rotateY: x * 16 });
  };

  const handleVipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = vipName.replace(/[<>]/g, '').trim();
    const cleanInsta = vipInsta.replace(/[<>]/g, '').trim();
    if (!cleanName || !cleanInsta) return;
    const msg =
      `✨ *SOLICITAÇÃO VIP — PRIVÉ CLOSET*\n\n` +
      `• *Nome:* ${cleanName}\n` +
      `• *Perfil:* ${cleanInsta}\n` +
      `• *Objetivo:* ${vipRole}\n` +
      (vipRole !== 'Comprar Look Exclusivo' ? `• *Alcance:* ${vipReach}\n` : '') +
      `\nVim pelo site oficial e gostaria de atendimento!`;
    openWhatsApp(msg);
  };

  return (
    <div className="pc-root">
      <style>{`
        .pc-root {
          --gold-light: #fff3b0;
          --gold: #e6c253;
          --gold-dark: #aa7c11;
          --bg-dark: #060504;
          --font-serif-stack: var(--font-serif), Georgia, serif;
          --font-sans-stack: var(--font-sans), system-ui, -apple-system, sans-serif;
          min-height: 100vh;
          background: radial-gradient(circle at 20% 10%, rgba(212, 175, 55, 0.14), transparent 45%),
                      radial-gradient(circle at 85% 60%, rgba(170, 124, 17, 0.12), transparent 50%),
                      #060504;
          color: #f5f5f4;
          font-family: var(--font-sans-stack);
          overflow-x: hidden;
        }
        .pc-root * { box-sizing: border-box; }
        .pc-root a { text-decoration: none; color: inherit; }
        .pc-serif { font-family: var(--font-serif-stack); }
        .pc-gold-text {
          background: linear-gradient(135deg, #fff3b0 0%, #e6c253 48%, #b8860b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .pc-btn-gold {
          background: linear-gradient(135deg, #f5d061 0%, #d4af37 50%, #aa7c11 100%);
          color: #090806 !important;
          font-weight: 700;
          border: none;
          border-radius: 999px;
          padding: 14px 28px;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow: 0 8px 25px rgba(212, 175, 55, 0.3);
          transition: transform 0.25s ease, filter 0.25s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .pc-btn-gold:hover { transform: translateY(-2px); filter: brightness(1.1); }
        .pc-btn-outline {
          background: rgba(10, 8, 6, 0.65);
          color: #f5d061 !important;
          border: 1px solid rgba(230, 194, 83, 0.45);
          border-radius: 999px;
          padding: 14px 28px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.25s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .pc-btn-outline:hover { background: rgba(212, 175, 55, 0.15); }
        .pc-glass {
          background: rgba(18, 15, 11, 0.78);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(212, 175, 55, 0.25);
          border-radius: 24px;
        }
        .pc-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .pc-topbar {
          background: rgba(38, 26, 8, 0.85);
          border-bottom: 1px solid rgba(212, 175, 55, 0.25);
          padding: 10px 16px;
          text-align: center;
          font-size: 11px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #fde68a;
        }
        .pc-nav {
          position: sticky;
          top: 0;
          z-index: 40;
          background: rgba(6, 5, 4, 0.82);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(212, 175, 55, 0.2);
        }
        .pc-nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .pc-nav-links {
          display: flex;
          gap: 28px;
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #d6d3d1;
        }
        .pc-nav-links a:hover { color: #f5d061; }
        .pc-hero {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 48px;
          align-items: center;
          padding: 64px 24px 80px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .pc-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 16px;
          border-radius: 999px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.35);
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #fde68a;
          margin-bottom: 24px;
        }
        .pc-vip-card {
          max-width: 420px;
          margin-top: 36px;
          padding: 26px;
          border-radius: 20px;
          background: linear-gradient(145deg, rgba(32, 26, 17, 0.95) 0%, rgba(10, 8, 6, 0.98) 100%);
          border: 1px solid rgba(230, 194, 83, 0.5);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85);
        }
        .pc-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .pc-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .pc-card-img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          border-radius: 16px;
          border: 1px solid rgba(212, 175, 55, 0.25);
          margin-bottom: 18px;
        }
        .pc-marquee-wrap {
          border-top: 1px solid rgba(212, 175, 55, 0.25);
          border-bottom: 1px solid rgba(212, 175, 55, 0.25);
          background: rgba(12, 10, 8, 0.9);
          padding: 16px 0;
          overflow: hidden;
          white-space: nowrap;
        }
        .pc-marquee-track {
          display: inline-flex;
          gap: 48px;
          animation: pcMarquee 24s linear infinite;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #f5d061;
        }
        @keyframes pcMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .pc-input {
          width: 100%;
          padding: 15px 18px;
          border-radius: 12px;
          background: rgba(6, 5, 4, 0.85);
          border: 1px solid rgba(212, 175, 55, 0.35);
          color: #fff;
          font-size: 14px;
          outline: none;
        }
        .pc-input:focus { border-color: #f5d061; }
        @media (max-width: 960px) {
          .pc-hero { grid-template-columns: 1fr; padding-top: 40px; }
          .pc-grid-3 { grid-template-columns: 1fr; }
          .pc-grid-4 { grid-template-columns: 1fr 1fr; }
          .pc-nav-links { display: none; }
        }
        @media (max-width: 560px) {
          .pc-grid-4 { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* PRELOADER */}
      {showPreloader && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99,
            background: '#050403',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span className="pc-serif pc-gold-text" style={{ fontSize: 56, fontStyle: 'italic', fontWeight: 700 }}>
            PC
          </span>
          <span style={{ fontSize: 11, letterSpacing: '0.45em', color: '#f5d061', marginTop: 8 }}>
            PRIVÉ CLOSET
          </span>
        </div>
      )}

      {/* TOPBAR CONTAGEM */}
      <div className="pc-topbar">
        ✦ Próximo Drop Exclusivo em:{' '}
        <strong style={{ fontFamily: 'monospace', marginLeft: 6 }}>
          {String(timeLeft.days).padStart(2, '0')}d : {String(timeLeft.hours).padStart(2, '0')}h :{' '}
          {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s
        </strong>
      </div>

      {/* NAVBAR */}
      <nav className="pc-nav">
        <div className="pc-nav-inner">
          <span className="pc-serif pc-gold-text" style={{ fontSize: 24, letterSpacing: '0.2em', fontWeight: 700 }}>
            PRIVÉ CLOSET
          </span>

          <div className="pc-nav-links">
            <a href="#colecoes">Coleções</a>
            <a href="#vibes">Montar Look</a>
            <a href="#musas">Visto na Noite</a>
            <a href="#influencer">Área VIP</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={toggleJazz}
              className="pc-btn-outline"
              style={{ padding: '10px 16px', fontSize: 10 }}
            >
              {isPlayingJazz ? '❚❚ Som On' : '♪ Jazz Lounge'}
            </button>
            <button
              type="button"
              onClick={() => openWhatsApp('Oi! Vim pelo site do PRIVÉ CLOSET e quero atendimento VIP.')}
              className="pc-btn-gold"
              style={{ padding: '11px 20px' }}
            >
              Concierge VIP
            </button>
          </div>
        </div>
      </nav>

      {/* HERO PRINCIPAL */}
      <section className="pc-hero">
        <div>
          <div className="pc-badge">
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f5d061' }} />
            Envio Express Hoje (SP e Região) • Todo Brasil
          </div>

          <h1
            className="pc-serif"
            style={{ fontSize: 'clamp(42px, 5.5vw, 68px)', lineHeight: 1.06, fontWeight: 600, margin: '0 0 22px' }}
          >
            O CLOSET SECRETO DAS <br />
            <span className="pc-gold-text" style={{ fontStyle: 'italic' }}>
              PRESENÇAS VIP.
            </span>
          </h1>

          <p style={{ color: '#d6d3d1', fontSize: 17, lineHeight: 1.65, maxWidth: 520, marginBottom: 32, fontWeight: 300 }}>
            Moda exclusiva para dominar a noite nos camarotes mais disputados e looks de impacto para o seu dia a dia. Peças selecionadas para quem nasceu para ser notada.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            <a href="#vibes" className="pc-btn-gold">
              Escolher Meu Look
            </a>
            <a href="#influencer" className="pc-btn-outline">
              Sou Influencer / VIP
            </a>
          </div>

          {/* CARTÃO METÁLICO VIP */}
          <div
            onMouseMove={handleCardMove}
            onMouseLeave={() => setCardTilt({ rotateX: 0, rotateY: 0 })}
            style={{
              transform: `perspective(900px) rotateX(${cardTilt.rotateX}deg) rotateY(${cardTilt.rotateY}deg)`,
              transition: 'transform 0.15s ease-out',
            }}
            className="pc-vip-card"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <span style={{ fontFamily: 'monospace', fontSize: 13, letterSpacing: '0.18em', color: '#fde68a' }}>
                #001-PRIVÉ
              </span>
              <button
                type="button"
                onClick={handleCopyVipLink}
                style={{
                  fontSize: 10,
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  padding: '6px 12px',
                  borderRadius: 999,
                  background: 'rgba(212, 175, 55, 0.2)',
                  border: '1px solid rgba(212, 175, 55, 0.45)',
                  color: '#fde68a',
                  cursor: 'pointer',
                }}
              >
                {copiedLink ? '✓ Link Copiado!' : 'Copiar Passe VIP'}
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '12px 0' }}>
              <div
                style={{
                  width: 44,
                  height: 32,
                  borderRadius: 6,
                  background: 'linear-gradient(135deg, #fff3b0, #d4af37, #8a6214)',
                }}
              />
              <span className="pc-serif pc-gold-text" style={{ fontSize: 38, fontStyle: 'italic', fontWeight: 700 }}>
                PC
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: 18,
                paddingTop: 12,
                borderTop: '1px solid rgba(212, 175, 55, 0.2)',
                fontSize: 10,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#a8a29e',
              }}
            >
              <span>VIP MEMBER PASS</span>
              <span style={{ color: '#f5d061' }}>PRIVÉ CLOSET</span>
            </div>
          </div>
        </div>

        {/* DESTAQUE EDITORIAL DIREITA */}
        <div className="pc-glass" style={{ padding: 24, position: 'relative' }}>
          <div style={{ position: 'relative', borderRadius: 18, overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85"
              alt="Privé Closet Editorial VIP"
              style={{ width: '100%', height: 470, objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(6,5,4,0.92) 10%, transparent 60%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: 24,
              }}
            >
              <span style={{ fontSize: 10, letterSpacing: '0.28em', color: '#f5d061', textTransform: 'uppercase' }}>
                Curadoria Privada • Pronta Entrega
              </span>
              <h3 className="pc-serif" style={{ fontSize: 28, margin: '6px 0 8px', color: '#fff' }}>
                Nightlife & Casual Chic
              </h3>
              <p style={{ fontSize: 13, color: '#d6d3d1', margin: 0 }}>
                Peças exclusivas com envio imediato via motoboy ou Correios.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAIXA INFINITA */}
      <div className="pc-marquee-wrap">
        <div className="pc-marquee-track">
          <span>✦ PRIVÉ CLOSET</span>
          <span>✦ PRESENÇA VIP</span>
          <span>✦ LOOKS DIA A DIA</span>
          <span>✦ PAGAMENTO 100% PROTEGIDO</span>
          <span>✦ ENVIO EXPRESS HOJE</span>
          <span>✦ PRIVÉ CLOSET</span>
          <span>✦ PRESENÇA VIP</span>
          <span>✦ LOOKS DIA A DIA</span>
          <span>✦ PAGAMENTO 100% PROTEGIDO</span>
          <span>✦ ENVIO EXPRESS HOJE</span>
        </div>
      </div>

      {/* VITRINE DE COLEÇÕES COM FOTOS REAIS */}
      <section id="colecoes" className="pc-container" style={{ paddingTop: 88, paddingBottom: 40 }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f5d061' }}>
            Acervo Selecionado
          </span>
          <h2 className="pc-serif" style={{ fontSize: 'clamp(32px, 4vw, 48px)', marginTop: 8 }}>
            Destaques do <span className="pc-gold-text" style={{ fontStyle: 'italic' }}>Closet</span>
          </h2>
        </div>

        <div className="pc-grid-3">
          {COLLECTIONS.map((item, idx) => (
            <div key={idx} className="pc-glass" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <img src={item.img} alt={item.title} className="pc-card-img" />
                <span style={{ fontSize: 10, letterSpacing: '0.22em', color: '#f5d061', fontWeight: 700 }}>
                  {item.tag}
                </span>
                <h3 className="pc-serif" style={{ fontSize: 24, margin: '8px 0 10px', color: '#fff' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 13, color: '#a8a29e', lineHeight: 1.6, marginBottom: 20 }}>
                  {item.desc}
                </p>
              </div>
              <a
                href="#vibes"
                onClick={() => setSelectedVibe(item.vibe)}
                className="pc-btn-outline"
                style={{ width: '100%', padding: '12px 16px' }}
              >
                Selecionar Tamanho →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* TRIAGEM RÁPIDA DE PEDIDO */}
      <section id="vibes" className="pc-container" style={{ paddingTop: 64, paddingBottom: 72 }}>
        <div className="pc-glass" style={{ padding: '48px 28px', maxWidth: 880, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f5d061' }}>
            Atendimento Concierge
          </span>
          <h2 className="pc-serif" style={{ fontSize: 'clamp(28px, 4vw, 44px)', margin: '10px 0 28px' }}>
            Monte seu pedido em <span className="pc-gold-text" style={{ fontStyle: 'italic' }}>10 segundos</span>
          </h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 32 }}>
            {['Camarote & Club', 'Dia a Dia', 'Red Carpet & Gala', 'After Party', 'Shooting & Conteúdo'].map((vibe) => (
              <button
                key={vibe}
                type="button"
                onClick={() => setSelectedVibe(vibe)}
                className={selectedVibe === vibe ? 'pc-btn-gold' : 'pc-btn-outline'}
                style={{ padding: '11px 20px' }}
              >
                {vibe}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#d6d3d1' }}>
                Escolha seu Tamanho:
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#f5d061',
                  textDecoration: 'underline',
                  fontSize: 11,
                  cursor: 'pointer',
                }}
              >
                {showSizeGuide ? 'Fechar Medidas' : 'Guia de Medidas'}
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
              {['PP', 'P', 'M', 'G'].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 12,
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: 'pointer',
                    border: selectedSize === size ? 'none' : '1px solid rgba(212, 175, 55, 0.35)',
                    background:
                      selectedSize === size
                        ? 'linear-gradient(135deg, #f5d061, #d4af37)'
                        : 'rgba(6, 5, 4, 0.8)',
                    color: selectedSize === size ? '#000' : '#e7e5e4',
                  }}
                >
                  {size}
                </button>
              ))}
            </div>

            {showSizeGuide && (
              <div
                style={{
                  marginTop: 18,
                  padding: 16,
                  borderRadius: 14,
                  background: 'rgba(6,5,4,0.9)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  maxWidth: 440,
                  marginInline: 'auto',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 8,
                  fontSize: 12,
                }}
              >
                <div><strong style={{ color: '#f5d061', display: 'block' }}>PP (34/36)</strong>Busto 82cm</div>
                <div><strong style={{ color: '#f5d061', display: 'block' }}>P (36/38)</strong>Busto 88cm</div>
                <div><strong style={{ color: '#f5d061', display: 'block' }}>M (40)</strong>Busto 94cm</div>
                <div><strong style={{ color: '#f5d061', display: 'block' }}>G (42)</strong>Busto 100cm</div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              openWhatsApp(
                `✨ Olá! Vim pelo site do *PRIVÉ CLOSET*.\n\nTenho interesse na seleção *${selectedVibe}* no tamanho *${selectedSize}*.\nPode me enviar as peças disponíveis?`
              )
            }
            className="pc-btn-gold"
            style={{ padding: '16px 34px', fontSize: 12 }}
          >
            Ver Peças ({selectedVibe} • Tam. {selectedSize}) no WhatsApp
          </button>
        </div>
      </section>

      {/* HALL DAS MUSAS */}
      <section id="musas" className="pc-container" style={{ paddingBottom: 72 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <span style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f5d061' }}>
            Comunidade & Presença
          </span>
          <h2 className="pc-serif" style={{ fontSize: 'clamp(28px, 3.5vw, 40px)', marginTop: 8 }}>
            Visto nos <span className="pc-gold-text" style={{ fontStyle: 'italic' }}>Melhores Camarotes</span>
          </h2>
        </div>

        <div className="pc-grid-4">
          {[
            { handle: '@embaixadora.vip', tag: 'Camarote Exclusive • SP', quote: '“Look impecável entregue no mesmo dia.”' },
            { handle: '@presenca.oficial', tag: 'After Party • VIP', quote: '“Todos perguntaram de onde era o vestido.”' },
            { handle: '@musa.privé', tag: 'Shooting & Reels', quote: '“Caimento perfeito e brilho surreal na câmera.”' },
            { handle: '@sua.marca.aqui', tag: 'Vaga Aberta • Collab', quote: '“Seja a próxima presença VIP do Privé Club.”' },
          ].map((item, idx) => (
            <div key={idx} className="pc-glass" style={{ padding: 22 }}>
              <span style={{ fontSize: 10, letterSpacing: '0.18em', color: '#f5d061', textTransform: 'uppercase' }}>
                {item.tag}
              </span>
              <p style={{ fontSize: 16, fontWeight: 700, margin: '6px 0 12px', color: '#fff' }}>{item.handle}</p>
              <p style={{ fontSize: 13, fontStyle: 'italic', color: '#d6d3d1', margin: 0 }}>{item.quote}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORMULÁRIO VIP & INFLUENCER */}
      <section id="influencer" className="pc-container" style={{ paddingBottom: 88 }}>
        <div className="pc-vip-card" style={{ maxWidth: 680, margin: '0 auto', padding: '44px 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <span style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f5d061' }}>
              Lista Exclusiva & Parcerias
            </span>
            <h2 className="pc-serif" style={{ fontSize: 'clamp(30px, 4vw, 44px)', margin: '8px 0 12px' }}>
              Entre para o <span className="pc-gold-text" style={{ fontStyle: 'italic' }}>Privé Club</span>
            </h2>
            <p style={{ fontSize: 14, color: '#d6d3d1', margin: 0 }}>
              Preencha abaixo para receber o catálogo VIP ou solicitar parceria como Presença VIP / Influencer.
            </p>
          </div>

          <form onSubmit={handleVipSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 440, margin: '0 auto' }}>
            <input
              type="text"
              required
              maxLength={60}
              placeholder="Seu Nome Artístico ou Completo"
              value={vipName}
              onChange={(e) => setVipName(e.target.value)}
              className="pc-input"
            />
            <input
              type="text"
              required
              maxLength={40}
              placeholder="Seu @ do Instagram ou TikTok"
              value={vipInsta}
              onChange={(e) => setVipInsta(e.target.value)}
              className="pc-input"
            />
            <select value={vipRole} onChange={(e) => setVipRole(e.target.value)} className="pc-input">
              <option value="Comprar Look Exclusivo">Quero Comprar Looks Exclusivos</option>
              <option value="Parceria Presença VIP / Modelo">Sou Presença VIP / Modelo (Parceria)</option>
              <option value="Parceria Influencer / Divulgação">Sou Influencer (Divulgação / Permuta)</option>
            </select>
            {vipRole !== 'Comprar Look Exclusivo' && (
              <select value={vipReach} onChange={(e) => setVipReach(e.target.value)} className="pc-input">
                <option value="Até 10k seguidores">Alcance: Até 10k seguidores</option>
                <option value="10k - 50k seguidores">Alcance: 10k a 50k seguidores</option>
                <option value="50k - 200k seguidores">Alcance: 50k a 200k seguidores</option>
                <option value="+200k seguidores">Alcance: +200k seguidores</option>
              </select>
            )}
            <button type="submit" className="pc-btn-gold" style={{ width: '100%', padding: '16px', marginTop: 6 }}>
              Enviar Direto no WhatsApp VIP
            </button>
          </form>
        </div>
      </section>

      {/* RODAPÉ COM SELO DE SEGURANÇA & LGPD */}
      <footer style={{ borderTop: '1px solid rgba(212, 175, 55, 0.2)', padding: '48px 24px', textAlign: 'center' }}>
        <div
          style={{
            maxWidth: 720,
            margin: '0 auto 24px',
            padding: 18,
            borderRadius: 16,
            background: 'rgba(14, 12, 9, 0.9)',
            border: '1px solid rgba(212, 175, 55, 0.25)',
            fontSize: 12,
            color: '#a8a29e',
            lineHeight: 1.6,
          }}
        >
          <strong style={{ color: '#f5d061', display: 'block', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 4 }}>
            🔒 Ambiente Blindado & Compra Verificada
          </strong>
          Pagamentos processados exclusivamente via gateways certificados com criptografia SSL. Antes de concluir qualquer Pix, confira sempre o recebedor oficial:{' '}
          <strong style={{ color: '#f5f5f4' }}>{OFFICIAL_RECEIVER}</strong>.
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 20 }}>
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            style={{ background: 'none', border: 'none', color: '#a8a29e', textDecoration: 'underline', fontSize: 12, cursor: 'pointer' }}
          >
            Política de Privacidade (LGPD)
          </button>
          <button
            type="button"
            onClick={() => setLegalModal('security')}
            style={{ background: 'none', border: 'none', color: '#a8a29e', textDecoration: 'underline', fontSize: 12, cursor: 'pointer' }}
          >
            Segurança & Trocas
          </button>
        </div>

        <p style={{ fontSize: 11, letterSpacing: '0.28em', color: '#78716c', textTransform: 'uppercase' }}>
          © {new Date().getFullYear()} PRIVÉ CLOSET — Todos os direitos reservados
        </p>
      </footer>

      {/* MODAL LGPD / TROCAS */}
      {legalModal && (
        <div
          onClick={() => setLegalModal(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(0,0,0,0.82)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <div onClick={(e) => e.stopPropagation()} className="pc-vip-card" style={{ maxWidth: 480, width: '100%' }}>
            <h3 className="pc-serif pc-gold-text" style={{ fontSize: 26, marginTop: 0 }}>
              {legalModal === 'privacy' ? 'Política de Privacidade (LGPD)' : 'Segurança & Política de Trocas'}
            </h3>
            <p style={{ fontSize: 14, color: '#d6d3d1', lineHeight: 1.65 }}>
              {legalModal === 'privacy'
                ? 'Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), o PRIVÉ CLOSET coleta apenas dados estritamente necessários (nome, perfil social e contato) para atendimento personalizado, envio de pedidos e parcerias VIP. Nunca comercializamos seus dados.'
                : 'Nunca armazenamos dados de cartão de crédito em nossos servidores. Todas as transações ocorrem em ambientes bancários criptografados (PCI-DSS). Trocas por tamanho podem ser solicitadas em até 7 dias corridos após o recebimento, com a peça intacta.'}
            </p>
            <button type="button" onClick={() => setLegalModal(null)} className="pc-btn-gold" style={{ width: '100%', marginTop: 12 }}>
              Entendi e Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}