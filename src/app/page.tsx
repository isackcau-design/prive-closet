'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
const OFFICIAL_RECEIVER = process.env.NEXT_PUBLIC_OFFICIAL_RECEIVER || 'PRIVÉ CLOSET OFICIAL';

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

const JAZZ_CHORDS = [
  [174.61, 220.0, 261.63, 329.63],
  [164.81, 196.0, 246.94, 293.66],
  [146.83, 174.61, 220.0, 261.63],
  [196.0, 246.94, 293.66, 329.63],
];

const LOOKBOOK_ITEMS = [
  {
    code: 'LOOK #001',
    name: 'Vestido Midnight Gold',
    category: 'Camarote & Club',
    badge: 'Últimas 2 peças',
    modelHandle: '@musa.privé',
    description: 'Recorte estratégico na cintura com brilho metálico pensado para flashes e camarote.',
    sizes: ['PP', 'P', 'M'],
    imageMain: '/looks/look-1.jpg',
    imageAlt: '/looks/look-1-b.jpg',
  },
  {
    code: 'LOOK #002',
    name: 'Conjunto Lumière Chic',
    category: 'Dia a Dia',
    badge: 'Garimpo Exclusivo',
    modelHandle: '@embaixadora.vip',
    description: 'Caimento estruturado de alta elasticidade para dominar a rotina com estética VIP.',
    sizes: ['P', 'M', 'G'],
    imageMain: '/looks/look-2.jpg',
    imageAlt: '/looks/look-2-b.jpg',
  },
  {
    code: 'LOOK #003',
    name: 'Macacão Obsidiana VIP',
    category: 'Camarote & Club',
    badge: 'Drop Relâmpago',
    modelHandle: '@presenca.oficial',
    description: 'Modelagem escultural que valoriza a silhueta e garante presença magnética na noite.',
    sizes: ['PP', 'P', 'M', 'G'],
    imageMain: '/looks/look-3.jpg',
    imageAlt: '/looks/look-3-b.jpg',
  },
  {
    code: 'LOOK #004',
    name: 'Set Riviera Casual',
    category: 'Dia a Dia',
    badge: 'Novo no Acervo',
    modelHandle: '@musa.privé',
    description: 'Peça versátil e leve para almoços, viagens e gravação de conteúdo diurno.',
    sizes: ['P', 'M'],
    imageMain: '/looks/look-4.jpg',
    imageAlt: '/looks/look-4-b.jpg',
  },
];

const STORIES_SCRIPT_TEXT =
  '✨ Chegou meu acesso VIP do @privecloset! Curadoria exclusiva para camarote e dia a dia com entrega expressa hoje em SP. Garanta o seu look no link oficial! 🥂🖤';

function VipUrlReader({ onVipParam }: { onVipParam: (handle: string) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const vipParam = searchParams.get('vip');
    if (vipParam) {
      const cleaned = vipParam.replace(/[<>]/g, '').trim().slice(0, 28);
      if (cleaned) onVipParam(cleaned);
    }
  }, [searchParams, onVipParam]);
  return null;
}

export default function PriveClosetHome() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 600, y: 350 });
  const [cardTilt, setCardTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [cardSheen, setCardSheen] = useState({ x: 50, y: 50, active: false });
  const [copiedLink, setCopiedLink] = useState(false);

  // Passe VIP Personalizado & Selo de Presença Confirmada
  const [customHandle, setCustomHandle] = useState('');
  const [isConfirmedGuest, setIsConfirmedGuest] = useState(false);
  const [downloadingPass, setDownloadingPass] = useState(false);

  // Lookbook Interativo
  const [lookFilter, setLookFilter] = useState('Todos');
  const [lookSizes, setLookSizes] = useState<Record<string, string>>({
    'LOOK #001': 'P',
    'LOOK #002': 'M',
    'LOOK #003': 'P',
    'LOOK #004': 'P',
  });
  const [hoveredLook, setHoveredLook] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  // Modal LGPD / Segurança / Kit Mídia & Permuta
  const [legalModal, setLegalModal] = useState<'privacy' | 'security' | 'mediaKit' | null>(null);

  // Jazz Lounge + Toque Metálico Sutil
  const [isPlayingJazz, setIsPlayingJazz] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const chordIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const chordStepRef = useRef(0);

  // Triagem Rápida
  const [selectedVibe, setSelectedVibe] = useState('Camarote & Club');
  const [selectedSize, setSelectedSize] = useState('P');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Contador Regressivo
  const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 14, minutes: 38, seconds: 45 });

  // Formulário VIP + Indicação de Amiga + Anti-Spam
  const [vipName, setVipName] = useState('');
  const [vipInsta, setVipInsta] = useState('');
  const [vipRole, setVipRole] = useState('Comprar Look Exclusivo');
  const [vipReach, setVipReach] = useState('10k - 50k seguidores');
  const [friendInsta, setFriendInsta] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [lastSubmitTime, setLastSubmitTime] = useState(0);
  const [spamWarning, setSpamWarning] = useState('');
  const [copiedScript, setCopiedScript] = useState(false);

  const playMetallicChime = () => {
    if (!isPlayingJazz || !audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
    try {
      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1318.5, now);
      osc.frequency.exponentialRampToValueAtTime(1760, now + 0.08);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch {
      // Ignora bloqueio de áudio se ocorrer
    }
  };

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
      if (chordIntervalRef.current) clearInterval(chordIntervalRef.current);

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
    if (isPlayingJazz) stopJazz();
    else startJazz();
  };

  useEffect(() => {
    return () => {
      if (chordIntervalRef.current) clearInterval(chordIntervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowPreloader(false), 1100);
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

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const sanitizeInput = (val: string) => val.replace(/[<>]/g, '').trim();

  const openWhatsApp = (message: string) => {
    playMetallicChime();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyVipLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    playMetallicChime();
    if (typeof window !== 'undefined') {
      const baseUrl = `${window.location.origin}${window.location.pathname}`;
      const shareUrl = customHandle.trim()
        ? `${baseUrl}?vip=${encodeURIComponent(customHandle.trim())}`
        : baseUrl;
      navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleCopyStoriesScript = () => {
    playMetallicChime();
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(STORIES_SCRIPT_TEXT);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2600);
    }
  };

  const handleDownloadStoriesPass = (e: React.MouseEvent) => {
    e.stopPropagation();
    playMetallicChime();
    setDownloadingPass(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#060504';
      ctx.fillRect(0, 0, 1080, 1920);

      const radial = ctx.createRadialGradient(540, 960, 80, 540, 960, 820);
      radial.addColorStop(0, 'rgba(212, 175, 55, 0.28)');
      radial.addColorStop(1, 'rgba(6, 5, 4, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, 1080, 1920);

      ctx.strokeStyle = 'rgba(230, 194, 83, 0.45)';
      ctx.lineWidth = 4;
      ctx.strokeRect(64, 64, 952, 1792);

      ctx.fillStyle = '#e6c253';
      ctx.font = '600 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isConfirmedGuest ? '✦ CONVIDADA OFICIAL • DROP SP ✦' : '✦ ACESSO EXCLUSIVO • DROP VIP ✦',
        540,
        260
      );

      ctx.fillStyle = '#fff3b0';
      ctx.font = 'bold 74px Georgia, serif';
      ctx.fillText('PRIVÉ CLOSET', 540, 360);

      const cardX = 110;
      const cardY = 640;
      const cardW = 860;
      const cardH = 540;

      const cardGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
      cardGrad.addColorStop(0, '#1f1a12');
      cardGrad.addColorStop(0.5, '#120f0a');
      cardGrad.addColorStop(1, '#2a2113');

      ctx.fillStyle = cardGrad;
      ctx.fillRect(cardX, cardY, cardW, cardH);

      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 3;
      ctx.strokeRect(cardX, cardY, cardW, cardH);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#f5d061';
      ctx.font = 'bold 28px monospace';
      ctx.fillText('#001-PRIVÉ', cardX + 55, cardY + 85);

      ctx.textAlign = 'right';
      ctx.fillStyle = isConfirmedGuest ? '#f5d061' : '#a8a29e';
      ctx.font = '600 22px sans-serif';
      ctx.fillText(
        isConfirmedGuest ? 'PRESENÇA CONFIRMADA' : 'VERIFIED MEMBER',
        cardX + cardW - 55,
        cardY + 85
      );

      ctx.textAlign = 'center';
      ctx.fillStyle = '#e6c253';
      ctx.font = 'italic bold 130px Georgia, serif';
      ctx.fillText('PC', 540, cardY + 275);

      const formattedHandle = customHandle.trim()
        ? customHandle.trim().startsWith('@')
          ? customHandle.trim().toUpperCase()
          : `@${customHandle.trim().toUpperCase()}`
        : '@PRESENCA.VIP';

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 40px monospace';
      ctx.fillText(formattedHandle, 540, cardY + 395);

      ctx.fillStyle = '#d4af37';
      ctx.font = '600 22px sans-serif';
      ctx.fillText(
        isConfirmedGuest
          ? 'CONVIDADA OFICIAL — DROP SP'
          : 'VIP MEMBER PASS • NIGHTLIFE & DIA A DIA',
        540,
        cardY + 465
      );

      ctx.fillStyle = '#d6d3d1';
      ctx.font = '32px sans-serif';
      ctx.fillText('Marque @privecloset e garanta seu look VIP', 540, 1440);

      ctx.fillStyle = '#e6c253';
      ctx.font = 'bold 28px monospace';
      ctx.fillText(window.location.host.toUpperCase(), 540, 1510);

      const link = document.createElement('a');
      link.download = `passe-vip-${formattedHandle.replace('@', '').toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setTimeout(() => setDownloadingPass(false), 600);
    }
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    const x = relX - 0.5;
    const y = relY - 0.5;
    setCardTilt({ rotateX: -y * 16, rotateY: x * 16 });
    setCardSheen({ x: relX * 100, y: relY * 100, active: true });
  };

  const handleCardLeave = () => {
    setCardTilt({ rotateX: 0, rotateY: 0 });
    setCardSheen((prev) => ({ ...prev, active: false }));
  };

  const handleToggleCardStatus = () => {
    playMetallicChime();
    setIsConfirmedGuest((prev) => !prev);
  };

  const handleVipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Trava invisível Honeypot (bloqueia bots)
    if (honeypot.trim() !== '') return;

    // Cooldown anti-spam de 15 segundos
    const now = Date.now();
    if (now - lastSubmitTime < 15000) {
      setSpamWarning('Aguarde alguns segundos antes de enviar outra solicitação.');
      return;
    }
    setSpamWarning('');

    const cleanName = sanitizeInput(vipName);
    const cleanInsta = sanitizeInput(vipInsta);
    const cleanFriend = sanitizeInput(friendInsta);
    if (!cleanName || !cleanInsta) return;

    setLastSubmitTime(now);

    const msg =
      `✨ *SOLICITAÇÃO VIP — PRIVÉ CLOSET*\n\n` +
      `• *Nome:* ${cleanName}\n` +
      `• *Perfil:* ${cleanInsta}\n` +
      `• *Objetivo:* ${vipRole}\n` +
      (vipRole === 'Traga uma Amiga VIP (Prioridade no Drop)' && cleanFriend
        ? `• *Amiga Indicada:* ${cleanFriend}\n`
        : '') +
      (vipRole === 'Parceria Presença VIP / Modelo' || vipRole === 'Parceria Influencer / Divulgação'
        ? `• *Alcance:* ${vipReach}\n`
        : '') +
      `\nVim pelo site oficial e gostaria de atendimento!`;
    openWhatsApp(msg);
  };

  const filteredLooks =
    lookFilter === 'Todos'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === lookFilter);

  const formattedCustomHandle = customHandle.trim()
    ? customHandle.trim().startsWith('@')
      ? customHandle.trim().toUpperCase()
      : `@${customHandle.trim().toUpperCase()}`
    : '';

  const defaultPassLabel = isConfirmedGuest ? 'CONVIDADA OFICIAL — DROP SP' : 'VIP MEMBER PASS';
  const displayHandle = formattedCustomHandle || defaultPassLabel;

  return (
    <div className="min-h-screen bg-[#060504] text-stone-100 relative overflow-hidden pb-20 md:pb-0 selection:bg-amber-500/30 selection:text-amber-200">
      <Suspense fallback={null}>
        <VipUrlReader onVipParam={setCustomHandle} />
      </Suspense>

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

      {/* FUNDO VIVO */}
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

      {/* CHUVA DE GLITTER */}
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

      {/* BARRA SUPERIOR DE CONTAGEM REGRESSIVA */}
      <div className="relative z-40 bg-amber-950/60 border-b border-amber-500/25 py-2 px-4 text-center backdrop-blur-md">
        <p className="text-[11px] uppercase tracking-[0.22em] text-amber-200 flex flex-wrap items-center justify-center gap-2">
          <span>✦ Próximo Drop Exclusivo em:</span>
          <span className="font-mono font-bold text-amber-300">
            {String(timeLeft.days).padStart(2, '0')}d : {String(timeLeft.hours).padStart(2, '0')}h :{' '}
            {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s
          </span>
        </p>
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 border-b border-amber-500/20 bg-black/65 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <span className="text-lg md:text-2xl font-serif tracking-[0.22em] uppercase text-gold-gradient font-semibold">
            PRIVÉ CLOSET
          </span>

          <div className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-stone-300">
            <a href="#lookbook" className="hover:text-amber-300 transition">Lookbook Modelos</a>
            <a href="#vibes" className="hover:text-amber-300 transition">Pedido Rápido</a>
            <a href="#musas" className="hover:text-amber-300 transition">Visto na Noite</a>
            <a href="#influencer" className="hover:text-amber-300 transition">Influencers</a>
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

      {/* HERO + GERADOR DE PASSE VIP PARA STORIES */}
      <section className="relative z-20 max-w-7xl mx-auto px-6 pt-12 pb-20 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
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
              Curadoria exclusiva para dominar a noite nos camarotes mais disputados e looks de impacto para o seu dia a dia. Peças selecionadas para quem nasceu para ser notada.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#lookbook"
                onClick={playMetallicChime}
                className="btn-gold-solid px-8 py-4 rounded-full text-black font-bold text-xs uppercase tracking-[0.2em]"
              >
                Ver Looks nas Modelos
              </a>
              <a
                href="#influencer"
                onClick={playMetallicChime}
                className="px-8 py-4 rounded-full border border-amber-400/50 bg-black/50 text-amber-200 font-semibold text-xs uppercase tracking-[0.2em] hover:bg-amber-400/15 transition"
              >
                Sou Influencer / VIP
              </a>
            </div>

            {/* CARTÃO VIP INTERATIVO #001-PRIVÉ */}
            <div
              id="passe"
              onClick={handleToggleCardStatus}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              title="Clique no cartão para alternar o selo de Presença Confirmada"
              style={{
                transform: `perspective(900px) rotateX(${cardTilt.rotateX}deg) rotateY(${cardTilt.rotateY}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="w-full max-w-md vip-card-metal rounded-2xl p-6 relative overflow-hidden cursor-pointer select-none"
            >
              {/* Reflexo Dinâmico de Ouro Escovado */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: cardSheen.active ? 1 : 0,
                  background: `radial-gradient(280px circle at ${cardSheen.x}% ${cardSheen.y}%, rgba(255, 243, 176, 0.22), rgba(212, 175, 55, 0.06) 45%, transparent 75%)`,
                }}
              />

              <div className="relative z-10 flex justify-between items-center mb-4">
                <span className="text-sm font-mono tracking-widest text-amber-200/90 font-semibold">
                  #001-PRIVÉ
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyVipLink}
                    className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/50 border border-amber-400/40 text-amber-200 hover:bg-amber-400 hover:text-black transition cursor-pointer"
                  >
                    {copiedLink ? '✓ Copiado' : 'Copiar Link'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadStoriesPass}
                    className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-amber-400 text-black font-bold hover:bg-amber-300 transition cursor-pointer"
                  >
                    {downloadingPass ? 'Gerando...' : 'Baixar p/ Stories'}
                  </button>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between my-3">
                <div className="w-11 h-8 rounded-md bg-gradient-to-br from-amber-200 via-amber-500 to-amber-800 border border-amber-200/60 shadow-inner" />
                <span className="text-4xl font-serif italic text-gold-gradient font-bold tracking-tighter select-none">
                  PC
                </span>
              </div>

              <div className="relative z-10 mt-4" onClick={(e) => e.stopPropagation()}>
                <input
                  type="text"
                  maxLength={28}
                  value={customHandle}
                  onChange={(e) => setCustomHandle(e.target.value)}
                  placeholder="Digite seu @ para personalizar seu Passe VIP..."
                  className="w-full px-3.5 py-2 rounded-lg bg-black/60 border border-amber-400/35 text-xs font-mono text-amber-200 placeholder-stone-400 focus:outline-none focus:border-amber-300"
                />
              </div>

              <div className="relative z-10 flex justify-between items-end mt-4 pt-3 border-t border-amber-400/20 gap-2">
                <div className="flex flex-col">
                  <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-white font-semibold">
                    {displayHandle}
                  </span>
                  {formattedCustomHandle && (
                    <span className="text-[9px] uppercase tracking-[0.2em] text-amber-300/90 mt-0.5">
                      {defaultPassLabel}
                    </span>
                  )}
                </div>
                <span className="text-[10px] uppercase tracking-widest text-amber-400 shrink-0">
                  {isConfirmedGuest ? '✦ PRESENÇA CONFIRMADA' : 'PRIVÉ CLOSET'}
                </span>
              </div>
            </div>
          </div>

          {/* COLUNA DIREITA */}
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
                    vibeTarget: 'Camarote & Club',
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
                      playMetallicChime();
                      setLookFilter(slot.vibeTarget);
                      document.getElementById('lookbook')?.scrollIntoView({ behavior: 'smooth' });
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
                <a href="#lookbook" className="text-amber-300 font-semibold hover:underline">
                  Ver Lookbook →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAIXA INFINITA */}
      <div className="relative z-20 border-y border-amber-500/25 bg-black/60 backdrop-blur-md py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 text-xs md:text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
          <span>✦ PRIVÉ CLOSET</span>
          <span>✦ PRESENÇA VIP</span>
          <span>✦ LOOKS DIA A DIA</span>
          <span>✦ CURADORIA EXCLUSIVA</span>
          <span>✦ ENVIO EXPRESS HOJE</span>
          <span>✦ PRIVÉ CLOSET</span>
          <span>✦ PRESENÇA VIP</span>
          <span>✦ LOOKS DIA A DIA</span>
          <span>✦ CURADORIA EXCLUSIVA</span>
          <span>✦ ENVIO EXPRESS HOJE</span>
        </div>
      </div>

      {/* LOOKBOOK EDITORIAL INTERATIVO */}
      <section id="lookbook" className="relative z-20 max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-amber-400">
              Curadoria Exclusiva • Edição Limitada
            </span>
            <h2 className="text-3xl md:text-5xl font-serif mt-2">
              Lookbook <span className="text-gold-gradient italic">Presenças VIP</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {['Todos', 'Camarote & Club', 'Dia a Dia'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playMetallicChime();
                  setLookFilter(cat);
                }}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold transition cursor-pointer ${
                  lookFilter === cat
                    ? 'btn-gold-solid text-black'
                    : 'glass-vip text-stone-300 hover:text-amber-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredLooks.map((item) => {
            const isHovered = hoveredLook === item.code;
            const currentSize = lookSizes[item.code] || item.sizes[0];
            const activeSrc = isHovered ? item.imageAlt : item.imageMain;
            const hasImgError = imgErrors[activeSrc];

            return (
              <div
                key={item.code}
                onMouseEnter={() => setHoveredLook(item.code)}
                onMouseLeave={() => setHoveredLook(null)}
                className="glass-vip rounded-3xl overflow-hidden flex flex-col justify-between border border-amber-500/25 hover:border-amber-400/70 transition duration-300 group"
              >
                <div className="relative aspect-[3/4] w-full bg-gradient-to-b from-[#17130c] via-[#0d0a07] to-black overflow-hidden">
                  {!hasImgError ? (
                    <img
                      src={activeSrc}
                      alt={`${item.name} vestido por ${item.modelHandle}`}
                      onError={() => setImgErrors((prev) => ({ ...prev, [activeSrc]: true }))}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative">
                      <div className="absolute inset-4 border border-amber-400/20 rounded-2xl pointer-events-none" />
                      <span className="text-4xl font-serif italic text-gold-gradient font-bold mb-2">
                        PC
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.28em] text-amber-300 mb-2">
                        {item.code}
                      </span>
                      <p className="text-xs text-stone-400 max-w-[180px]">
                        Foto da modelo ({item.imageMain})
                      </p>
                    </div>
                  )}

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-amber-400/40 text-[10px] uppercase tracking-widest text-amber-300 font-semibold">
                      {item.badge}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-black/75 text-[10px] font-mono text-stone-200">
                      {item.code}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                    <span className="text-amber-200 font-medium">{item.modelHandle}</span>
                    <span className="text-stone-400 text-[10px] uppercase">{item.category}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-serif text-white font-semibold">{item.name}</h3>
                    <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-amber-500/15">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] uppercase tracking-widest text-stone-400">
                        Tamanho:
                      </span>
                      <div className="flex gap-1.5">
                        {item.sizes.map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => setLookSizes((prev) => ({ ...prev, [item.code]: sz }))}
                            className={`w-7 h-7 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                              currentSize === sz
                                ? 'btn-gold-solid text-black'
                                : 'bg-black/60 border border-amber-500/30 text-stone-300 hover:border-amber-400'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openWhatsApp(
                          `✨ Olá! Vim pelo Lookbook do *PRIVÉ CLOSET*.\n\nQuero reservar o *${item.code} — ${item.name}* no tamanho *${currentSize}*.\nAinda está disponível?`
                        )
                      }
                      className="btn-gold-solid w-full py-3 rounded-xl text-black font-bold text-[11px] uppercase tracking-[0.18em] cursor-pointer"
                    >
                      Garantir Look ({currentSize})
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TRIAGEM INTELIGENTE */}
      <section id="vibes" className="relative z-20 max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-amber-400">
            Atendimento Personalizado
          </span>
          <h2 className="text-3xl md:text-5xl font-serif mt-2">
            Não achou o que queria? <span className="text-gold-gradient italic">Peça o Catálogo Completo</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {['Camarote & Club', 'Dia a Dia', 'Red Carpet & Gala', 'After Party', 'Shooting & Conteúdo'].map((vibe) => (
            <button
              key={vibe}
              type="button"
              onClick={() => {
                playMetallicChime();
                setSelectedVibe(vibe);
              }}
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
                `✨ Olá! Vim pelo site do *PRIVÉ CLOSET*.\n\nTenho interesse na seleção *${selectedVibe}* no tamanho *${selectedSize}*.\nPode me enviar as peças disponíveis no acervo hoje?`
              )
            }
            className="btn-gold-solid inline-block px-9 py-4 rounded-full text-black text-xs font-bold uppercase tracking-[0.2em] cursor-pointer"
          >
            Ver Acervo ({selectedVibe} • Tam. {selectedSize}) no WhatsApp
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

      {/* COMO FUNCIONA */}
      <section id="experiencia" className="relative z-20 max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Escolha sem Burocracia',
              desc: 'Selecione o look na vitrine ou escolha a ocasião e o seu tamanho para receber vídeos reais direto no WhatsApp.',
            },
            {
              step: '02',
              title: 'Pagamento 100% Seguro',
              desc: 'Transações realizadas exclusivamente via links criptografados certificados ou Pix oficial verificado.',
            },
            {
              step: '03',
              title: 'Entrega Expressa Hoje',
              desc: 'Envio rápido via motoboy em SP para salvar seu look de última hora ou despacho ágil para todo o Brasil.',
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

      {/* CREDENCIAMENTO VIP */}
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
              Preencha rápido abaixo para receber o catálogo VIP, indicar uma amiga ou solicitar parceria como Presença VIP / Influencer.
            </p>
          </div>

          <form onSubmit={handleVipSubmit} className="space-y-4 max-w-md mx-auto">
            {/* Campo Honeypot Invisível Anti-Spam */}
            <input
              type="text"
              name="website_company"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              aria-hidden="true"
              className="hidden"
            />

            <input
              type="text"
              required
              maxLength={60}
              placeholder="Seu Nome Artístico ou Completo"
              value={vipName}
              onChange={(e) => setVipName(e.target.value)}
              className="w-full px-5 py-4 rounded-xl bg-black/75 border border-amber-500/35 text-white placeholder-stone-400 text-sm focus:outline-none focus:border-amber-300 transition"
            />
            <input
              type="text"
              required
              maxLength={40}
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
              <option value="Traga uma Amiga VIP (Prioridade no Drop)">Traga uma Amiga VIP (Prioridade no Drop)</option>
              <option value="Parceria Presença VIP / Modelo">Sou Presença VIP / Modelo (Parceria)</option>
              <option value="Parceria Influencer / Divulgação">Sou Influencer (Divulgação / Permuta)</option>
            </select>

            {vipRole === 'Traga uma Amiga VIP (Prioridade no Drop)' && (
              <input
                type="text"
                required
                maxLength={40}
                placeholder="Digite o @ da sua amiga VIP"
                value={friendInsta}
                onChange={(e) => setFriendInsta(e.target.value)}
                className="w-full px-5 py-4 rounded-xl bg-black/75 border border-amber-500/35 text-white placeholder-stone-400 text-sm focus:outline-none focus:border-amber-300 transition"
              />
            )}

            {(vipRole === 'Parceria Presença VIP / Modelo' ||
              vipRole === 'Parceria Influencer / Divulgação') && (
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

            {spamWarning && (
              <p className="text-xs text-amber-300 text-center">{spamWarning}</p>
            )}

            <button
              type="submit"
              className="btn-gold-solid w-full py-4 rounded-xl text-black font-bold text-xs uppercase tracking-[0.25em] cursor-pointer"
            >
              Enviar Direto no WhatsApp VIP
            </button>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-4 text-[11px] uppercase tracking-widest text-amber-300/90">
              <button
                type="button"
                onClick={handleCopyStoriesScript}
                className="hover:text-amber-200 underline cursor-pointer"
              >
                {copiedScript ? '✓ Roteiro de Stories Copiado!' : 'Copiar Roteiro p/ Stories'}
              </button>
              <span className="text-stone-600">•</span>
              <button
                type="button"
                onClick={() => setLegalModal('mediaKit')}
                className="hover:text-amber-200 underline cursor-pointer"
              >
                Regras de Permuta & Kit Mídia
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* RODAPÉ COM SELO DE SEGURANÇA & LGPD */}
      <footer className="relative z-20 border-t border-amber-500/20 pt-14 pb-10 px-6 text-center overflow-hidden">
        <div className="max-w-3xl mx-auto mb-8 p-4 rounded-2xl bg-black/60 border border-amber-500/20 text-xs text-stone-400">
          <p className="text-amber-300 font-semibold uppercase tracking-widest mb-1">
            🔒 Ambiente Blindado & Compra Verificada
          </p>
          <p>
            Pagamentos processados exclusivamente via gateways certificados com criptografia SSL. Antes de concluir qualquer Pix, confira sempre o recebedor oficial: <strong className="text-stone-200">{OFFICIAL_RECEIVER}</strong>.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest text-stone-400 mb-6">
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            className="hover:text-amber-300 underline cursor-pointer"
          >
            Política de Privacidade (LGPD)
          </button>
          <button
            type="button"
            onClick={() => setLegalModal('security')}
            className="hover:text-amber-300 underline cursor-pointer"
          >
            Segurança & Trocas
          </button>
          <button
            type="button"
            onClick={() => setLegalModal('mediaKit')}
            className="hover:text-amber-300 underline cursor-pointer"
          >
            Kit Mídia & Permuta
          </button>
        </div>

        <p className="text-xs uppercase tracking-[0.3em] text-stone-500 mb-6">
          © {new Date().getFullYear()} PRIVÉ CLOSET — Todos os direitos reservados
        </p>
        <div className="text-[11vw] font-serif tracking-widest uppercase leading-none text-gold-gradient opacity-35 select-none">
          PRIVÉ CLOSET
        </div>
      </footer>

      {/* MODAL DE LGPD, SEGURANÇA & KIT MÍDIA */}
      {legalModal && (
        <div
          onClick={() => setLegalModal(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="vip-card-metal rounded-3xl p-8 max-w-lg w-full text-left relative"
          >
            <h3 className="text-2xl font-serif text-gold-gradient mb-4">
              {legalModal === 'privacy' && 'Política de Privacidade (LGPD)'}
              {legalModal === 'security' && 'Segurança & Política de Trocas'}
              {legalModal === 'mediaKit' && 'Kit Mídia & Regras de Permuta VIP'}
            </h3>
            {legalModal === 'privacy' && (
              <p className="text-sm text-stone-300 leading-relaxed space-y-3">
                Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), o <strong>PRIVÉ CLOSET</strong> coleta apenas dados estritamente necessários (nome, perfil social e contato) para atendimento personalizado, envio de pedidos e análise de parcerias VIP. Nunca comercializamos ou compartilhamos seus dados com terceiros.
              </p>
            )}
            {legalModal === 'security' && (
              <p className="text-sm text-stone-300 leading-relaxed space-y-3">
                Nunca armazenamos dados de cartão de crédito em nossos servidores. Todas as transações online ocorrem em ambientes bancários criptografados (PCI-DSS). Trocas por tamanho podem ser solicitadas em até 7 dias corridos após o recebimento, com a peça intacta e tag fixada.
              </p>
            )}
            {legalModal === 'mediaKit' && (
              <div className="text-sm text-stone-300 leading-relaxed space-y-3">
                <p>
                  <strong>1. Permuta por Conteúdo:</strong> Peças selecionadas do acervo mediante entrega de 1 Reels + sequência de 3 Stories marcando o perfil oficial da loja em até 48h após o recebimento.
                </p>
                <p>
                  <strong>2. Presença VIP em Camarotes:</strong> Perfis aprovados recebem curadoria exclusiva para eventos noturnos em SP com envio express no mesmo dia.
                </p>
                <p>
                  <strong>3. Cupom de Embaixadora:</strong> Influencers parceiras recebem código exclusivo para compartilhar com seguidoras e liberar prioridade nos próximos drops.
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="btn-gold-solid mt-6 w-full py-3 rounded-xl text-black font-bold text-xs uppercase tracking-widest cursor-pointer"
            >
              Entendi e Fechar
            </button>
          </div>
        </div>
      )}

      {/* BOTÃO FLUTUANTE DE WHATSAPP LUXO */}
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

      {/* BARRA INFERIOR MOBILE */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-black/85 backdrop-blur-xl border-t border-amber-500/30 px-4 py-3 flex items-center justify-around text-[10px] uppercase tracking-widest">
        <a href="#lookbook" className="text-stone-300 hover:text-amber-300 font-semibold">
          Lookbook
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