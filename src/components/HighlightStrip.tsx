import { HIGHLIGHT_ITEMS } from "../data/landingData";
import { StudioIcon, WIDE_CONTAINER } from "./StudioUiPrimitives";

export default function HighlightStrip() {
  return (
    <div className="bg-brand text-white">
      <ul
        className={`${WIDE_CONTAINER} grid gap-x-4 gap-y-3 py-4 sm:grid-cols-2 lg:flex lg:justify-between lg:py-[18px]`}
      >
        {HIGHLIGHT_ITEMS.map(({ icon, text }, index) => (
          <li
            key={text}
            className={`flex items-center gap-2.5 text-sm ${index === 0 ? "font-extrabold" : "font-semibold"}`}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/16">
              <StudioIcon name={icon} size={16} />
            </span>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
