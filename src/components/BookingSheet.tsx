import {useEffect, useMemo, useState} from 'react';
import {Check, Copy, Minus, Plus, X} from 'lucide-react';
import type {BioLinkConfig} from '../types/biolink';
import {DISTRICT_DATA} from '../data/bogorAreas';
import {buildWhatsAppUrl, copyToClipboard, formatRupiah} from '../utils/format';
import {WhatsAppIcon} from './Icons';

interface BookingSheetProps {
  open: boolean;
  config: BioLinkConfig;
  initialServiceId?: string | null;
  onClose: () => void;
  onNotify: (message: string) => void;
}

const TIME_SLOTS = ['Pagi (08.00–11.00)', 'Siang (11.00–14.00)', 'Sore (14.00–17.00)', 'Fleksibel'];
const MANUAL_OPTION = '__manual__';

export function BookingSheet({
  open,
  config,
  initialServiceId,
  onClose,
  onNotify,
}: BookingSheetProps) {
  const activeServices = useMemo(
    () => config.services.filter((s) => s.active),
    [config.services]
  );

  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState('');
  const [selectedKecamatan, setSelectedKecamatan] = useState(DISTRICT_DATA[0].kecamatan);
  const [selectedKelurahan, setSelectedKelurahan] = useState(DISTRICT_DATA[0].kelurahan[0]);
  const [customKecamatan, setCustomKecamatan] = useState('');
  const [customKelurahan, setCustomKelurahan] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const activeDistrict = useMemo(
    () => DISTRICT_DATA.find((d) => d.kecamatan === selectedKecamatan) ?? null,
    [selectedKecamatan]
  );

  const handleKecamatanChange = (nextKec: string) => {
    setSelectedKecamatan(nextKec);
    if (nextKec === MANUAL_OPTION) {
      setSelectedKelurahan(MANUAL_OPTION);
    } else {
      const found = DISTRICT_DATA.find((d) => d.kecamatan === nextKec);
      setSelectedKelurahan(found?.kelurahan[0] ?? MANUAL_OPTION);
      setCustomKelurahan('');
    }
  };

  useEffect(() => {
    if (!open) return;
    if (initialServiceId) {
      const target = activeServices.find((s) => s.id === initialServiceId);
      const minQty = target?.minQty ?? 1;
      setQuantities((prev) => ({
        ...prev,
        [initialServiceId]:
          prev[initialServiceId] && prev[initialServiceId] >= minQty
            ? prev[initialServiceId]
            : minQty,
      }));
    } else if (activeServices.length > 0 && Object.values(quantities).every((v) => !v)) {
      const first = activeServices[0];
      setQuantities({[first.id]: first.minQty ?? 1});
    }
    setCopied(false);
  }, [open, initialServiceId]);

  useEffect(() => {
    if (!open) return;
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

  const adjustQty = (id: string, delta: number) => {
    const service = activeServices.find((s) => s.id === id);
    const minQty = service?.minQty ?? 1;
    setQuantities((prev) => {
      const current = prev[id] ?? 0;
      if (delta > 0) {
        return {...prev, [id]: current === 0 ? minQty : current + 1};
      }
      if (current <= minQty) {
        return {...prev, [id]: 0};
      }
      return {...prev, [id]: current - 1};
    });
  };

  const selectedItems = activeServices
    .map((service) => ({service, qty: quantities[service.id] ?? 0}))
    .filter((entry) => entry.qty > 0);

  const totalEstimate = selectedItems.reduce(
    (sum, item) => sum + item.service.price * item.qty,
    0
  );

  const waMessage = (() => {
    const lines: string[] = [
      `Halo ${config.brandName}, saya mau booking / cek jadwal jasa bersih-bersih & setrika:`,
      '',
    ];
    if (selectedItems.length > 0) {
      lines.push('Rincian layanan:');
      selectedItems.forEach(({service, qty}) => {
        const unitLabel = service.unit.startsWith('per ')
          ? service.unit.replace(/^per\s+/i, '')
          : service.unit;
        lines.push(
          `- ${service.name} (${qty} ${unitLabel}) — ${formatRupiah(service.price * qty)}`
        );
      });
      lines.push(`Estimasi biaya awal: ${formatRupiah(totalEstimate)}`);
      lines.push(
        '(Belum termasuk ongkos transport Rp1.000/km, maks. Rp25.000 dari titik awal Cibinong)'
      );
    } else {
      lines.push('Layanan: Masih ingin konsultasi dulu.');
    }
    const kecLabel =
      selectedKecamatan === MANUAL_OPTION ? customKecamatan.trim() : selectedKecamatan;
    const kelLabel =
      selectedKelurahan === MANUAL_OPTION ? customKelurahan.trim() : selectedKelurahan;

    const areaParts: string[] = [];
    if (kelLabel) areaParts.push(`Kel./Desa ${kelLabel}`);
    if (kecLabel) {
      areaParts.push(
        activeDistrict ? `Kec. ${kecLabel} (${activeDistrict.region})` : `Kec. ${kecLabel}`
      );
    }
    const formattedArea = areaParts.length > 0 ? areaParts.join(', ') : 'Belum ditentukan';

    lines.push('');
    if (customerName.trim()) lines.push(`Nama: ${customerName.trim()}`);
    lines.push(`Lokasi: ${formattedArea}`);
    if (date) lines.push(`Tanggal: ${date}`);
    lines.push(`Waktu: ${timeSlot}`);
    if (notes.trim()) lines.push(`Detail pekerjaan & alamat: ${notes.trim()}`);
    lines.push('');
    lines.push('Mohon info ketersediaan slot dan konfirmasi total biayanya ya. Terima kasih.');
    return lines.join('\n');
  })();

  const waUrl = buildWhatsAppUrl(config.whatsappNumber, waMessage);

  const handleCopyMessage = async () => {
    const ok = await copyToClipboard(waMessage);
    if (ok) {
      setCopied(true);
      onNotify('Format pesan WhatsApp tersalin');
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] flex flex-col rounded-t-3xl md:rounded-2xl bg-[var(--surface)] text-[var(--ink)] shadow-2xl animate-sheet-up overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle mobile */}
        <div className="md:hidden pt-3 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1 rounded-full bg-black/15" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 pt-3 pb-4 border-b hairline shrink-0">
          <div>
            <h2 id="booking-sheet-title" className="text-lg font-semibold tracking-tight">
              Estimasi &amp; Pesan Cepat
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-0.5">
              Pilih layanan untuk menghitung estimasi awal sebelum kirim ke WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-6">
          {/* Services list */}
          <div>
            <div className="flex items-baseline justify-between mb-3">
              <h3 className="text-sm font-semibold text-[var(--ink)]">Pilih Layanan</h3>
              <span className="text-xs text-[var(--ink-subtle)] tabular-nums">
                {selectedItems.length} dipilih
              </span>
            </div>
            <div className="divide-y hairline border-t border-b hairline">
              {activeServices.map((service) => {
                const qty = quantities[service.id] ?? 0;
                return (
                  <div
                    key={service.id}
                    className="py-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--ink)] truncate">
                        {service.name}
                      </div>
                      <div className="text-xs text-[var(--ink-muted)] mt-0.5 tabular-nums">
                        {formatRupiah(service.price)} / {service.unit}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => adjustQty(service.id, -1)}
                        disabled={qty === 0}
                        className="w-9 h-9 rounded-lg border hairline flex items-center justify-center text-[var(--ink)] hover:bg-[var(--surface-muted)] disabled:opacity-35 disabled:hover:bg-transparent transition-colors cursor-pointer"
                        aria-label={`Kurangi ${service.name}`}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustQty(service.id, 1)}
                        className="w-9 h-9 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-ink)] flex items-center justify-center hover:brightness-95 transition-all cursor-pointer"
                        aria-label={`Tambah ${service.name}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Schedule & Location */}
          <div className="space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-[var(--ink-muted)]">Nama Anda</span>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Mis. Rina / Budi"
                className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              />
            </label>

            {/* 2-Layer Location Selector: Kecamatan -> Kelurahan / Desa */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-medium text-[var(--ink-muted)]">Kecamatan</span>
                <select
                  value={selectedKecamatan}
                  onChange={(e) => handleKecamatanChange(e.target.value)}
                  className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                >
                  {DISTRICT_DATA.map((item) => (
                    <option key={item.kecamatan} value={item.kecamatan}>
                      {item.kecamatan} ({item.region})
                    </option>
                  ))}
                  <option value={MANUAL_OPTION}>Lainnya (ketik manual)</option>
                </select>
              </label>

              {selectedKecamatan === MANUAL_OPTION ? (
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">
                    Nama Kecamatan
                  </span>
                  <input
                    type="text"
                    value={customKecamatan}
                    onChange={(e) => setCustomKecamatan(e.target.value)}
                    placeholder="Ketik nama kecamatan"
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </label>
              ) : (
                <label className="block">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">
                    Kelurahan / Desa
                  </span>
                  <select
                    value={selectedKelurahan}
                    onChange={(e) => setSelectedKelurahan(e.target.value)}
                    className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  >
                    {(activeDistrict?.kelurahan ?? []).map((kel) => (
                      <option key={kel} value={kel}>
                        {kel}
                      </option>
                    ))}
                    <option value={MANUAL_OPTION}>Lainnya (ketik manual)</option>
                  </select>
                </label>
              )}
            </div>

            {(selectedKecamatan === MANUAL_OPTION || selectedKelurahan === MANUAL_OPTION) && (
              <label className="block">
                <span className="text-xs font-medium text-[var(--ink-muted)]">
                  Nama Kelurahan / Desa
                </span>
                <input
                  type="text"
                  value={customKelurahan}
                  onChange={(e) => setCustomKelurahan(e.target.value)}
                  placeholder="Ketik nama kelurahan / desa / perumahan"
                  className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              </label>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                Rencana Tanggal (opsional)
              </span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[var(--ink-muted)]">Preferensi Jam</span>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="mt-1.5 w-full h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
            </div>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              Detail Pekerjaan / Kondisi Rumah &amp; Patokan Alamat (opsional)
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Mis. sapu & pel ruang tamu + 2 kamar, sikat kamar mandi, setrika 1 keranjang. Rumah dekat gerbang perumahan..."
              className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border hairline bg-[var(--canvas)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
            />
          </label>
        </div>

        {/* Sticky Footer */}
        <div className="px-5 sm:px-6 pt-4 pb-safe border-t hairline bg-[var(--surface)] shrink-0 space-y-3">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <div className="text-xs text-[var(--ink-muted)]">Estimasi biaya awal</div>
              <div className="text-xs text-[var(--ink-subtle)]">
                Belum termasuk ongkos transport (Rp1.000/km, maks. Rp25.000)
              </div>
            </div>
            <div className="text-xl font-bold tracking-tight text-[var(--ink)] tabular-nums shrink-0">
              {selectedItems.length > 0 ? formatRupiah(totalEstimate) : 'Konsultasi'}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyMessage}
              className="h-12 px-4 rounded-xl border hairline-strong text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[var(--wa)]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Tersalin' : 'Salin Pesan'}</span>
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-12 px-5 rounded-xl bg-[var(--wa)] hover:bg-[var(--wa-hover)] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Kirim ke WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
