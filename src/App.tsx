import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Upload } from 'lucide-react';
import { ContactModal } from './components/ContactModal';
import { DeployGuide } from './components/DeployGuide';
import { Header } from './components/Header';
import { Lightbox } from './components/Lightbox';
import {
  FOCAL_LENGTH_STATS,
  FOCAL_TOTAL,
  GEAR_GROUPS,
  HERO_METRICS,
  HERO_PHOTO,
  HIGHLIGHTS,
  INITIAL_PHOTOS,
  PROFILE,
  STATS_COMPARISON,
  UNSPLASH_PLATFORMS,
  type PhotoCategory,
  type PhotoItem,
} from './data/portfolio';

type FilterValue = 'Все' | PhotoCategory;

const FILTER_OPTIONS: FilterValue[] = [
  'Все',
  'Стрит',
  'Архитектура',
  'Плёнка и минимал',
  'Свет и природа',
];

interface PhotoTileProps {
  photo: PhotoItem;
  onOpen: () => void;
}

function PhotoTile({ photo, onOpen }: PhotoTileProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#131316] text-left cursor-pointer"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {failed ? (
          <div className="flex h-full w-full items-center justify-center bg-[#18181C] p-6 text-center">
            <span className="text-sm text-[#A1A1AA]">{photo.title}</span>
          </div>
        ) : (
          <img
            src={photo.src}
            alt={photo.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-95" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-xs text-[#D4D4D8]">
            {photo.dateLabel}
            {photo.isLocalUpload ? ' · Ваш файл' : ''}
          </p>
          <h3 className="mt-1 text-base font-semibold tracking-tight text-[#F4F3EF]">
            {photo.title}
          </h3>
        </div>
      </div>
    </button>
  );
}

export default function App() {
  const [photos, setPhotos] = useState<PhotoItem[]>(INITIAL_PHOTOS);
  const [activeFilter, setActiveFilter] = useState<FilterValue>('Все');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [heroError, setHeroError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const hasLocalUploads = useMemo(
    () => photos.some((item) => item.isLocalUpload),
    [photos],
  );

  const availableCategories = useMemo(() => {
    const set = new Set(photos.map((item) => item.category));
    return FILTER_OPTIONS.filter((opt) => opt === 'Все' || set.has(opt));
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (activeFilter === 'Все') return photos;
    return photos.filter((item) => item.category === activeFilter);
  }, [photos, activeFilter]);

  const handleLocalFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    const added: PhotoItem[] = files.map((file, index) => {
      const url = URL.createObjectURL(file);
      objectUrlsRef.current.push(url);
      const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
      return {
        id: `local-${Date.now()}-${index}`,
        title: cleanName || 'Без названия',
        category: 'Стрит',
        src: url,
        aspectClass: 'aspect-[4/3]',
        year: String(new Date().getFullYear()),
        dateLabel: 'Локальный файл',
        location: 'Предпросмотр в браузере',
        camera: 'Sony A300',
        lens: 'Локальный файл',
        settings: 'Загружено прямо в браузере',
        profile: 'RawTherapee',
        isLocalUpload: true,
      };
    });

    setPhotos((prev) => [...added, ...prev]);
    setActiveFilter('Все');
    event.target.value = '';
  };

  const handleResetDemo = () => {
    objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    objectUrlsRef.current = [];
    setPhotos(INITIAL_PHOTOS);
    setActiveFilter('Все');
    setLightboxIndex(null);
  };

  return (
    <div id="top" className="min-h-screen bg-[#0A0A0B] text-[#F4F3EF]">
      <Header onOpenContact={() => setContactOpen(true)} />

      <main>
        {/* Hero Split */}
        <section className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="font-mono text-xs tracking-wide text-[#E5A93B]">
                  {PROFILE.tagline}
                </p>
                <h1 className="mt-5 text-[clamp(2.4rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#F4F3EF]">
                  <span className="block">
                    Живой{' '}
                    <span className="font-serif italic font-medium text-[1.1em] text-[#E5A93B]">
                      свет
                    </span>
                  </span>
                  <span className="block">
                    старая{' '}
                    <span className="font-serif italic font-medium text-[1.1em] text-[#E5A93B]">
                      оптика
                    </span>
                  </span>
                  <span className="block">
                    и честный{' '}
                    <span className="font-serif italic font-medium text-[1.1em] text-[#E5A93B]">
                      цвет
                    </span>
                  </span>
                </h1>
                <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#A1A1AA]">
                  {PROFILE.lead}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#gallery"
                  className="inline-flex items-center justify-center rounded-lg bg-[#E5A93B] px-6 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#f0b94f] whitespace-nowrap"
                >
                  Смотреть кадры
                </a>
                <a
                  href={PROFILE.unsplashUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F3EF] transition-colors hover:text-[#E5A93B] whitespace-nowrap"
                >
                  <span>Профиль Unsplash</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl bg-[#131316]">
                {heroError ? (
                  <div className="flex h-full min-h-[320px] items-center justify-center p-8 text-center">
                    <span className="text-sm text-[#A1A1AA]">{HERO_PHOTO.caption}</span>
                  </div>
                ) : (
                  <img
                    src={HERO_PHOTO.src}
                    alt={HERO_PHOTO.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroError(true)}
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-5 pt-12 pb-4">
                  <p className="font-mono text-xs text-[#E4E4E7]">{HERO_PHOTO.caption}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width metrics strip below split */}
          <div className="mt-14 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 md:grid-cols-4">
            {HERO_METRICS.map((item) => (
              <div key={item.label}>
                <p className="font-mono text-2xl font-medium tracking-tight text-[#F4F3EF] tabular-nums md:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs text-[#A1A1AA]">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="border-t border-white/[0.08] py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-[#F4F3EF] md:text-4xl">
                  Избранные кадры
                </h2>
                <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[#A1A1AA]">
                  21 отобранный снимок с Unsplash (@tema93) — от стрита и архитектуры до ч/б
                  Зенита и минимализма. Нажми любой кадр, чтобы открыть лайтбокс с камерой и датой.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleLocalFiles}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#131316] px-4 py-2 text-xs font-medium text-[#F4F3EF] transition-colors hover:border-white/30 hover:bg-white/10 whitespace-nowrap cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5 text-[#E5A93B]" />
                  <span>Примерить свои фото</span>
                </button>
                {hasLocalUploads && (
                  <button
                    type="button"
                    onClick={handleResetDemo}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F4F3EF] whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Сбросить</span>
                  </button>
                )}
              </div>
            </div>

            {/* Category segmented control (shown once multiple categories exist) */}
            {availableCategories.length > 2 && (
              <div className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#131316] p-1 w-fit">
                {availableCategories.map((option) => {
                  const active = activeFilter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setActiveFilter(option);
                        setLightboxIndex(null);
                      }}
                      className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#E5A93B] text-[#0A0A0B]'
                          : 'text-[#A1A1AA] hover:text-[#F4F3EF]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Grid */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPhotos.map((photo, index) => (
                <PhotoTile
                  key={photo.id}
                  photo={photo}
                  onOpen={() => setLightboxIndex(index)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Process & Philosophy Section */}
        <section id="process" className="border-t border-white/[0.08] py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-3xl font-bold tracking-tight text-[#F4F3EF] md:text-4xl [text-wrap:balance]">
                  Без гонки за пикселями, только{' '}
                  <span className="font-serif italic font-medium text-[#E5A93B]">свет и цвет</span>
                </h2>
              </div>
              <div className="space-y-5 text-base leading-relaxed text-[#A1A1AA] lg:col-span-7">
                <p>
                  Сейчас снимаю на старую зеркалку Sony A300 с 10-мегапиксельной CCD-матрицей —
                  первый выложенный с неё кадр в профиле это церковь от 31 октября 2026. Всё, что
                  снято раньше, сделано на Sony A58 с мануальными MC Zenitar-M2s и Юпитер-37А, от
                  которых потом отошёл.
                </p>
                <p>
                  Вся проявка крутится на Arch Linux: RawTherapee с интерполяцией Lanczos до
                  дебайеризации и наборы плёночных профилей HaldCLUT-FilmN. Когда давно не выхожу
                  с камерой, тренирую цвет на сырых кадрах из сабреддита r/EditMyRaw.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-3">
              {HIGHLIGHTS.map((item) => (
                <div key={item.title}>
                  <p className="text-xs text-[#A1A1AA]">{item.title}</p>
                  <p className="mt-2 font-mono text-2xl font-medium text-[#F4F3EF] tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gear Table Section */}
        <section id="gear" className="border-t border-white/[0.08] py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <h2 className="text-3xl font-bold tracking-tight text-[#F4F3EF] md:text-4xl">
                Рабочий сетап
              </h2>
              <p className="text-sm text-[#A1A1AA]">
                Компактный комплект без лишнего веса и авторежимов.
              </p>
            </div>

            <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
              {GEAR_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <p className="text-xs font-medium text-[#A1A1AA] md:col-span-3">{group.label}</p>
                  <p className="text-base font-semibold text-[#F4F3EF] md:col-span-4">
                    {group.primary}
                  </p>
                  <p className="text-sm leading-relaxed text-[#A1A1AA] md:col-span-5">
                    {group.details}
                  </p>
                </div>
              ))}
            </div>

            {/* Focal length stats from archive */}
            <div className="mt-14">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold text-[#F4F3EF]">
                  Распределение по фокусным
                </h3>
                <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                  {FOCAL_TOTAL.toLocaleString('ru-RU')} кадров в архиве
                </p>
              </div>

              <div className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
                {FOCAL_LENGTH_STATS.map((item) => (
                  <div key={item.label}>
                    <div className="flex items-baseline justify-between gap-3 text-xs">
                      <span className="font-medium text-[#F4F3EF]">
                        {item.label}
                        {item.note && (
                          <span className="ml-2 font-normal text-[#A1A1AA]">{item.note}</span>
                        )}
                      </span>
                      <span className="font-mono text-[#A1A1AA] tabular-nums shrink-0">
                        {item.count} · {item.percent.toFixed(1)}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                      <div
                        className="h-full rounded-full bg-[#E5A93B]"
                        style={{ width: `${Math.max((item.percent / 19.5) * 100, 4)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Unsplash Growth & GitHub Pages Guide */}
        <section id="stats" className="border-t border-white/[0.08] py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-[#F4F3EF] md:text-4xl">
                  Статистика Unsplash
                </h2>
                <p className="mt-2 text-sm text-[#A1A1AA]">
                  Динамика за три дня: {PROFILE.previousSnapshotAt} → {PROFILE.statsUpdatedAt}.
                </p>
              </div>
              <a
                href={PROFILE.unsplashUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E5A93B] transition-colors hover:text-[#f0b94f] whitespace-nowrap"
              >
                <span>unsplash.com/@{PROFILE.handle}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/10 text-xs text-[#A1A1AA]">
                    <th className="py-3 pr-4 font-medium">Показатель</th>
                    <th className="py-3 px-4 text-right font-medium tabular-nums">
                      {PROFILE.previousSnapshotAt}
                    </th>
                    <th className="py-3 px-4 text-right font-medium tabular-nums">
                      {PROFILE.statsUpdatedAt}
                    </th>
                    <th className="py-3 pl-4 text-right font-medium tabular-nums">Прирост</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07]">
                  {STATS_COMPARISON.map((row) => (
                    <tr key={row.metric}>
                      <td className="py-4 pr-4 text-sm text-[#F4F3EF]">{row.metric}</td>
                      <td className="py-4 px-4 text-right font-mono text-sm text-[#A1A1AA] tabular-nums">
                        {row.previous}
                      </td>
                      <td className="py-4 px-4 text-right font-mono text-sm font-medium text-[#F4F3EF] tabular-nums">
                        {row.current}
                      </td>
                      <td className="py-4 pl-4 text-right font-mono text-sm font-medium text-[#E5A93B] tabular-nums">
                        {row.delta}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-2">
              <div>
                <p className="text-xs text-[#A1A1AA]">Чаще всего смотрят на</p>
                <p className="mt-2 text-sm text-[#F4F3EF]">
                  {UNSPLASH_PLATFORMS.viewedOn.join(' · ')}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A1A1AA]">Чаще всего скачивают через</p>
                <p className="mt-2 text-sm text-[#F4F3EF]">
                  {UNSPLASH_PLATFORMS.downloadedOn.join(' · ')}
                </p>
              </div>
            </div>

            <DeployGuide />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p>
            © {new Date().getFullYear()} {PROFILE.handle} · Статичное портфолио
          </p>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.unsplashUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F3EF]"
            >
              Unsplash
            </a>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="transition-colors hover:text-[#F4F3EF] cursor-pointer"
            >
              {PROFILE.email}
            </button>
          </div>
        </div>
      </footer>

      <Lightbox
        photos={filteredPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
