import {useEffect, useState} from 'react';
import {Plus, RotateCcw, Trash2, X} from 'lucide-react';
import type {BioLinkConfig, FaqItem, ServiceCategory, ServiceItem} from '../types/biolink';
import {CATEGORY_LABELS, THEME_PRESETS} from '../data/defaultConfig';

type EditorTab = 'profil' | 'kontak' | 'layanan' | 'faq';

interface EditorDrawerProps {
  open: boolean;
  config: BioLinkConfig;
  onChange: (next: BioLinkConfig) => void;
  onReset: () => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function EditorDrawer({
  open,
  config,
  onChange,
  onReset,
  onClose,
  onNotify,
}: EditorDrawerProps) {
  const [tab, setTab] = useState<EditorTab>('profil');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!open) return;
    setConfirmReset(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const update = <K extends keyof BioLinkConfig>(key: K, value: BioLinkConfig[K]) => {
    onChange({...config, [key]: value});
  };

  const updateService = (id: string, patch: Partial<ServiceItem>) => {
    update(
      'services',
      config.services.map((s) => (s.id === id ? {...s, ...patch} : s))
    );
  };

  const addService = () => {
    const newItem: ServiceItem = {
      id: `layanan-${Date.now()}`,
      name: 'Layanan Baru',
      category: 'bersih',
      description: 'Tulis penjelasan singkat mengenai layanan ini.',
      price: 100000,
      unit: 'sesi',
      duration: '60 menit',
      active: true,
    };
    update('services', [...config.services, newItem]);
  };

  const removeService = (id: string) => {
    update(
      'services',
      config.services.filter((s) => s.id !== id)
    );
  };

  const updateFaq = (id: string, patch: Partial<FaqItem>) => {
    update(
      'faqs',
      config.faqs.map((f) => (f.id === id ? {...f, ...patch} : f))
    );
  };

  const addFaq = () => {
    update('faqs', [
      ...config.faqs,
      {
        id: `faq-${Date.now()}`,
        question: 'Pertanyaan baru?',
        answer: 'Tulis jawaban singkat dan jelas untuk pelanggan.',
      },
    ]);
  };

  const removeFaq = (id: string) => {
    update(
      'faqs',
      config.faqs.filter((f) => f.id !== id)
    );
  };

  const tabs: Array<{id: EditorTab; label: string}> = [
    {id: 'profil', label: 'Profil'},
    {id: 'kontak', label: 'Kontak'},
    {id: 'layanan', label: 'Layanan'},
    {id: 'faq', label: 'FAQ'},
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full flex flex-col bg-[var(--surface)] text-[var(--ink)] shadow-2xl animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b hairline flex items-start justify-between gap-3 shrink-0">
          <div>
            <h2 id="editor-title" className="text-base font-semibold tracking-tight">
              Atur Halaman Bio Link
            </h2>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              Semua perubahan langsung tersimpan di perangkat ini.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            aria-label="Tutup editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="px-5 py-3 border-b hairline shrink-0">
          <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[var(--surface-muted)]">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`h-9 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  tab === item.id
                    ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {tab === 'profil' && (
            <>
              <div>
                <span className="text-xs font-medium text-[var(--ink-muted)]">Warna Aksen</span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {THEME_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => update('accent', preset.id)}
                      className={`px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        config.accent === preset.id
                          ? 'border-[var(--ink)] bg-[var(--surface-muted)]'
                          : 'hairline hover:bg-[var(--canvas)]'
                      }`}
                    >
                      <span
                        className="block w-5 h-5 rounded-full mb-1.5"
                        style={{backgroundColor: preset.swatch}}
                      />
                      <span className="block text-xs font-medium text-[var(--ink)] truncate">
                        {preset.name.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="text-xs font-medium text-[var(--ink-muted)]">Nama Usaha</span>
                <input
                  type="text"
                  value={config.brandName}
                  onChange={(e) => update('brandName', e.target.value)}
                  className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[var(--ink-muted)]">Tagline Singkat</span>
                <input
                  type="text"
                  value={config.tagline}
                  onChange={(e) => update('tagline', e.target.value)}
                  className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[var(--ink-muted)]">Deskripsi Profil</span>
                <textarea
                  rows={3}
                  value={config.description}
                  onChange={(e) => update('description', e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-4">
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">Kota / Wilayah</span>
                  <input
                    type="text"
                    value={config.locationLabel}
                    onChange={(e) => update('locationLabel', e.target.value)}
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">Jam Operasional</span>
                  <input
                    type="text"
                    value={config.operatingHours}
                    onChange={(e) => update('operatingHours', e.target.value)}
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </label>
              </div>

              <div className="pt-3 border-t hairline space-y-3">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-sm font-medium">Tampilkan Info / Promo</span>
                  <input
                    type="checkbox"
                    checked={config.promoEnabled}
                    onChange={(e) => update('promoEnabled', e.target.checked)}
                    className="w-4 h-4 accent-[var(--accent)]"
                  />
                </label>
                {config.promoEnabled && (
                  <>
                    <input
                      type="text"
                      value={config.promoTitle}
                      onChange={(e) => update('promoTitle', e.target.value)}
                      placeholder="Judul info atau promo"
                      className="w-full h-10 px-3 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                    />
                    <textarea
                      rows={2}
                      value={config.promoDetail}
                      onChange={(e) => update('promoDetail', e.target.value)}
                      placeholder="Keterangan singkat"
                      className="w-full px-3 py-2 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                    />
                  </>
                )}
              </div>

              <div className="pt-3 border-t hairline space-y-3">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-sm font-medium">Tampilkan Program Member</span>
                  <input
                    type="checkbox"
                    checked={config.memberEnabled}
                    onChange={(e) => update('memberEnabled', e.target.checked)}
                    className="w-4 h-4 accent-[var(--accent)]"
                  />
                </label>
                {config.memberEnabled && (
                  <>
                    <input
                      type="text"
                      value={config.memberTitle}
                      onChange={(e) => update('memberTitle', e.target.value)}
                      placeholder="Judul program member"
                      className="w-full h-10 px-3 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                    />
                    <textarea
                      rows={3}
                      value={config.memberDescription}
                      onChange={(e) => update('memberDescription', e.target.value)}
                      placeholder="Penjelasan kartu stempel"
                      className="w-full px-3 py-2 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                    />
                    <textarea
                      rows={2}
                      value={config.memberTerms}
                      onChange={(e) => update('memberTerms', e.target.value)}
                      placeholder="Syarat & ketentuan"
                      className="w-full px-3 py-2 rounded-xl border hairline bg-[var(--canvas)] text-xs focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                    />
                  </>
                )}
              </div>

              <div className="pt-3 border-t hairline">
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">
                    Area Layanan (pisahkan dengan koma)
                  </span>
                  <textarea
                    rows={2}
                    value={config.serviceAreas.join(', ')}
                    onChange={(e) =>
                      update(
                        'serviceAreas',
                        e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean)
                      )
                    }
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                  />
                </label>
              </div>
            </>
          )}

          {tab === 'kontak' && (
            <>
              <label className="block">
                <span className="text-xs font-medium text-[var(--ink-muted)]">
                  Nomor WhatsApp (gunakan 628... atau 08...)
                </span>
                <input
                  type="tel"
                  value={config.whatsappNumber}
                  onChange={(e) => update('whatsappNumber', e.target.value)}
                  placeholder="6281234567890"
                  className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[var(--ink-muted)]">
                  Pesan Pembuka WhatsApp
                </span>
                <textarea
                  rows={2}
                  value={config.whatsappGreeting}
                  onChange={(e) => update('whatsappGreeting', e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[var(--ink-muted)]">
                  Link Google Form (Booking Order / Langganan)
                </span>
                <input
                  type="url"
                  value={config.bookingFormUrl}
                  onChange={(e) => update('bookingFormUrl', e.target.value)}
                  placeholder="https://forms.gle/..."
                  className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <span className="block text-[11px] text-[var(--ink-subtle)] mt-1">
                  Tempel tautan Google Form yang terhubung ke Google Sheets Anda.
                </span>
              </label>

              <div className="pt-3 border-t hairline space-y-3">
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">Username Instagram</span>
                  <input
                    type="text"
                    value={config.instagramHandle}
                    onChange={(e) => update('instagramHandle', e.target.value)}
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">Link Profil Instagram</span>
                  <input
                    type="url"
                    value={config.instagramUrl}
                    onChange={(e) => update('instagramUrl', e.target.value)}
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </label>
              </div>

              <div className="pt-3 border-t hairline space-y-3">
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">Nama Halaman Facebook</span>
                  <input
                    type="text"
                    value={config.facebookLabel}
                    onChange={(e) => update('facebookLabel', e.target.value)}
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">Link Halaman Facebook</span>
                  <input
                    type="url"
                    value={config.facebookUrl}
                    onChange={(e) => update('facebookUrl', e.target.value)}
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </label>
              </div>

              <div className="pt-3 border-t hairline space-y-3">
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">Label Google Maps</span>
                  <input
                    type="text"
                    value={config.mapsLabel}
                    onChange={(e) => update('mapsLabel', e.target.value)}
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">Link Google Maps</span>
                  <input
                    type="url"
                    value={config.mapsUrl}
                    onChange={(e) => update('mapsUrl', e.target.value)}
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">Email</span>
                  <input
                    type="email"
                    value={config.email}
                    onChange={(e) => update('email', e.target.value)}
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </label>
              </div>
            </>
          )}

          {tab === 'layanan' && (
            <div className="space-y-4">
              {config.services.map((service) => (
                <div
                  key={service.id}
                  className="p-3.5 rounded-xl border hairline bg-[var(--canvas)] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={service.active}
                        onChange={(e) => updateService(service.id, {active: e.target.checked})}
                        className="w-4 h-4 accent-[var(--accent)]"
                      />
                      <span>{service.active ? 'Aktif' : 'Disembunyikan'}</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => removeService(service.id)}
                      className="p-1.5 rounded-lg text-[var(--ink-muted)] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      aria-label={`Hapus ${service.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={service.name}
                    onChange={(e) => updateService(service.id, {name: e.target.value})}
                    placeholder="Nama layanan"
                    className="w-full h-10 px-3 rounded-lg border hairline bg-[var(--surface)] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />

                  <textarea
                    rows={2}
                    value={service.description}
                    onChange={(e) => updateService(service.id, {description: e.target.value})}
                    placeholder="Deskripsi singkat"
                    className="w-full px-3 py-2 rounded-lg border hairline bg-[var(--surface)] text-xs focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                  />

                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="block">
                      <span className="text-[11px] text-[var(--ink-muted)]">Harga (Rp)</span>
                      <input
                        type="number"
                        min={0}
                        step={5000}
                        value={service.price}
                        onChange={(e) =>
                          updateService(service.id, {price: Math.max(0, Number(e.target.value) || 0)})
                        }
                        className="mt-1 w-full h-9 px-2.5 rounded-lg border hairline bg-[var(--surface)] text-xs tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[11px] text-[var(--ink-muted)]">Satuan</span>
                      <input
                        type="text"
                        value={service.unit}
                        onChange={(e) => updateService(service.id, {unit: e.target.value})}
                        placeholder="dudukan / sesi"
                        className="mt-1 w-full h-9 px-2.5 rounded-lg border hairline bg-[var(--surface)] text-xs focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[11px] text-[var(--ink-muted)]">Kategori</span>
                      <select
                        value={service.category}
                        onChange={(e) =>
                          updateService(service.id, {
                            category: e.target.value as Exclude<ServiceCategory, 'semua'>,
                          })
                        }
                        className="mt-1 w-full h-9 px-2 rounded-lg border hairline bg-[var(--surface)] text-xs focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      >
                        <option value="bersih">{CATEGORY_LABELS.bersih}</option>
                        <option value="setrika">{CATEGORY_LABELS.setrika}</option>
                        <option value="paket">{CATEGORY_LABELS.paket}</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="text-[11px] text-[var(--ink-muted)]">Estimasi Durasi</span>
                      <input
                        type="text"
                        value={service.duration}
                        onChange={(e) => updateService(service.id, {duration: e.target.value})}
                        placeholder="60 menit"
                        className="mt-1 w-full h-9 px-2.5 rounded-lg border hairline bg-[var(--surface)] text-xs focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      />
                    </label>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addService}
                className="w-full h-11 rounded-xl border border-dashed hairline-strong text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Layanan</span>
              </button>
            </div>
          )}

          {tab === 'faq' && (
            <div className="space-y-4">
              {config.faqs.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border hairline bg-[var(--canvas)] space-y-2.5"
                >
                  <div className="flex items-start gap-2">
                    <input
                      type="text"
                      value={item.question}
                      onChange={(e) => updateFaq(item.id, {question: e.target.value})}
                      placeholder="Pertanyaan"
                      className="flex-1 h-10 px-3 rounded-lg border hairline bg-[var(--surface)] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                    />
                    <button
                      type="button"
                      onClick={() => removeFaq(item.id)}
                      className="min-w-[36px] min-h-[36px] rounded-lg flex items-center justify-center text-[var(--ink-muted)] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      aria-label="Hapus FAQ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={item.answer}
                    onChange={(e) => updateFaq(item.id, {answer: e.target.value})}
                    placeholder="Jawaban"
                    className="w-full px-3 py-2 rounded-lg border hairline bg-[var(--surface)] text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={addFaq}
                className="w-full h-11 rounded-xl border border-dashed hairline-strong text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Pertanyaan</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 pt-3.5 pb-safe border-t hairline bg-[var(--surface)] shrink-0">
          {confirmReset ? (
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-[var(--ink-muted)]">Kembalikan ke data awal?</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="h-9 px-3 rounded-lg border hairline text-xs font-medium hover:bg-[var(--surface-muted)] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setConfirmReset(false);
                    onNotify('Halaman dikembalikan ke pengaturan awal');
                  }}
                  className="h-9 px-3 rounded-lg bg-red-600 text-white text-xs font-medium hover:bg-red-700 cursor-pointer"
                >
                  Ya, Reset
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="h-10 px-3 rounded-xl text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Default</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNotify('Perubahan tersimpan');
                  onClose();
                }}
                className="h-10 px-5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Selesai
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
