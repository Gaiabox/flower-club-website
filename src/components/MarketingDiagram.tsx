const channels = ["Video & social", "Email & graphics", "SEO & AI search"];
/** Companion to SystemsDiagram, for the Marketing & Search service. */
export default function MarketingDiagram() {
  return (
    <figure className="border border-navy/20 bg-[#f8f6ef] p-5 lg:p-7 text-navy overflow-hidden">
      <figcaption className="border-b border-navy/20 pb-4 mb-7 font-semibold text-lg">
        One idea, across every channel
      </figcaption>
      <div className="bg-navy text-cream px-5 py-6 text-center">
        <p className="text-xl font-semibold">Strategy + creative direction</p>
        <p className="text-sm text-cream/85 mt-2">Customer · message · references</p>
      </div>
      <svg aria-hidden="true" viewBox="0 0 300 42" className="w-full h-10" preserveAspectRatio="none">
        <path d="M150 0V42M50 42V20H250V42" fill="none" stroke="#1c2c4b" strokeOpacity=".4" />
        <circle cx="150" cy="20" r="3" fill="#bf3829" />
      </svg>
      <div className="grid grid-cols-3 gap-2">
        {channels.map((label) => (
          <div key={label} className="border-t-2 border-red bg-navy/[.04] px-2 py-4 text-center text-xs sm:text-sm font-medium">
            {label}
          </div>
        ))}
      </div>
    </figure>
  );
}
