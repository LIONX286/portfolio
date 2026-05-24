const ScanlineOverlay = () => (
  <div
    className="pointer-events-none fixed inset-0 z-[100]"
    style={{
      background:
        "linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.1) 50%), linear-gradient(90deg, rgba(255,0,0,0.02), rgba(0,255,0,0.005), rgba(0,0,255,0.02))",
      backgroundSize: "100% 2px, 5px 100%",
      opacity: 0.2,
      mixBlendMode: "overlay",
    }}
  />
);

export default ScanlineOverlay;