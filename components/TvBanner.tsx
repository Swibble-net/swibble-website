/**
 * Kleines Banner im Hero: „Bekannt aus dem Fernsehen“ – WDR Lokalzeit Aachen vom 21.12.2026.
 * Der Beitrag beginnt bei Minute 12; `startTime` (Sekunden) ist der Parameter, den die ARD Mediathek
 * selbst für die Startposition in ihren Links verwendet.
 */
export const TV_URL =
  "https://www.ardmediathek.de/video/lokalzeit-aus-aachen/wdr-lokalzeit-aus-aachen-oder-21-12-2026/wdr-aachen/Y3JpZDovL3dkci5kZS9CZWl0cmFnLXNvcGhvcmEtOWEyZmE0NDEtZDg3OS00ZTQ1LTg2ZDEtNWM1ZGM4NmFkNDM2?startTime=720";

const TvBanner = () => (
  <a
    href={TV_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="group inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-[#E9C6F7] bg-white py-1.5 pl-1.5 pr-4 text-sm text-[#000D36] shadow-sm transition hover:border-[#B718EC] hover:shadow-md"
  >
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#B718EC] px-2 py-1 text-xs sm:px-2.5 font-semibold text-white">
      <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="m8 3 4 4 4-4" />
      </svg>
      <span className="hidden sm:inline">TV</span>
    </span>
    <span className="truncate">
      <span className="font-semibold">Bekannt aus dem Fernsehen</span>
      <span className="text-[#4b5170] sm:hidden"> · WDR</span>
      <span className="hidden text-[#4b5170] sm:inline"> · WDR Lokalzeit Aachen, ab Min. 12</span>
    </span>
    <span aria-hidden className="shrink-0 text-[#B718EC] transition group-hover:translate-x-0.5">↗</span>
    <span className="sr-only"> (öffnet die ARD Mediathek in neuem Tab)</span>
  </a>
);

export default TvBanner;
