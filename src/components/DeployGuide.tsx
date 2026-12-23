import { useState } from 'react';
import { Check, ChevronDown, Copy } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Закинь свои JPG в public/photos/',
    description:
      'Экспортируй готовые кадры из RawTherapee (обычно 1800–2400 px по длинной стороне, качество 85) и положи их в папку public/photos/.',
    command: 'mkdir -p public/photos && cp /run/media/tema/External/Cphoto/Sony_Photo/S01/*.jpg public/photos/',
  },
  {
    step: '02',
    title: 'Обнови список в src/data/portfolio.ts',
    description:
      'Поменяй пути src на ./photos/имя_файла.jpg, пропиши фокусное, выдержку, ISO и профиль RawTherapee. Статистика Unsplash лежит в том же файле.',
    command: "src: './photos/frame-01.jpg'",
  },
  {
    step: '03',
    title: 'Включи GitHub Pages и запушь в main',
    description:
      'В настройках репозитория выбери Settings → Pages → Source: GitHub Actions. После пуша сайт соберётся и опубликуется автоматически.',
    command: 'npm run build',
  },
];

export function DeployGuide() {
  const [open, setOpen] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx(null), 1600);
    } catch {
      setCopiedIdx(null);
    }
  };

  return (
    <div className="mt-12 border-t border-white/10 pt-8">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 py-2 text-left transition-colors hover:text-[#E5A93B] cursor-pointer"
        aria-expanded={open}
      >
        <div>
          <h3 className="text-lg font-semibold text-[#F4F3EF]">
            Как добавить остальные кадры и залить на GitHub Pages
          </h3>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Три коротких шага, чтобы перестать откладывать и выложить сайт в статику.
          </p>
        </div>
        <ChevronDown
          className={`h-5 w-5 text-[#A1A1AA] transition-transform duration-200 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {STEPS.map((item, idx) => (
            <div key={item.step} className="flex flex-col justify-between border-t border-white/10 pt-5">
              <div>
                <p className="font-mono text-xs text-[#E5A93B] tabular-nums">{item.step}</p>
                <h4 className="mt-2 text-base font-semibold text-[#F4F3EF]">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{item.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#131316] px-3 py-2">
                <code className="truncate font-mono text-xs text-[#F4F3EF]">{item.command}</code>
                <button
                  type="button"
                  onClick={() => handleCopy(item.command, idx)}
                  aria-label={`Скопировать команду шага ${item.step}`}
                  className="flex h-7 w-7 items-center justify-center rounded text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-[#F4F3EF] shrink-0 cursor-pointer"
                >
                  {copiedIdx === idx ? (
                    <Check className="h-3.5 w-3.5 text-[#E5A93B]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
