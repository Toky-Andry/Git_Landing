export function Mark({ size = 36 }: { size?: number }) {
  const dot = size * 0.24;
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        background: 'linear-gradient(160deg, #1c2431, #0f141c)',
        border: '1px solid #30363d',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 0,
        boxShadow: '0 0 24px rgba(63, 185, 80, 0.25)',
        flex: 'none',
      }}
    >
      <span
        style={{
          width: dot,
          height: dot,
          borderRadius: dot / 2,
          background: '#3fb950',
        }}
      />
      <span style={{ width: 3, height: size * 0.16, background: '#3fb950' }} />
      <span
        style={{
          width: dot * 1.4,
          height: dot * 1.4,
          borderRadius: dot,
          background: '#3fb950',
        }}
      />
    </span>
  );
}
