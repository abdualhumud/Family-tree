'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

/* ─────────────────────────────────────────────────────────────────────────────
   Shared lightweight dialog + toast used by "add / settings" actions.
───────────────────────────────────────────────────────────────────────────── */

export interface QuickField {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'textarea' | 'select' | 'checkbox';
  options?: string[];
  placeholder?: string;
  required?: boolean;
  defaultValue?: string | boolean;
}

interface QuickDialogProps {
  open: boolean;
  title: string;
  description?: string;
  fields: QuickField[];
  submitLabel?: string;
  /** return a message to keep the dialog open and show it as an error */
  onSubmit: (values: Record<string, string | boolean>) => void | string;
  onClose: () => void;
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 12px', borderRadius: '10px',
  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.2)',
  color: '#FAFAF8', fontSize: '13px', fontFamily: 'IBM Plex Sans Arabic, sans-serif', outline: 'none',
};

export function QuickDialog({ open, title, description, fields, submitLabel = 'حفظ', onSubmit, onClose }: QuickDialogProps) {
  const initial = () => Object.fromEntries(fields.map(f => [f.key, f.defaultValue ?? (f.type === 'checkbox' ? false : '')]));
  const [values, setValues] = useState<Record<string, string | boolean>>(initial);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const missing = fields.find(f => f.required && !String(values[f.key] ?? '').trim());
    if (missing) { setError(`الحقل «${missing.label}» مطلوب`); return; }
    const err = onSubmit(values);
    if (typeof err === 'string') { setError(err); return; }
    setError('');
    setValues(initial());
  };

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title} onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.78)', zIndex: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <form onSubmit={submit} onClick={e => e.stopPropagation()} className="glass-card"
        style={{ width: 'min(480px, 100%)', maxHeight: '90vh', overflowY: 'auto', padding: '24px', direction: 'rtl' }}>
        <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif', marginBottom: '4px' }}>{title}</div>
        {description && <div style={{ fontSize: '12px', color: '#9A928A', marginBottom: '16px', lineHeight: 1.7 }}>{description}</div>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: description ? 0 : '14px' }}>
          {fields.map(f => (
            <label key={f.key} style={{ display: 'flex', flexDirection: f.type === 'checkbox' ? 'row' : 'column', alignItems: f.type === 'checkbox' ? 'center' : 'stretch', gap: '6px', fontSize: '12px', color: '#E8E2D9' }}>
              {f.type === 'checkbox' ? (
                <>
                  <input type="checkbox" checked={Boolean(values[f.key])} onChange={e => setValues(v => ({ ...v, [f.key]: e.target.checked }))} />
                  <span>{f.label}</span>
                </>
              ) : (
                <>
                  <span>{f.label}{f.required && <span style={{ color: '#E67E22' }}> *</span>}</span>
                  {f.type === 'textarea' ? (
                    <textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }} placeholder={f.placeholder} value={String(values[f.key] ?? '')}
                      onChange={e => setValues(v => ({ ...v, [f.key]: e.target.value }))} />
                  ) : f.type === 'select' ? (
                    <select style={inputStyle} value={String(values[f.key] ?? '')} onChange={e => setValues(v => ({ ...v, [f.key]: e.target.value }))}>
                      {(f.options ?? []).map(o => <option key={o} value={o} style={{ background: '#161310' }}>{o}</option>)}
                    </select>
                  ) : (
                    <input style={inputStyle} type={f.type === 'number' ? 'number' : 'text'} placeholder={f.placeholder} value={String(values[f.key] ?? '')}
                      onChange={e => setValues(v => ({ ...v, [f.key]: e.target.value }))} />
                  )}
                </>
              )}
            </label>
          ))}
        </div>
        {error && <div role="alert" style={{ marginTop: '12px', fontSize: '12px', color: '#E57373' }}>{error}</div>}
        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center', padding: '10px' }}>{submitLabel}</button>
          <button type="button" className="btn-ghost" onClick={onClose} style={{ padding: '10px 18px' }}>إلغاء</button>
        </div>
      </form>
    </div>,
    document.body,
  );
}

/* ── Toast ───────────────────────────────────────────────────────────────── */
export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 3200);
    return () => clearTimeout(t);
  }, [msg]);
  const node = msg ? createPortal(
    <div role="status" aria-live="polite" style={{
      position: 'fixed', bottom: '90px', left: '50%', transform: 'translateX(-50%)', zIndex: 500,
      background: 'rgba(22,19,16,0.97)', border: '1px solid rgba(201,168,76,0.4)', color: '#FAFAF8',
      padding: '12px 20px', borderRadius: '12px', fontSize: '13px', boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
      fontFamily: 'IBM Plex Sans Arabic, sans-serif', maxWidth: '90vw', textAlign: 'center',
    }}>✓ {msg}</div>,
    document.body,
  ) : null;
  return { toast: setMsg, toastNode: node };
}
