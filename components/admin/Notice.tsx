export default function Notice({ tone = 'ok', children }: { tone?: 'ok' | 'warn' | 'error'; children: React.ReactNode }) {
  const color = tone === 'error' ? 'border-[#a2342b] text-[#a2342b]' : tone === 'warn' ? 'border-leaf' : 'border-ink';
  return (
    <p role={tone === 'error' ? 'alert' : 'status'} className={`mb-6 border-l-2 bg-paper px-4 py-3 ${color}`}>
      {children}
    </p>
  );
}
