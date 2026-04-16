export default function Ticker() {
  const items = [
    '💧 FREE IN-HOME WATER TESTING',
    '⚡ SAME-DAY SERVICE AVAILABLE',
    "🏆 VALRICO'S #1 WATER FILTRATION TEAM",
    '🔧 EXPERT INSTALL & REPAIR',
  ];

  // Duplicate for seamless loop
  const allItems = [...items, ...items];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-inner">
        {allItems.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
