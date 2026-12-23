import { useState, useEffect } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Контакты"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060607]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-white/12 bg-[#131316] p-6 md:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F3EF]">
              Связаться с {PROFILE.handle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              По съёмке, обмену RAW-файлами, плёночным профилям RawTherapee или исходникам.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно контактов"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-[#F4F3EF] cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0A0B] px-4 py-3">
            <span className="truncate font-mono text-sm text-[#F4F3EF]">{PROFILE.email}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-[#F4F3EF] transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#E5A93B]" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Скопировано' : 'Копировать'}
            </button>
          </div>

          <a
            href={PROFILE.unsplashUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-xl bg-[#E5A93B] px-4 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#f0b94f]"
          >
            <span>Открыть профиль на Unsplash</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="flex w-full items-center justify-between rounded-xl border border-white/12 px-4 py-3 text-sm font-medium text-[#F4F3EF] transition-colors hover:bg-white/5"
          >
            <span>Написать письмо</span>
            <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" />
          </a>
        </div>
      </div>
    </div>
  );
}
