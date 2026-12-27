export function AuroraBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-emerald-void">
      <div
        className="aurora-orb-a absolute -top-40 -left-28 h-[600px] w-[600px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(16,185,129,0.28) 0%, rgba(34,211,238,0.20) 52%, transparent 78%)',
        }}
      />
      <div
        className="aurora-orb-b absolute top-10 -right-36 h-[640px] w-[640px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.28) 0%, rgba(34,211,238,0.16) 50%, transparent 78%)',
        }}
      />
      <div
        className="absolute bottom-[-180px] left-1/3 h-[520px] w-[520px] rounded-full opacity-40 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.24) 0%, transparent 74%)',
        }}
      />
    </div>
  );
}
