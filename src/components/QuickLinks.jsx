const DEFAULT_LINKS = [
  {
    name: 'Google',
    url: 'https://google.com',
    iconBg: 'bg-on-surface text-surface',
    iconName: 'travel_explore',
  },
  {
    name: 'GitHub',
    url: 'https://github.com',
    iconBg: 'bg-[#24292e] text-white',
    iconName: 'code',
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com',
    iconBg: 'bg-[#FF0000] text-white',
    iconName: 'play_arrow',
  },
  {
    name: 'Calendar',
    url: 'https://calendar.google.com',
    iconBg: 'bg-secondary text-on-secondary',
    iconName: 'calendar_month',
  },
  {
    name: 'Drive',
    url: 'https://drive.google.com',
    iconBg: 'bg-tertiary text-on-tertiary',
    iconName: 'folder_open',
  },
];

export default function QuickLinks() {
  return (
    <section
      id="tautan"
      aria-labelledby="tautan-heading"
      className="order-3 col-span-1 lg:col-span-12 mt-2 scroll-mt-24"
    >
      <h2
        id="tautan-heading"
        className="text-headline-md font-headline-md mb-4 flex items-center gap-2"
      >
        <span className="material-symbols-outlined">grid_view</span>
        Akses Cepat
      </h2>

      <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-3 sm:gap-4">
        {DEFAULT_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:w-24 h-20 bg-surface-container rounded-xl brutalist-border brutalist-shadow flex flex-col items-center justify-center gap-1.5 brutalist-hover brutalist-active transition-all group"
          >
            <div
              className={`w-9 h-9 rounded-lg border border-on-surface flex items-center justify-center group-hover:scale-105 transition-transform ${link.iconBg}`}
            >
              <span
                className="material-symbols-outlined"
                style={
                  link.iconName === 'play_arrow'
                    ? { fontVariationSettings: '"FILL" 1' }
                    : undefined
                }
              >
                {link.iconName}
              </span>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wide">
              {link.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
