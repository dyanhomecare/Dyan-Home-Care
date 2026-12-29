import type {BioLinkConfig} from '../types/biolink';
import {DEFAULT_CONFIG} from '../data/defaultConfig';

export const STORAGE_KEY = 'dmclean_biolink_config_v12';

export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return 'Rp ' + safe.toLocaleString('id-ID');
}

export function normalizeWaNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    return '62' + digits.slice(1);
  }
  if (digits.startsWith('8')) {
    return '62' + digits;
  }
  return digits;
}

export function formatDisplayPhone(raw: string): string {
  const normalized = normalizeWaNumber(raw);
  if (!normalized) return '-';
  if (normalized.startsWith('62') && normalized.length >= 10) {
    const rest = normalized.slice(2);
    const groups = rest.match(/.{1,4}/g) ?? [rest];
    return `+62 ${groups.join('-')}`;
  }
  return `+${normalized}`;
}

export function sanitizeExternalUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^mailto:/i.test(trimmed)) return trimmed;
  if (/^tel:/i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/')) return trimmed;
  return `https://${trimmed}`;
}

export function buildWhatsAppUrl(phoneRaw: string, message: string): string {
  const phone = normalizeWaNumber(phoneRaw);
  const encoded = encodeURIComponent(message.trim());
  if (!phone) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function loadConfig(): BioLinkConfig {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_CONFIG;
    const parsed = JSON.parse(saved) as Partial<BioLinkConfig>;
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      services:
        Array.isArray(parsed.services) && parsed.services.length > 0
          ? parsed.services
          : DEFAULT_CONFIG.services,
      faqs:
        Array.isArray(parsed.faqs)
          ? parsed.faqs
          : DEFAULT_CONFIG.faqs,
      serviceAreas:
        Array.isArray(parsed.serviceAreas) && parsed.serviceAreas.length > 0
          ? parsed.serviceAreas
          : DEFAULT_CONFIG.serviceAreas,
      gallery:
        Array.isArray(parsed.gallery) && parsed.gallery.length > 0
          ? parsed.gallery
          : DEFAULT_CONFIG.gallery,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveConfig(config: BioLinkConfig): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function clearConfig(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.top = '-9999px';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}
