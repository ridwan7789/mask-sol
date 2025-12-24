export const GridOverlay = () => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none opacity-[0.02]"
      style={{
        zIndex: 1,
        backgroundImage: `
          linear-gradient(hsl(187 100% 50% / 0.5) 1px, transparent 1px),
          linear-gradient(90deg, hsl(187 100% 50% / 0.5) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }}
    />
  );
};
