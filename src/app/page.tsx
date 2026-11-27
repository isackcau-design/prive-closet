'use client';

import React, { useState, useEffect, useRef } from 'react';

// TROQUE PELO SEU NÚMERO COM 55 + DDD (apenas números)
const WHATSAPP_NUMBER = '5511999999999';

const GLITTER_FLAKES = [
  { left: '3%', size: 4, duration: '8s', delay: '0s', shape: 'rotate-45' },
  { left: '7%', size: 3, duration: '11s', delay: '1.5s', shape: 'rounded-full' },
  { left: '12%', size: 5, duration: '9s', delay: '3s', shape: 'rotate-45' },
  { left: '17%', size: 3.5, duration: '12s', delay: '0.7s', shape: 'rounded-full' },
  { left: '22%', size: 4.5, duration: '8.5s', delay: '2.2s', shape: 'rotate-45' },
  { left: '27%', size: 3, duration: '10.5s', delay: '4.1s', shape: 'rounded-full' },
  { left: '33%', size: 5, duration: '9.5s', delay: '1.1s', shape: 'rotate-45' },
  { left: '38%', size: 3, duration: '13s', delay: '3.6s', shape: 'rounded-full' },
  { left: '43%', size: 4.5, duration: '8.8s', delay: '0.4s', shape: 'rotate-45' },
  { left: '49%', size: 3.5, duration: '11.5s', delay: '2.8s', shape: 'rounded-full' },
  { left: '54%', size: 5, duration: '9.2s', delay: '1.9s', shape: 'rotate-45' },
  { left: '60%', size: 3, duration: '12.5s', delay: '4.5s', shape: 'rounded-full' },
  { left: '65%', size: 4.5, duration: '8.4s', delay: '0.9s', shape: 'rotate-45' },
  { left: '71%', size: 3.5, duration: '10.8s', delay: '3.2s', shape: 'rounded-full' },
  { left: '76%', size: 5, duration: '9.6s', delay: '1.4s', shape: 'rotate-45' },
  { left: '82%', size: 3, duration: '11.8s', delay: '2.5s', shape: 'rounded-full' },
  { left: '87%', size: 4.5, duration: '8.7s', delay: '3.9s', shape: 'rotate-45' },
  { left: '92%', size: 3.5, duration: '10.2s', delay: '0.6s', shape: 'rounded-full' },
  { left: '97%', size: 4, duration: '9.1s', delay: '2.1s', shape: 'rotate-45' },
];

// Progressão de Jazz Lounge (Fmaj7 -> Em7 -> Dm7 -> G13)
const JAZZ_CHORDS = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [196.0, 246.94, 293.66, 329.63], // G6/9
];

export default function PriveClosetHome() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 600, y: 350 });
  const [cardTilt, setCardTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [copiedLink, setCopiedLink] = useState(false);

  // Estado do Jazz Lounge Ambiente
  const [isPlayingJazz, setIsPlayingJazz] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const chordIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const chordStepRef = useRef(0);

  // Triagem de Compra
  const [selectedVibe, setSelectedVibe] = useState('Camarote & Club');
  const [selectedSize, setSelectedSize] = useState('P');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Contador Regressivo do Drop
  const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 14, minutes: 38, seconds: 45 });

  // Formulário VIP / Influencer
  const [vipName, setVipName] = useState('');
  const [vipInsta, setVipInsta] = useState('');
  const [vipRole, setVipRole] = useState('Comprar Look Exclusivo');
  const [vipReach, setVipReach] = useState('10k - 50k seguidores');

  // Função corrigida para tocar acordes suaves e audíveis de Jazz Lounge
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
      gain.gain.linearRampToValueAtTime(0.06, startTime + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 3.4);

      osc.connect(gain);
      gain.connect(filter);

      osc.start(startTime);
      osc.stop(startTime + 3.5);
    });
  };

  const startJazz = async () => {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      if (chordIntervalRef.current) {
        clearInterval(chordIntervalRef.current);
      }

      setIsPlayingJazz(true);
      playJazzChord(ctx, JAZZ_CHORDS[chordStepRef.current % JAZZ_CHORDS.length]);
      chordStepRef.current += 1;

      chordIntervalRef.current = setInterval(() => {
        if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
          playJazzChord(audioCtxRef.current, JAZZ_CHORDS[chordStepRef.current % JAZZ_CHORDS.length]);
          chordStepRef.current += 1;
        }
      }, 3400);
    } catch {
      setIsPlayingJazz(false);
    }
  };

  const stopJazz = () => {
    setIsPlayingJazz(false);
    if (chordIntervalRef.current) {
      clearInterval(chordIntervalRef.current);
      chordIntervalRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend();
    }
  };

  const toggleJazz = () => {
    if (isPlayingJazz) {
      stopJazz();
    } else {
      startJazz();
    }
  };

  useEffect(() => {
    return () => {
      if (chordIntervalRef.current) clearInterval(chordIntervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  // Preloader de 1.1s
  useEffect(() => {
    const timer = setTimeout(() => setShowPreloader(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  // Contador dinâmico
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

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const openWhatsApp = (message: string) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyVipLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ rotateX: -y * 18, rotateY: x * 18 });
  };

  const handleCardLeave = () => {
    setCardTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleVipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vipName || !vipInsta) return;
    const msg =
      `✨ *SOLICITAÇÃO VIP — PRIVÉ CLOSET*\n\n` +
      `• *Nome:* ${vipName}\n` +
      `• *Perfil:* ${vipInsta}\n` +
      `• *Objetivo:* ${vipRole}\n` +
      (vipRole !== 'Comprar Look Exclusivo' ? `• *Alcance:* ${vipReach}\n` : '') +
      `\nVim pelo site oficial e gostaria de atendimento!`;
    openWhatsApp(msg);
  };

  return (
    <div className="min-h-screen bg-[#060504] text-stone-100 relative overflow-hidden pb-20 md:pb-0 selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* TELA DE ABERTURA (PRELOADER) */}
      {showPreloader && (
        <div className="fixed inset-0 z-50 bg-[#050403] flex flex-col items-center justify-center transition-opacity duration-500">
          <span className="text-5xl md:text-6xl font-serif italic text-gold-gradient font-bold mb-3 animate-pulse">
            PC
          </span>
          <span className="text-xs uppercase tracking-[0.45em] text-amber-300/90">
            PRIVÉ CLOSET
          </span>
        </div>
      )}

      {/* FUNDO VIVO: Ondas de Seda Dourada + Holofotes */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="animate-silk absolute -top-24 -left-32 w-[140vw] h-[520px] blur-[90px] opacity-65"
          style={{
            background: 'linear-gradient(90deg, rgba(212,175,55,0.35) 0%, rgba(140,98,24,0.18) 45%, rgba(230,194,83,0.32) 100%)',
          }}
        />
        <div
          className="animate-silk absolute bottom-[-120px] -right-24 w-[130vw] h-[480px] blur-[100px] opacity-55"
          style={{
            animationDelay: '-6s',
            background: 'linear-gradient(90deg, rgba(153,101,21,0.30) 0%, rgba(212,175,55,0.28) 50%, transparent 100%)',
          }}
        />
        <div
          className="animate-spotlight absolute -top-16 left-[12%] w-[320px] h-[115vh] blur-2xl"
          style={{
            background: 'linear-gradient(180deg, rgba(255,243,176,0.26) 0%, rgba(212,175,55,0.06) 60%, transparent 100%)',
            clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)',
          }}
        />
        <div
          className="animate-spotlight absolute -top-16 right-[14%] w-[340px] h-[115vh] blur-2xl"
          style={{
            animationDelay: '-4.5s',
            background: 'linear-gradient(180deg, rgba(230,194,83,0.24) 0%, rgba(153,101,21,0.05) 60%, transparent 100%)',
            clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)',
          }}
        />
      </div>

      {/* CHUVA DE GLITTER DOURADO CAINDO */}
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
        {GLITTER_FLAKES.map((g, index) => (
          <span
            key={index}
            className={`glitter-flake ${g.shape}`}
            style={{
              left: g.left,
              width: `${g.size}px`,
              height: `${g.size}px`,
              animationDuration: g.duration,
              animationDelay: g.delay,
            }}
          />
        ))}
      </div>

      {/* Luz Interativa no Mouse */}
      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(230, 194, 83, 0.18), transparent 70%)`,
        }}
      />

      {/* BARRA SUPERIOR DE CONTAGEM REGRESSIVA DO DROP */}
      <div className="relative z-40 bg-amber-950/60 border-b border-amber-500/25 py-2 px-4 text-center backdrop-blur-md">
        <p className="text-[11px] uppercase tracking-[0.22em] text-amber-200 flex flex-wrap items-center justify-center gap-2">
          <span>✦ Próximo Drop Exclusivo em:</span>
          <span className="font-mono font-bold text-amber-300">
            {String(timeLeft.days).padStart(2, '0')}d : {String(timeLeft.hours).padStart(2, '0')}h :{' '}
            {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s
          </span>
        </p>
      </div>

      {/* NAVBAR COM PLAYER JAZZ LOUNGE (CONFORME DIRETRIZES DO GOOGLE: SOM APENAS SOB CLIQUE) */}
      <nav className="sticky top-0 z-40 border-b border-amber-500/20 bg-black/65 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <span className="text-lg md:text-2xl font-serif tracking-[0.22em] uppercase text-gold-gradient font-semibold">
            PRIVÉ CLOSET
          </span>

          <div className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-stone-300">
            <a href="#vibes" className="hover:text-amber-300 transition">Curadoria</a>
            <a href="#musas" className="hover:text-amber-300 transition">Visto na Noite</a>
            <a href="#influencer" className="hover:text-amber-300 transition">Influencers</a>
            <a href="#experiencia" className="hover:text-amber-300 transition">Entrega Express</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleJazz}
              aria-label={isPlayingJazz ? 'Pausar música ambiente' : 'Ativar música ambiente'}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full border text-[10px] uppercase tracking-widest transition cursor-pointer ${
                isPlayingJazz
                  ? 'border-amber-400 bg-amber-500/25 text-amber-200 shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                  : 'border-amber-500/35 bg-black/60 text-stone-300 hover:text-amber-300 hover:border-amber-400/60'
              }`}
            >
              <span className="flex items-end gap-0.5 h-3">
                <span className={`w-0.5 bg-amber-300 transition-all ${isPlayingJazz ? 'h-3 animate-pulse' : 'h-1.5'}`} />
                <span className={`w-0.5 bg-amber-300 transition-all ${isPlayingJazz ? 'h-2 animate-bounce' : 'h-2.5'}`} />
                <span className={`w-0.5 bg-amber-300 transition-all ${isPlayingJazz ? 'h-3 animate-pulse' : 'h-1'}`} />
              </span>
              <span>{isPlayingJazz ? 'Som On' : 'Jazz Lounge'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                openWhatsApp('Oi! Vim pelo site do PRIVÉ CLOSET e quero atendimento VIP para ver as peças disponíveis.')
              }
              className="btn-gold-solid px-5 py-2.5 rounded-full text-black text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              Concierge VIP
            </button>
          </div>
        </div>
      </nav>

      {/* HERO EM DUAS COLUNAS */}
      <section className="relative z-20 max-w-7xl mx-auto px-6 pt-12 pb-20 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* COLUNA ESQUERDA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-vip mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-amber-200">
                Envio Express Hoje (SP e Região) • Todo Brasil
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-serif font-normal tracking-tight leading-[1.08] text-white mb-6">
              O CLOSET SECRETO <br />
              DAS <span className="text-gold-gradient italic">PRESENÇAS VIP.</span>
            </h1>

            <p className="text-stone-300 text-base md:text-lg max-w-xl font-light leading-relaxed mb-8">
              Moda exclusiva para dominar a noite nos camarotes mais disputados e looks de impacto para o seu dia a dia. Peças selecionadas para quem nasceu para ser notada.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#vibes"
                className="btn-gold-solid px-8 py-4 rounded-full text-black font-bold text-xs uppercase tracking-[0.2em]"
              >
                Escolher Meu Look
              </a>
              <a
                href="#influencer"
                className="px-8 py-4 rounded-full border border-amber-400/50 bg-black/50 text-amber-200 font-semibold text-xs uppercase tracking-[0.2em] hover:bg-amber-400/15 transition"
              >
                Sou Influencer / VIP
              </a>
            </div>

            {/* CARTÃO VIP #001-PRIVÉ COM BOTÃO DE COPIAR LINK */}
            <div
              id="passe"
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{
                transform: `perspective(900px) rotateX(${cardTilt.rotateX}deg) rotateY(${cardTilt.rotateY}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="w-full max-w-md vip-card-metal rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="flex justify-between items-center mb-5">
                <span className="text-sm font-mono tracking-widest text-amber-200/90 font-semibold">
                  #001-PRIVÉ
                </span>
                <button
                  type="button"
                  onClick={handleCopyVipLink}
                  className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 hover:bg-amber-400 hover:text-black transition cursor-pointer"
                >
                  {copiedLink ? '✓ Link Copiado!' : 'Copiar Link VIP'}
                </button>
              </div>

              <div className="flex items-center justify-between my-3">
                <div className="w-11 h-8 rounded-md bg-gradient-to-br from-amber-200 via-amber-500 to-amber-800 border border-amber-200/60 shadow-inner" />
                <span className="text-4xl font-serif italic text-gold-gradient font-bold tracking-tighter select-none">
                  PC
                </span>
              </div>

              <div className="flex justify-between items-end mt-5 pt-3 border-t border-amber-400/20">
                <span className="text-[11px] uppercase tracking-[0.28em] text-stone-300">
                  VIP MEMBER PASS
                </span>
                <span className="text-[10px] uppercase tracking-widest text-amber-400">
                  PRIVÉ CLOSET
                </span>
              </div>
            </div>
          </div>

          {/* COLUNA DIREITA: Vitrine Digital Abstrata */}
          <div className="lg:col-span-5">
            <div className="glass-vip rounded-3xl p-6 md:p-8 relative overflow-hidden border border-amber-400/35">
              <div className="absolute -top-20 -right-20 w-56 h-56 bg-amber-400/25 rounded-full blur-3xl" />
              
              <div className="flex items-center justify-between border-b border-amber-500/20 pb-4 mb-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-amber-400">
                    Acervo Privado
                  </p>
                  <h3 className="text-lg font-serif text-white">
                    Nightlife & Dia a Dia
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[10px] uppercase tracking-widest font-semibold">
                  Pronta Entrega
                </span>
              </div>

              <div className="space-y-4">
                {[
                  {
                    tag: 'DROP 01 • CAMAROTE',
                    title: 'Coleção Midnight Gold',
                    info: 'Vestidos de brilho metálico e recortes exclusivos para festas VIP.',
                    vibeTarget: 'Camarote & Club',
                  },
                  {
                    tag: 'DROP 02 • FLASH & REELS',
                    title: 'Seleção Influencer Edit',
                    info: 'Peças de alto impacto visual desenhadas para câmeras e holofotes.',
                    vibeTarget: 'Shooting & Conteúdo',
                  },
                  {
                    tag: 'CASUAL CHIC • COLEÇÃO ESSENCIAL',
                    title: 'Dia a Dia',
                    info: 'Conjuntos modernos, peças versáteis e looks estilosos para você arrasar na rotina.',
                    vibeTarget: 'Dia a Dia',
                  },
                ].map((slot, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setSelectedVibe(slot.vibeTarget);
                      document.getElementById('vibes')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="p-4 rounded-2xl bg-black/55 border border-amber-500/20 hover:border-amber-400/60 transition group cursor-pointer"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-amber-400 font-semibold">
                        {slot.tag}
                      </span>
                      <span className="text-xs text-amber-300 group-hover:translate-x-1 transition">
                        →
                      </span>
                    </div>
                    <h4 className="text-base font-semibold text-white">{slot.title}</h4>
                    <p className="text-xs text-stone-400 mt-1">{slot.info}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-amber-500/20 flex items-center justify-between text-xs text-stone-300">
                <span>Envio Rápido via Motoboy / Correios</span>
                <a href="#vibes" className="text-amber-300 font-semibold hover:underline">
                  Filtrar Tamanho →
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FAIXA INFINITA ANIMADA */}
      <div className="relative z-20 border-y border-amber-500/25 bg-black/60 backdrop-blur-md py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 text-xs md:text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
          <span>✦ PRIVÉ CLOSET</span>
          <span>✦ PRESENÇA VIP</span>
          <span>✦ LOOKS DIA A DIA</span>
          <span>✦ ENVIO EXPRESS HOJE</span>
          <span>✦ DROPS EXCLUSIVOS</span>
          <span>✦ PRIVÉ CLOSET</span>
          <span>✦ PRESENÇA VIP</span>
          <span>✦ LOOKS DIA A DIA</span>
          <span>✦ ENVIO EXPRESS HOJE</span>
          <span>✦ DROPS EXCLUSIVOS</span>
        </div>
      </div>

      {/* SEÇÃO: TRIAGEM INTELIGENTE */}
      <section id="vibes" className="relative z-20 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-amber-400">
            Atendimento Rápido
          </span>
          <h2 className="text-3xl md:text-5xl font-serif mt-2">
            Monte seu pedido em <span className="text-gold-gradient italic">10 segundos</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {['Camarote & Club', 'Dia a Dia', 'Red Carpet & Gala', 'After Party', 'Shooting & Conteúdo'].map((vibe) => (
            <button
              key={vibe}
              type="button"
              onClick={() => setSelectedVibe(vibe)}
              className={`px-6 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition duration-300 cursor-pointer ${
                selectedVibe === vibe
                  ? 'btn-gold-solid text-black'
                  : 'glass-vip text-stone-300 hover:text-amber-300'
              }`}
            >
              {vibe}
            </button>
          ))}
        </div>

        <div className="glass-vip rounded-3xl p-8 md:p-12 max-w-4xl mx-auto text-center">
          <span className="inline-block text-xs uppercase tracking-[0.25em] text-amber-400 mb-3">
            Seleção: {selectedVibe}
          </span>
          <h3 className="text-2xl md:text-4xl font-serif text-white mb-4">
            {selectedVibe === 'Camarote & Club' && 'Brilho intenso, recortes estratégicos e presença magnética.'}
            {selectedVibe === 'Dia a Dia' && 'Peças versáteis, conjuntos estilosos e caimento impecável para o seu dia.'}
            {selectedVibe === 'Red Carpet & Gala' && 'Silhuetas esculturais que roubam todos os flashes na entrada.'}
            {selectedVibe === 'After Party' && 'Atitude ousada, conforto premium e estética noturna impecável.'}
            {selectedVibe === 'Shooting & Conteúdo' && 'Peças statement pensadas para viralizar nos Reels e Stories.'}
          </h3>

          <div className="my-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="text-xs uppercase tracking-[0.2em] text-stone-300">
                Seu Tamanho:
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                className="text-[11px] uppercase tracking-widest text-amber-300 underline hover:text-amber-200 cursor-pointer"
              >
                {showSizeGuide ? 'Fechar Medidas' : 'Guia de Medidas'}
              </button>
            </div>

            <div className="flex justify-center gap-3">
              {['PP', 'P', 'M', 'G'].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-xl font-bold text-sm transition cursor-pointer ${
                    selectedSize === size
                      ? 'btn-gold-solid text-black'
                      : 'bg-black/60 border border-amber-500/30 text-stone-300 hover:border-amber-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            {showSizeGuide && (
              <div className="mt-5 p-4 rounded-2xl bg-black/80 border border-amber-400/30 max-w-md mx-auto text-xs text-stone-300 grid grid-cols-4 gap-2">
                <div><strong className="text-amber-300 block">PP (34/36)</strong>Busto 82cm</div>
                <div><strong className="text-amber-300 block">P (36/38)</strong>Busto 88cm</div>
                <div><strong className="text-amber-300 block">M (40)</strong>Busto 94cm</div>
                <div><strong className="text-amber-300 block">G (42)</strong>Busto 100cm</div>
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
            className="btn-gold-solid inline-block px-9 py-4 rounded-full text-black text-xs font-bold uppercase tracking-[0.2em] cursor-pointer"
          >
            Ver Peças ({selectedVibe} • Tam. {selectedSize}) no WhatsApp
          </button>
        </div>
      </section>

      {/* HALL DAS MUSAS */}
      <section id="musas" className="relative z-20 max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-amber-400">
            Comunidade & Presença
          </span>
          <h2 className="text-2xl md:text-4xl font-serif mt-2">
            Visto nos <span className="text-gold-gradient italic">Melhores Camarotes</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { handle: '@embaixadora.vip', tag: 'Camarote Exclusive • SP', quote: '“Look impecável entregue no mesmo dia.”' },
            { handle: '@presenca.oficial', tag: 'After Party • VIP', quote: '“Todos perguntaram de onde era o vestido.”' },
            { handle: '@musa.privé', tag: 'Shooting & Reels', quote: '“Caimento perfeito e brilho surreal na câmera.”' },
            { handle: '@sua.marca.aqui', tag: 'Vaga Aberta • Collab', quote: '“Seja a próxima presença VIP do Privé Club.”' },
          ].map((item, idx) => (
            <div key={idx} className="glass-vip rounded-2xl p-6 text-left flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-amber-400 font-semibold">
                  {item.tag}
                </span>
                <p className="text-base font-bold text-white mt-1">{item.handle}</p>
                <p className="text-xs text-stone-300/85 italic mt-3">{item.quote}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-amber-500/15 flex items-center justify-between text-[10px] text-amber-300 uppercase tracking-widest">
                <span>Verified VIP</span>
                <span>✦</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEÇÃO: COMO FUNCIONA */}
      <section id="experiencia" className="relative z-20 max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Escolha sem Burocracia',
              desc: 'Selecione a ocasião e o seu tamanho aqui no site e receba as fotos reais disponíveis direto no WhatsApp.',
            },
            {
              step: '02',
              title: 'Entrega Expressa Hoje',
              desc: 'Envio rápido via motoboy para salvar seu look de última hora ou despacho ágil para todo o Brasil.',
            },
            {
              step: '03',
              title: 'Exclusividade Real',
              desc: 'Peças de grade limitada — tanto para festas VIP quanto para o dia a dia — para você não encontrar igual.',
            },
          ].map((item) => (
            <div key={item.step} className="glass-vip rounded-2xl p-8">
              <span className="text-3xl font-serif italic text-gold-gradient font-bold">
                {item.step}
              </span>
              <h3 className="text-xl font-bold text-white mt-4 mb-3">{item.title}</h3>
              <p className="text-stone-300/85 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEÇÃO: CREDENCIAMENTO VIP & INFLUENCERS */}
      <section id="influencer" className="relative z-20 max-w-4xl mx-auto px-6 py-20">
        <div className="vip-card-metal rounded-3xl p-8 md:p-14">
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-[0.3em] text-amber-300">
              Lista Exclusiva & Parcerias
            </span>
            <h2 className="text-3xl md:text-5xl font-serif mt-2 mb-4">
              Entre para o <span className="text-gold-gradient italic">Privé Club</span>
            </h2>
            <p className="text-stone-300 text-sm md:text-base max-w-lg mx-auto">
              Preencha rápido abaixo para receber o catálogo VIP ou solicitar parceria como Presença VIP / Influencer.
            </p>
          </div>

          <form onSubmit={handleVipSubmit} className="space-y-4 max-w-md mx-auto">
            <input
              type="text"
              required
              placeholder="Seu Nome Artístico ou Completo"
              value={vipName}
              onChange={(e) => setVipName(e.target.value)}
              className="w-full px-5 py-4 rounded-xl bg-black/75 border border-amber-500/35 text-white placeholder-stone-400 text-sm focus:outline-none focus:border-amber-300 transition"
            />
            <input
              type="text"
              required
              placeholder="Seu @ do Instagram ou TikTok"
              value={vipInsta}
              onChange={(e) => setVipInsta(e.target.value)}
              className="w-full px-5 py-4 rounded-xl bg-black/75 border border-amber-500/35 text-white placeholder-stone-400 text-sm focus:outline-none focus:border-amber-300 transition"
            />

            <select
              value={vipRole}
              onChange={(e) => setVipRole(e.target.value)}
              className="w-full px-5 py-4 rounded-xl bg-black/85 border border-amber-500/35 text-stone-200 text-sm focus:outline-none focus:border-amber-300 transition"
            >
              <option value="Comprar Look Exclusivo">Quero Comprar Looks Exclusivos</option>
              <option value="Parceria Presença VIP / Modelo">Sou Presença VIP / Modelo (Parceria)</option>
              <option value="Parceria Influencer / Divulgação">Sou Influencer (Divulgação / Permuta)</option>
            </select>

            {vipRole !== 'Comprar Look Exclusivo' && (
              <select
                value={vipReach}
                onChange={(e) => setVipReach(e.target.value)}
                className="w-full px-5 py-4 rounded-xl bg-black/85 border border-amber-500/35 text-stone-200 text-sm focus:outline-none focus:border-amber-300 transition"
              >
                <option value="Até 10k seguidores">Alcance: Até 10k seguidores</option>
                <option value="10k - 50k seguidores">Alcance: 10k a 50k seguidores</option>
                <option value="50k - 200k seguidores">Alcance: 50k a 200k seguidores</option>
                <option value="+200k seguidores">Alcance: +200k seguidores</option>
              </select>
            )}

            <button
              type="submit"
              className="btn-gold-solid w-full py-4 rounded-xl text-black font-bold text-xs uppercase tracking-[0.25em] cursor-pointer"
            >
              Enviar Direto no WhatsApp VIP
            </button>
          </form>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="relative z-20 border-t border-amber-500/20 pt-14 pb-10 px-6 text-center overflow-hidden">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-6">
          © {new Date().getFullYear()} PRIVÉ CLOSET — Todos os direitos reservados
        </p>
        <div className="text-[11vw] font-serif tracking-widest uppercase leading-none text-gold-gradient opacity-35 select-none">
          PRIVÉ CLOSET
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE DE WHATSAPP LUXO (DESKTOP) */}
      <button
        type="button"
        onClick={() =>
          openWhatsApp('Oi! Vim pelo site do PRIVÉ CLOSET e gostaria de falar com o Concierge VIP.')
        }
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-3 px-6 py-3.5 rounded-full vip-card-metal border border-amber-400/60 text-amber-200 text-xs font-bold uppercase tracking-widest hover:scale-105 transition cursor-pointer"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
        Concierge VIP
      </button>

      {/* BARRA INFERIOR ESTILO APP (CELULAR) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-black/85 backdrop-blur-xl border-t border-amber-500/30 px-4 py-3 flex items-center justify-around text-[10px] uppercase tracking-widest">
        <a href="#vibes" className="text-stone-300 hover:text-amber-300 font-semibold">
          Drops & Looks
        </a>
        <a href="#influencer" className="text-stone-300 hover:text-amber-300 font-semibold">
          Área VIP
        </a>
        <button
          type="button"
          onClick={() =>
            openWhatsApp('Oi! Vim pelo site do PRIVÉ CLOSET e quero ver os looks disponíveis.')
          }
          className="btn-gold-solid px-4 py-2 rounded-full text-black font-bold"
        >
          WhatsApp VIP
        </button>
      </div>
    </div>
  );
}