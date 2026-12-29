export default function Logo({ dark = false, showText = true }) {
  return (
    <div className="flex items-center gap-3" data-testid="brand-logo">
      <svg
        width="42"
        height="42"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="23" fill="#1E3A2F" />
        <circle cx="24" cy="24" r="19.5" stroke="#C49A45" strokeOpacity="0.55" strokeWidth="1" />
        <path
          d="M13.5 23.5h21l-2.3 8.2a5.2 5.2 0 0 1-5 3.8h-6.4a5.2 5.2 0 0 1-5-3.8l-2.3-8.2z"
          fill="#FAF7F2"
        />
        <path d="M12.5 21.5h23v2h-23z" fill="#FAF7F2" />
        <rect
          x="25.2"
          y="8.6"
          width="3.6"
          height="13.5"
          rx="1.8"
          transform="rotate(26 27 15.3)"
          fill="#C49A45"
        />
        <path d="M15.5 13.2c2.6-.4 4.6.8 5.3 3.1-2.6.4-4.6-.8-5.3-3.1z" fill="#C49A45" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif text-[1.35rem] font-semibold tracking-tight ${
              dark ? "text-ivory" : "text-forest"
            }`}
          >
            Nirmal
          </span>
          <span
            className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.32em] ${
              dark ? "text-gold" : "text-gold"
            }`}
          >
            Ayurveda · Loni
          </span>
        </div>
      )}
    </div>
  );
}
