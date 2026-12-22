'use client';

/* Accessible on/off switch (RTL friendly). */
export default function Toggle({ on, onChange, disabled, label }: {
  on: boolean; onChange: (v: boolean) => void; disabled?: boolean; label: string;
}) {
  return (
    <button
      type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled}
      onClick={() => onChange(!on)}
      style={{
        width: '44px', height: '24px', borderRadius: '999px', position: 'relative', flexShrink: 0,
        cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.4 : 1,
        background: on ? 'var(--nasab-gold)' : 'rgba(255,255,255,0.12)',
        border: '1px solid ' + (on ? 'var(--nasab-gold)' : 'rgba(255,255,255,0.15)'),
        transition: 'background .2s',
      }}
    >
      <span style={{
        position: 'absolute', top: '2px', right: on ? '22px' : '2px', width: '18px', height: '18px',
        borderRadius: '50%', background: on ? '#0D0B09' : '#CFC8BE', transition: 'right .2s',
      }} />
    </button>
  );
}
