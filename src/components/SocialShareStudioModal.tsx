import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import {
  Article,
  QuickNote,
  ThemeCategory,
} from '../data/content';

export type ShareSource =
  | { type: 'article'; article: Article }
  | { type: 'note'; note: QuickNote };

type AspectPreset = '4:5' | '1:1' | '9:16';
type CardFocus = 'cover' | 'quote' | 'question';
type CardTone = 'dark' | 'light';

interface SocialShareStudioModalProps {
  source: ShareSource | null;
  onClose: () => void;
}

const ASPECT_DIMENSIONS: Record<
  AspectPreset,
  { width: number; height: number; label: string }
> = {
  '4:5': { width: 1080, height: 1350, label: '4:5 Post IG' },
  '1:1': { width: 1080, height: 1080, label: '1:1 Quadrato' },
  '9:16': { width: 1080, height: 1920, label: '9:16 Storia / TikTok' },
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) {
    lines.push(currentLine);
  }
  return lines;
}

export const SocialShareStudioModal: React.FC<SocialShareStudioModalProps> = ({
  source,
  onClose,
}) => {
  const [aspect, setAspect] = useState<AspectPreset>('4:5');
  const [focus, setFocus] = useState<CardFocus>('cover');
  const [tone, setTone] = useState<CardTone>('dark');
  const [copyMode, setCopyMode] = useState<'caption' | 'script'>('caption');
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const availableFocuses = useMemo(() => {
    if (!source) return [] as { id: CardFocus; label: string }[];
    if (source.type === 'note') {
      return [
        { id: 'cover' as CardFocus, label: 'Appunto breve' },
        { id: 'quote' as CardFocus, label: 'Dettaglio' },
      ];
    }
    const hasQuote = source.article.sections.some((s) => Boolean(s.pullQuote));
    const list: { id: CardFocus; label: string }[] = [
      { id: 'cover', label: 'Copertina' },
    ];
    if (hasQuote) {
      list.push({ id: 'quote', label: 'Citazione' });
    }
    list.push({ id: 'question', label: 'Domanda aperta' });
    return list;
  }, [source]);

  useEffect(() => {
    if (!source) return;
    setFocus('cover');
    setCopied(false);
  }, [source]);

  useEffect(() => {
    if (!source) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [source, onClose]);

  const cardData = useMemo(() => {
    if (!source) return null;

    if (source.type === 'note') {
      const { note } = source;
      return {
        theme: note.theme as ThemeCategory,
        kicker: `Appunto ${note.number} · ${note.theme}`,
        headline: focus === 'quote' ? note.detail : note.title,
        subtext: focus === 'quote' ? note.sourceLabel : note.summary,
        footerMeta: `${note.date} · Spunti e appunti brevi`,
        slugName: `appunto-${note.number}`,
        captionText: `${note.title}\n\n${note.summary}\n\n${note.detail}\n\n— Da "Dove stiamo andando" (Spunti e appunti brevi)`,
        scriptText: `[GANCIO · 0-5s]\n${note.title}.\n\n[SPIEGAZIONE · 5-30s]\n${note.summary} ${note.detail}\n\n[CHIUSURA · 30-40s]\nTu lo sapevi? Raccontamelo nei commenti. L'appunto completo è sul portale "Dove stiamo andando".`,
      };
    }

    const { article } = source;
    const firstQuote =
      article.sections.find((s) => s.pullQuote)?.pullQuote || article.excerpt;

    let kicker = `${article.theme} · ${article.readingTime}`;
    let headline = article.title;
    let subtext = article.subtitle;

    if (focus === 'quote') {
      kicker = `Estratto · ${article.theme}`;
      headline = `“${firstQuote}”`;
      subtext = `Da: ${article.title}`;
    } else if (focus === 'question') {
      kicker = `Una domanda aperta · ${article.theme}`;
      headline = article.openQuestion.question;
      subtext = article.openQuestion.context;
    }

    return {
      theme: article.theme,
      kicker,
      headline,
      subtext,
      footerMeta: `${article.date} · Di ${article.author}`,
      slugName: article.slug,
      captionText: `${article.title}\n\n${article.excerpt}\n\nDomanda aperta: ${article.openQuestion.question}\n\nLeggi l'articolo completo su "Dove stiamo andando"`,
      scriptText: `[GANCIO · 0-5s]\n${article.openQuestion.question}\n\n[CONTESTO · 5-25s]\n${article.subtitle} ${article.excerpt}\n\n[SPUNTO · 25-35s]\n“${firstQuote}”\n\n[DOMANDA FINALE · 35-45s]\nTu cosa ne pensi? Scrivilo qui sotto, o leggi la nota completa su "Dove stiamo andando".`,
    };
  }, [source, focus]);

  useEffect(() => {
    if (!source || !cardData || !canvasRef.current) return;

    let cancelled = false;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dims = ASPECT_DIMENSIONS[aspect];
    canvas.width = dims.width;
    canvas.height = dims.height;

    const drawCard = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // Fallback smoothly if fonts API is unavailable
      }
      if (cancelled) return;

      const isDark = tone === 'dark';
      const bg = isDark ? '#091A14' : '#E5E2D4';
      const surface = isDark ? '#10291F' : '#F1EFE5';
      const border = isDark ? '#1D4936' : '#D4D0C0';
      const inkPrimary = isDark ? '#F1EFE5' : '#091A14';
      const inkSecondary = isDark ? '#A7B9AE' : '#42594C';
      const accentBar = isDark ? '#C1A16B' : '#1D4936';
      const accentText = isDark ? '#C1A16B' : '#1D4936';

      const W = dims.width;
      const H = dims.height;
      const margin = 84;
      const innerPad = 76;

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const frameX = margin;
      const frameY = aspect === '9:16' ? 220 : margin;
      const frameW = W - margin * 2;
      const frameH = aspect === '9:16' ? H - 440 : H - margin * 2;

      ctx.fillStyle = surface;
      ctx.strokeStyle = border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(frameX, frameY, frameW, frameH, 24);
      ctx.fill();
      ctx.stroke();

      // Accent stripe inside frame
      ctx.fillStyle = accentBar;
      ctx.fillRect(frameX + innerPad, frameY + innerPad, 72, 5);

      // Brand header
      ctx.fillStyle = inkSecondary;
      ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(
        'Dove stiamo andando',
        frameX + innerPad,
        frameY + innerPad + 54
      );

      // Kicker
      ctx.fillStyle = accentText;
      ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(cardData.kicker, frameX + innerPad, frameY + innerPad + 148);

      // Headline
      const textWidth = frameW - innerPad * 2;
      const headlineSize =
        cardData.headline.length > 130
          ? 46
          : cardData.headline.length > 80
          ? 54
          : 62;
      const headlineLineHeight = Math.round(headlineSize * 1.24);
      const isItalicQuote = focus === 'quote';

      ctx.fillStyle = inkPrimary;
      ctx.font = `${isItalicQuote ? 'italic ' : ''}500 ${headlineSize}px "Fraunces", Georgia, serif`;
      const headlineLines = wrapCanvasText(ctx, cardData.headline, textWidth);

      let cursorY = frameY + innerPad + 230;
      const maxHeadlineLines = aspect === '1:1' ? 6 : 8;
      for (const line of headlineLines.slice(0, maxHeadlineLines)) {
        ctx.fillText(line, frameX + innerPad, cursorY);
        cursorY += headlineLineHeight;
      }

      // Subtext
      cursorY += 28;
      ctx.fillStyle = inkSecondary;
      ctx.font = '400 32px "Plus Jakarta Sans", system-ui, sans-serif';
      const subLines = wrapCanvasText(ctx, cardData.subtext, textWidth);
      const maxSubLines = aspect === '1:1' ? 3 : 4;
      for (const line of subLines.slice(0, maxSubLines)) {
        if (cursorY < frameY + frameH - innerPad - 90) {
          ctx.fillText(line, frameX + innerPad, cursorY);
          cursorY += 46;
        }
      }

      // Bottom hairline & metadata
      const footerLineY = frameY + frameH - innerPad - 58;
      ctx.strokeStyle = border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(frameX + innerPad, footerLineY);
      ctx.lineTo(frameX + frameW - innerPad, footerLineY);
      ctx.stroke();

      ctx.fillStyle = inkSecondary;
      ctx.font = '400 25px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(
        cardData.footerMeta,
        frameX + innerPad,
        footerLineY + 46
      );
    };

    drawCard();
    return () => {
      cancelled = true;
    };
  }, [source, cardData, aspect, tone, focus]);

  if (!source || !cardData) return null;

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `${cardData.slugName}-${aspect.replace(':', 'x')}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleCopyText = async () => {
    const textToCopy =
      copyMode === 'caption' ? cardData.captionText : cardData.scriptText;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050F0B]/82 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#10291F] border border-[#1D4936] rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl my-auto">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#091A14] border-b border-[#1D4936] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Share2 className="w-4 h-4 text-[#C1A16B]" aria-hidden="true" />
            <h2
              id="share-modal-title"
              className="font-serif text-lg sm:text-xl font-medium text-[#F1EFE5]"
            >
              Scheda pronta per Instagram e TikTok
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi pannello condivisione"
            className="p-2 rounded-md text-[#A7B9AE] hover:text-[#F1EFE5] hover:bg-[#1D4936] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Visual Card Preview */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#091A14] border border-[#1D4936] rounded-xl p-4 flex items-center justify-center min-h-[340px]">
              <canvas
                ref={canvasRef}
                className="max-h-[400px] w-auto max-w-full rounded-lg shadow-lg"
              />
            </div>

            <button
              type="button"
              onClick={handleDownloadPng}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#091A14] bg-[#F1EFE5] rounded-md hover:bg-[#FFFFFF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1EFE5]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>
                Scarica immagine PNG ({ASPECT_DIMENSIONS[aspect].width}×
                {ASPECT_DIMENSIONS[aspect].height})
              </span>
            </button>
          </div>

          {/* Right: Controls & Caption / Video Script */}
          <div className="lg:col-span-6 space-y-5">
            {/* Aspect Ratio Selector */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#A7B9AE]">Formato scheda</p>
              <div className="inline-flex flex-wrap gap-1 p-1 bg-[#091A14] border border-[#1D4936] rounded-lg">
                {(Object.keys(ASPECT_DIMENSIONS) as AspectPreset[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setAspect(key)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      aspect === key
                        ? 'bg-[#1D4936] text-[#F1EFE5]'
                        : 'text-[#A7B9AE] hover:text-[#F1EFE5]'
                    }`}
                  >
                    {ASPECT_DIMENSIONS[key].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content Focus Selector */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#A7B9AE]">
                Contenuto in evidenza
              </p>
              <div className="inline-flex flex-wrap gap-1 p-1 bg-[#091A14] border border-[#1D4936] rounded-lg">
                {availableFocuses.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFocus(item.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      focus === item.id
                        ? 'bg-[#1D4936] text-[#F1EFE5]'
                        : 'text-[#A7B9AE] hover:text-[#F1EFE5]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tone Selector */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#A7B9AE]">Stile carta</p>
              <div className="inline-flex gap-1 p-1 bg-[#091A14] border border-[#1D4936] rounded-lg">
                <button
                  type="button"
                  onClick={() => setTone('dark')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    tone === 'dark'
                      ? 'bg-[#1D4936] text-[#F1EFE5]'
                      : 'text-[#A7B9AE] hover:text-[#F1EFE5]'
                  }`}
                >
                  Verde notte
                </button>
                <button
                  type="button"
                  onClick={() => setTone('light')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    tone === 'light'
                      ? 'bg-[#1D4936] text-[#F1EFE5]'
                      : 'text-[#A7B9AE] hover:text-[#F1EFE5]'
                  }`}
                >
                  Carta avorio
                </button>
              </div>
            </div>

            {/* Ready-to-copy Text Box */}
            <div className="pt-2 border-t border-[#1D4936] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex gap-1 p-1 bg-[#091A14] border border-[#1D4936] rounded-lg">
                  <button
                    type="button"
                    onClick={() => {
                      setCopyMode('caption');
                      setCopied(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      copyMode === 'caption'
                        ? 'bg-[#1D4936] text-[#F1EFE5]'
                        : 'text-[#A7B9AE] hover:text-[#F1EFE5]'
                    }`}
                  >
                    Didascalia IG
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCopyMode('script');
                      setCopied(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      copyMode === 'script'
                        ? 'bg-[#1D4936] text-[#F1EFE5]'
                        : 'text-[#A7B9AE] hover:text-[#F1EFE5]'
                    }`}
                  >
                    Traccia video (40s)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#C1A16B] bg-[#091A14] border border-[#1D4936] rounded-md hover:border-[#527B62] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiato</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copia testo</span>
                    </>
                  )}
                </button>
              </div>

              <textarea
                readOnly
                rows={6}
                aria-label="Testo pronto da copiare per social"
                value={
                  copyMode === 'caption'
                    ? cardData.captionText
                    : cardData.scriptText
                }
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#091A14] border border-[#1D4936] rounded-lg text-[#E3E1D4] leading-relaxed focus:outline-none focus:border-[#527B62]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
