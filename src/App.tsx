import {useEffect, useMemo, useState} from 'react';
import {
  ArrowUpRight,
  Calculator,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Mail,
  MapPin,
  Share2,
  SlidersHorizontal,
  Stamp,
  X,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  DEFAULT_CONFIG,
  ORDER_STEPS,
  STAMP_CHECK_MESSAGE,
  STANDARDS,
} from './data/defaultConfig';
import type {BioLinkConfig, GalleryItem, ServiceCategory} from './types/biolink';
import {
  buildWhatsAppUrl,
  clearConfig,
  copyToClipboard,
  formatDisplayPhone,
  formatRupiah,
  loadConfig,
  sanitizeExternalUrl,
  saveConfig,
} from './utils/format';
import {BookingSheet} from './components/BookingSheet';
import {EditorDrawer} from './components/EditorDrawer';
import {FacebookIcon, InstagramIcon, WhatsAppIcon} from './components/Icons';
import {SafeImage} from './components/SafeImage';
import {ShareSheet} from './components/ShareSheet';

export default function App() {
  const [config, setConfig] = useState<BioLinkConfig>(() => loadConfig());
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('semua');
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    () => loadConfig().faqs[0]?.id ?? null
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://dmcleanbogor.id';

  useEffect(() => {
    saveConfig(config);
    document.title = `${config.brandName} — ${config.tagline}`;
  }, [config]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxItem]);

  const showToast = (message: string) => setToast(message);

  const handleCopyBioLink = async () => {
    const ok = await copyToClipboard(pageUrl);
    if (ok) {
      setLinkCopied(true);
      showToast('Link bio tersalin ke clipboard');
      window.setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const openBookingWithService = (serviceId?: string) => {
    setBookingServiceId(serviceId ?? null);
    setBookingOpen(true);
  };

  const handleReset = () => {
    clearConfig();
    setConfig(DEFAULT_CONFIG);
    setOpenFaqId(DEFAULT_CONFIG.faqs[0]?.id ?? null);
  };

  const directWaUrl = useMemo(
    () => buildWhatsAppUrl(config.whatsappNumber, config.whatsappGreeting),
    [config.whatsappNumber, config.whatsappGreeting]
  );

  const stampWaUrl = useMemo(
    () => buildWhatsAppUrl(config.whatsappNumber, STAMP_CHECK_MESSAGE),
    [config.whatsappNumber]
  );

  const hasBookingForm = Boolean(config.bookingFormUrl && config.bookingFormUrl.trim());

  const activeServices = useMemo(
    () => config.services.filter((service) => service.active),
    [config.services]
  );

  const filteredServices = useMemo(() => {
    if (activeCategory === 'semua') return activeServices;
    return activeServices.filter((s) => s.category === activeCategory);
  }, [activeServices, activeCategory]);

  const photoServices = filteredServices.filter((s) => Boolean(s.image));
  const listServices = filteredServices.filter((s) => !s.image);

  const categories: ServiceCategory[] = ['semua', 'bersih', 'setrika', 'paket'];

  return (
    <div
      data-accent={config.accent}
      className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] flex flex-col"
    >
      {/* Top Bar — Mobile compact (52px) & Desktop 3-zone contract */}
      <header className="sticky top-0 z-30 h-[52px] md:h-16 bg-[var(--canvas)]/92 backdrop-blur-md border-b hairline">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark text element */}
          <a
            href="#top"
            className="font-[var(--font-display)] text-base md:text-lg font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0"
          >
            {config.brandName}
          </a>

          {/* Zone 2: 4 concise single-line nav links (desktop) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--ink-muted)]"
          >
            <a
              href="#layanan"
              className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Layanan
            </a>
            <a
              href="#cara-pesan"
              className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Cara Pesan
            </a>
            <a
              href="#galeri"
              className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Galeri
            </a>
            <a
              href="#faq"
              className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          {/* Zone 3: 1 primary action on desktop / compact icon actions on mobile */}
          <div className="flex items-center gap-1 shrink-0">
            <div className="flex md:hidden items-center gap-0.5">
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
                aria-label="Bagikan dan template bio"
              >
                <Share2 className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => setEditorOpen(true)}
                className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
                aria-label="Edit halaman"
              >
                <SlidersHorizontal className="w-[18px] h-[18px]" />
              </button>
            </div>
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex h-10 px-4 rounded-xl bg-[var(--wa)] hover:bg-[var(--wa-hover)] text-white text-sm font-medium items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Chat WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Bio Link Profile & Direct Links */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <section className="rounded-3xl bg-[var(--surface)] border hairline p-6 shadow-[0_1px_2px_rgba(15,31,29,0.03)]">
              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl overflow-hidden shrink-0 border hairline bg-[var(--surface-muted)]">
                  <SafeImage
                    src={config.avatarUrl}
                    alt={`Logo ${config.brandName}`}
                    className="w-full h-full object-cover"
                    fallbackLabel="DM"
                  />
                </div>
                <div className="min-w-0">
                  <h1 className="text-xl font-bold tracking-tight text-[var(--ink)] leading-snug">
                    {config.brandName}
                  </h1>
                  <p className="text-sm text-[var(--accent-ink)] font-medium mt-0.5 leading-snug">
                    {config.tagline}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[var(--ink-muted)] mt-4">
                {config.description}
              </p>

              {/* Quiet unboxed metadata with typographic separator */}
              <div className="mt-3.5 text-xs text-[var(--ink-subtle)] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{config.locationLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{config.operatingHours}</span>
              </div>

              {/* Optional promo / info surface (no left accent border) */}
              {config.promoEnabled && (config.promoTitle || config.promoDetail) && (
                <div className="mt-5 rounded-2xl bg-[var(--accent-soft)] p-3.5">
                  <div className="text-xs font-semibold text-[var(--accent-ink)]">
                    {config.promoTitle}
                  </div>
                  {config.promoDetail && (
                    <p className="text-xs text-[var(--accent-ink)]/85 mt-1 leading-relaxed">
                      {config.promoDetail}
                    </p>
                  )}
                </div>
              )}

              {/* 3 Primary Action Buttons */}
              <div className="mt-5 space-y-2.5">
                {hasBookingForm ? (
                  <a
                    href={sanitizeExternalUrl(config.bookingFormUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 px-5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap active:scale-[0.99]"
                  >
                    <CalendarCheck className="w-[18px] h-[18px] shrink-0" />
                    <span>Booking Order / Langganan</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openBookingWithService()}
                    className="w-full h-12 px-5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap active:scale-[0.99] cursor-pointer"
                  >
                    <CalendarCheck className="w-[18px] h-[18px] shrink-0" />
                    <span>Booking Order / Langganan</span>
                  </button>
                )}

                <a
                  href={stampWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 px-5 rounded-xl border hairline-strong bg-[var(--surface)] hover:bg-[var(--surface-muted)] text-[var(--ink)] text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap active:scale-[0.99]"
                >
                  <Stamp className="w-[17px] h-[17px] text-[var(--accent)] shrink-0" />
                  <span>Cek Jumlah Stempel</span>
                </a>

                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 px-5 rounded-xl bg-[var(--wa)] hover:bg-[var(--wa-hover)] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap active:scale-[0.99]"
                >
                  <WhatsAppIcon className="w-[17px] h-[17px] shrink-0" />
                  <span>Chat Langsung Admin</span>
                </a>
              </div>

              {/* Bio Link Stack */}
              <div className="mt-4 divide-y hairline border-t border-b hairline">
                <button
                  type="button"
                  onClick={() => openBookingWithService()}
                  className="w-full min-h-[52px] py-2.5 flex items-center justify-between gap-3 text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Calculator className="w-[18px] h-[18px] text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors truncate">
                        Estimasi Biaya &amp; Pesan Cepat
                      </div>
                      <div className="text-xs text-[var(--ink-subtle)] truncate">
                        Hitung perkiraan harga sebelum chat
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[var(--ink-subtle)] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <a
                  href={sanitizeExternalUrl(config.instagramUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] py-2.5 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <InstagramIcon className="w-[18px] h-[18px] text-[var(--ink-muted)] group-hover:text-[var(--ink)] shrink-0 transition-colors" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--ink)] truncate">
                        Instagram
                      </div>
                      <div className="text-xs text-[var(--ink-subtle)] truncate">
                        {config.instagramHandle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-subtle)] shrink-0 group-hover:text-[var(--ink)] transition-colors" />
                </a>

                <a
                  href={sanitizeExternalUrl(config.facebookUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] py-2.5 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FacebookIcon className="w-[18px] h-[18px] text-[var(--ink-muted)] group-hover:text-[var(--ink)] shrink-0 transition-colors" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--ink)] truncate">
                        Facebook
                      </div>
                      <div className="text-xs text-[var(--ink-subtle)] truncate">
                        {config.facebookLabel}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-subtle)] shrink-0 group-hover:text-[var(--ink)] transition-colors" />
                </a>

                <a
                  href={sanitizeExternalUrl(config.mapsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] py-2.5 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <MapPin className="w-[18px] h-[18px] text-[var(--ink-muted)] group-hover:text-[var(--ink)] shrink-0 transition-colors" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--ink)] truncate">
                        Area &amp; Google Maps
                      </div>
                      <div className="text-xs text-[var(--ink-subtle)] truncate">
                        {config.mapsLabel}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-subtle)] shrink-0 group-hover:text-[var(--ink)] transition-colors" />
                </a>

                {config.email && (
                  <a
                    href={`mailto:${config.email}`}
                    className="w-full min-h-[52px] py-2.5 flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="w-[18px] h-[18px] text-[var(--ink-muted)] group-hover:text-[var(--ink)] shrink-0 transition-colors" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[var(--ink)] truncate">
                          Email
                        </div>
                        <div className="text-xs text-[var(--ink-subtle)] truncate">
                          {config.email}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--ink-subtle)] shrink-0 group-hover:text-[var(--ink)] transition-colors" />
                  </a>
                )}
              </div>

              {/* Owner / Visitor Utility Strip */}
              <div className="mt-4 pt-1 flex items-center justify-between gap-2 text-xs font-medium">
                <button
                  type="button"
                  onClick={handleCopyBioLink}
                  className="min-h-[38px] px-2.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {linkCopied ? (
                    <Check className="w-3.5 h-3.5 text-[var(--wa)]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{linkCopied ? 'Tersalin' : 'Salin Link'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShareOpen(true)}
                  className="min-h-[38px] px-2.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Bio IG/FB</span>
                </button>

                <button
                  type="button"
                  onClick={() => setEditorOpen(true)}
                  className="min-h-[38px] px-2.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>
            </section>
          </aside>

          {/* RIGHT COLUMN: Showcase, Pricing, Process, Gallery, Areas, FAQ */}
          <div className="lg:col-span-8 space-y-12">
            {/* Hero Visual Banner */}
            <section className="relative rounded-3xl overflow-hidden bg-[#172725] aspect-[16/10] sm:aspect-[16/9]">
              <SafeImage
                src={config.heroImageUrl}
                alt={`Hasil bersih-bersih ruang tamu oleh ${config.brandName}`}
                className="w-full h-full object-cover"
                fallbackLabel={config.brandName}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col items-start justify-end">
                <h2 className="text-[clamp(1.4rem,3vw,2.25rem)] font-bold tracking-tight text-white leading-[1.15] max-w-xl">
                  {config.heroHeadline}
                </h2>
                <p className="text-sm sm:text-[15px] text-white/88 mt-2 max-w-lg leading-relaxed">
                  {config.heroSubheadline}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href="#layanan"
                    className="h-10 px-4 rounded-xl bg-white text-[#0f1f1d] hover:bg-white/90 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <span>Lihat Daftar Harga</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openBookingWithService()}
                    className="h-10 px-4 rounded-xl bg-black/35 hover:bg-black/50 backdrop-blur-sm border border-white/25 text-white text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Hitung Estimasi</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Services & Pricing */}
            <section id="layanan" className="scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                    Layanan &amp; Daftar Harga
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)] mt-1">
                    Tarif jelas belum termasuk ongkos transport Rp1.000/km (maks. Rp25.000) dari titik awal Cibinong.
                  </p>
                </div>
                <span className="text-xs text-[var(--ink-subtle)] tabular-nums whitespace-nowrap">
                  {filteredServices.length} layanan tersedia
                </span>
              </div>

              {/* Segmented Filter Tabs (Interactive controls) */}
              <div
                className="mt-5 flex items-center gap-1 p-1 rounded-xl bg-[var(--surface-muted)] overflow-x-auto max-w-full"
                role="tablist"
                aria-label="Filter kategori layanan"
              >
                {categories.map((cat) => {
                  const selected = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCategory(cat)}
                      className={`h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {CATEGORY_LABELS[cat]}
                    </button>
                  );
                })}
              </div>

              {filteredServices.length === 0 ? (
                <div className="mt-6 rounded-2xl border hairline bg-[var(--surface)] p-8 text-center">
                  <p className="text-sm text-[var(--ink-muted)]">
                    Belum ada layanan aktif pada kategori ini.
                  </p>
                </div>
              ) : (
                <div className="mt-5 space-y-6">
                  {/* Photo-led featured horizontal cards */}
                  {photoServices.length > 0 && (
                    <div className="space-y-4">
                      {photoServices.map((service) => (
                        <article
                          key={service.id}
                          className="rounded-2xl bg-[var(--surface)] border hairline overflow-hidden flex flex-col sm:flex-row items-stretch"
                        >
                          <div className="sm:w-52 md:w-56 aspect-[4/3] sm:aspect-auto shrink-0 bg-[var(--surface-muted)]">
                            <SafeImage
                              src={service.image ?? ''}
                              alt={service.name}
                              className="w-full h-full object-cover"
                              fallbackLabel={service.name}
                            />
                          </div>
                          <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                            <div>
                              <div className="text-xs text-[var(--ink-subtle)] flex items-center gap-1.5">
                                <span>{CATEGORY_LABELS[service.category]}</span>
                                <span aria-hidden="true">·</span>
                                <span>{service.duration}</span>
                              </div>
                              <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[var(--ink)] mt-1">
                                {service.name}
                              </h3>
                              <p className="text-sm text-[var(--ink-muted)] mt-1.5 leading-relaxed">
                                {service.description}
                              </p>
                            </div>

                            <div className="flex items-center justify-between gap-3 pt-3 border-t hairline">
                              <div className="min-w-0">
                                <div className="text-[11px] text-[var(--ink-subtle)]">Tarif</div>
                                <div className="text-base font-bold text-[var(--ink)] tabular-nums">
                                  {formatRupiah(service.price)}
                                  <span className="text-xs font-normal text-[var(--ink-muted)]">
                                    {' '}
                                    / {service.unit}
                                  </span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => openBookingWithService(service.id)}
                                className="h-10 px-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                Pesan
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}

                  {/* Clean hairline-divided rows for additional services */}
                  {listServices.length > 0 && (
                    <div className="rounded-2xl bg-[var(--surface)] border hairline divide-y hairline overflow-hidden">
                      {listServices.map((service) => (
                        <article
                          key={service.id}
                          className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="text-xs text-[var(--ink-subtle)] flex items-center gap-1.5">
                              <span>{CATEGORY_LABELS[service.category]}</span>
                              <span aria-hidden="true">·</span>
                              <span>{service.duration}</span>
                            </div>
                            <h3 className="text-base font-semibold text-[var(--ink)] mt-0.5">
                              {service.name}
                            </h3>
                            <p className="text-sm text-[var(--ink-muted)] mt-1 leading-relaxed">
                              {service.description}
                            </p>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                            <div className="sm:text-right min-w-0">
                              <div className="text-[11px] text-[var(--ink-subtle)]">Tarif</div>
                              <div className="text-sm sm:text-base font-bold text-[var(--ink)] tabular-nums">
                                {formatRupiah(service.price)}
                              </div>
                              <div className="text-xs text-[var(--ink-muted)]">
                                / {service.unit}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => openBookingWithService(service.id)}
                              className="h-9 px-4 rounded-xl border hairline-strong text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Pesan
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Member Stamp Card Program */}
            {config.memberEnabled && (
              <section
                id="member"
                className="scroll-mt-24 rounded-3xl bg-[var(--surface)] border hairline p-6 sm:p-7"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="max-w-xl">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)]">
                      {config.memberTitle}
                    </h2>
                    <p className="text-sm text-[var(--ink-muted)] mt-2 leading-relaxed">
                      {config.memberDescription}
                    </p>
                  </div>
                  <div className="text-xs font-medium text-[var(--accent-ink)] whitespace-nowrap shrink-0">
                    Order ke-6 gratis 1 jam
                  </div>
                </div>

                {/* Clean 6-Slot Stamp Grid */}
                <div
                  className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-2.5"
                  aria-label="Ilustrasi kartu 5 stempel dan bonus order ke-6"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <div
                      key={num}
                      className="rounded-xl border hairline bg-[var(--canvas)] py-3 px-2 flex flex-col items-center justify-center text-center"
                    >
                      <span className="text-sm font-bold text-[var(--ink)] tabular-nums">
                        0{num}
                      </span>
                      <span className="text-[11px] text-[var(--ink-subtle)] mt-0.5">
                        Stempel
                      </span>
                    </div>
                  ))}
                  <div className="rounded-xl bg-[var(--accent-soft)] py-3 px-2 flex flex-col items-center justify-center text-center">
                    <span className="text-sm font-bold text-[var(--accent-ink)] tabular-nums">
                      06
                    </span>
                    <span className="text-[11px] font-medium text-[var(--accent-ink)] mt-0.5 whitespace-nowrap">
                      Gratis 1 jam
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[var(--ink-subtle)] leading-relaxed max-w-md">
                    <strong className="font-semibold text-[var(--ink-muted)]">Syarat:</strong>{' '}
                    {config.memberTerms}
                  </p>
                  <a
                    href={stampWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-4 rounded-xl border hairline-strong bg-[var(--surface)] hover:bg-[var(--surface-muted)] text-[var(--ink)] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Stamp className="w-4 h-4 text-[var(--accent)] shrink-0" />
                    <span>Cek Jumlah Stempel</span>
                  </a>
                </div>
              </section>
            )}

            {/* How to Order & Service Standards */}
            <section id="cara-pesan" className="scroll-mt-24 pt-2">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                Cara Pemesanan
              </h2>
              <p className="text-sm text-[var(--ink-muted)] mt-1">
                Cukup tiga langkah singkat dari DM atau bio link sampai tim tiba di lokasi.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {ORDER_STEPS.map((step) => (
                  <div key={step.number} className="pt-4 border-t hairline-strong">
                    <div className="text-xs font-semibold text-[var(--accent)] tabular-nums">
                      {step.number}
                    </div>
                    <h3 className="text-base font-semibold text-[var(--ink)] mt-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)] mt-1.5 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-3xl bg-[var(--surface)] border hairline p-6 sm:p-7">
                <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
                  Standar Pengerjaan Kami
                </h3>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                  {STANDARDS.map((item) => (
                    <div key={item.number} className="pt-3.5 border-t hairline">
                      <div className="text-sm font-semibold text-[var(--ink)]">
                        {item.number}. {item.title}
                      </div>
                      <p className="text-sm text-[var(--ink-muted)] mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Gallery */}
            <section id="galeri" className="scroll-mt-24">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                    Dokumentasi Layanan
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)] mt-1">
                    Ketuk foto untuk memperbesar tampilan hasil dan proses pengerjaan.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {config.gallery.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group text-left rounded-2xl overflow-hidden bg-[var(--surface)] border hairline transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[var(--surface-muted)]">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackLabel={item.title}
                      />
                    </div>
                    <div className="p-3.5">
                      <div className="text-sm font-semibold text-[var(--ink)]">
                        {item.title}
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 line-clamp-2 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Service Areas (Zero-pill clean inline list) */}
            <section className="pt-4 border-t hairline">
              <h2 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
                Area Jangkauan Panggilan
              </h2>
              <p className="text-sm text-[var(--ink-muted)] mt-2 leading-relaxed">
                {config.serviceAreas.join(' · ')}
              </p>
              <p className="text-xs text-[var(--ink-subtle)] mt-2">
                Lokasi Anda belum tercantum?{' '}
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--accent)] hover:underline"
                >
                  Tanyakan ketersediaan via WhatsApp
                </a>
                .
              </p>
            </section>

            {/* FAQ Accordion */}
            <section id="faq" className="scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                Pertanyaan Umum
              </h2>
              <p className="text-sm text-[var(--ink-muted)] mt-1">
                Informasi singkat yang paling sering ditanyakan pelanggan sebelum memesan.
              </p>

              <div className="mt-5 rounded-2xl bg-[var(--surface)] border hairline divide-y hairline overflow-hidden">
                {config.faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[var(--canvas)]/60 transition-colors cursor-pointer"
                      >
                        <span className="text-sm sm:text-[15px] font-medium text-[var(--ink)]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--ink-subtle)] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-[var(--ink-muted)] leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Bottom Conversion Callout */}
            <section className="rounded-3xl bg-[var(--surface)] border hairline p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[var(--ink)]">
                  Siap menjadwalkan bersih-bersih atau setrika?
                </h2>
                <p className="text-sm text-[var(--ink-muted)] mt-1">
                  Ceritakan kebutuhan Anda lewat WhatsApp untuk cek jadwal dan estimasi biaya hari ini.
                </p>
              </div>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-6 rounded-xl bg-[var(--wa)] hover:bg-[var(--wa-hover)] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                <span>Chat WhatsApp</span>
              </a>
            </section>
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="mt-12 border-t hairline bg-[var(--surface)]/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--ink-subtle)]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-[var(--ink)]">{config.brandName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatDisplayPhone(config.whatsappNumber)}</span>
            {config.email && (
              <>
                <span aria-hidden="true">·</span>
                <span>{config.email}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="hover:text-[var(--ink)] transition-colors whitespace-nowrap cursor-pointer"
            >
              Template Bio IG/FB
            </button>
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className="hover:text-[var(--ink)] transition-colors whitespace-nowrap cursor-pointer"
            >
              Edit Halaman
            </button>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl overflow-hidden bg-[var(--surface)] shadow-2xl animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black aspect-[4/3]">
              <SafeImage
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full object-cover"
                fallbackLabel={lightboxItem.title}
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Tutup foto"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-[var(--ink)]">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] mt-1">
                  {lightboxItem.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxItem(null);
                  openBookingWithService();
                }}
                className="h-10 px-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                Pesan Serupa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Sheets & Drawers */}
      <BookingSheet
        open={bookingOpen}
        config={config}
        initialServiceId={bookingServiceId}
        onClose={() => setBookingOpen(false)}
        onNotify={showToast}
      />

      <ShareSheet
        open={shareOpen}
        config={config}
        pageUrl={pageUrl}
        onClose={() => setShareOpen(false)}
        onNotify={showToast}
      />

      <EditorDrawer
        open={editorOpen}
        config={config}
        onChange={setConfig}
        onReset={handleReset}
        onClose={() => setEditorOpen(false)}
        onNotify={showToast}
      />

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-xl bg-[#0f1f1d] text-white text-sm font-medium shadow-lg flex items-center gap-2 whitespace-nowrap animate-sheet-up"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
