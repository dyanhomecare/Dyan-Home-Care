import {useEffect, useState} from 'react';
import {Check, Copy, ExternalLink, X} from 'lucide-react';
import type {BioLinkConfig} from '../types/biolink';
import {copyToClipboard} from '../utils/format';

interface ShareSheetProps {
  open: boolean;
  config: BioLinkConfig;
  pageUrl: string;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function ShareSheet({open, config, pageUrl, onClose, onNotify}: ShareSheetProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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

  const igBioTemplate = [
    `${config.tagline}`,
    `General Cleaning · Setrika Panggilan · Paket Hemat`,
    `${config.operatingHours}`,
    `Cek harga & booking WA klik link di bawah:`,
    pageUrl,
  ].join('\n');

  const fbIntroTemplate = [
    `${config.brandName} melayani jasa bersih-bersih panggilan untuk rumah, apartemen, kost, dan kantor di area ${config.locationLabel}.`,
    `Harga transparan di awal & bayar setelah selesai.`,
    `Daftar harga & booking cepat: ${pageUrl}`,
  ].join('\n\n');

  const handleCopy = async (key: string, text: string, label: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      onNotify(`${label} tersalin`);
      window.setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${config.brandName} — ${config.tagline}. Cek daftar harga & booking di sini: ${pageUrl}`
  )}`;

  const fbShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[88vh] flex flex-col rounded-t-3xl md:rounded-2xl bg-[var(--surface)] text-[var(--ink)] shadow-2xl animate-sheet-up overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:hidden pt-3 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1 rounded-full bg-black/15" />
        </div>

        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 pt-3 pb-4 border-b hairline shrink-0">
          <div>
            <h2 id="share-sheet-title" className="text-lg font-semibold tracking-tight">
              Bagikan &amp; Template Bio IG / FB
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-0.5">
              Salin tautan atau teks siap tempel untuk profil Instagram dan Facebook Anda.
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

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          {/* Direct Link */}
          <div>
            <span className="text-xs font-medium text-[var(--ink-muted)]">Link Bio Anda</span>
            <div className="mt-1.5 flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={pageUrl}
                onFocus={(e) => e.target.select()}
                className="flex-1 min-w-0 h-11 px-3.5 rounded-xl border hairline bg-[var(--canvas)] text-sm text-[var(--ink)]"
              />
              <button
                type="button"
                onClick={() => handleCopy('link', pageUrl, 'Link bio')}
                className="h-11 px-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {copiedKey === 'link' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedKey === 'link' ? 'Tersalin' : 'Salin'}</span>
              </button>
            </div>
          </div>

          {/* IG Bio Template */}
          <div className="pt-1">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-sm font-semibold text-[var(--ink)]">Template Bio Instagram</span>
              <button
                type="button"
                onClick={() => handleCopy('ig', igBioTemplate, 'Template bio IG')}
                className="text-xs font-medium text-[var(--accent)] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'ig' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'ig' ? 'Tersalin' : 'Salin teks'}</span>
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[var(--ink-muted)] bg-[var(--canvas)] border hairline rounded-xl p-3.5">
              {igBioTemplate}
            </pre>
          </div>

          {/* FB Intro Template */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-sm font-semibold text-[var(--ink)]">Template Intro / Post Facebook</span>
              <button
                type="button"
                onClick={() => handleCopy('fb', fbIntroTemplate, 'Template intro FB')}
                className="text-xs font-medium text-[var(--accent)] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'fb' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'fb' ? 'Tersalin' : 'Salin teks'}</span>
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[var(--ink-muted)] bg-[var(--canvas)] border hairline rounded-xl p-3.5">
              {fbIntroTemplate}
            </pre>
          </div>

          {/* Quick Share Targets */}
          <div className="pt-2 border-t hairline flex flex-wrap gap-2.5">
            <a
              href={waShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] h-11 px-4 rounded-xl border hairline-strong text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>Kirim ke WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a
              href={fbShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] h-11 px-4 rounded-xl border hairline-strong text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>Bagikan ke Facebook</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
