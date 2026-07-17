"use client";

import { useState, useRef } from "react";
import Reveal from "./Reveal";

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}
function ChevronRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
function HouseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M4 20V10L12 4l8 6v10" />
      <path d="M9 20v-6h6v6" />
    </svg>
  );
}
function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <rect x="6" y="3" width="12" height="18" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
    </svg>
  );
}
function FactoryIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M3 21h18" />
      <path d="M5 21V9l5-4 5 4v12" />
      <path d="M15 21v-8h4v8" />
      <path d="M17 9l1.5-2 1.5 2" />
    </svg>
  );
}
function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M12 22V12" />
      <path d="M12 12C7 12 4 9 4 4c5 0 8 3 8 8Z" />
      <path d="M12 12c5 0 8-3 8-8-5 0-8 3-8 8Z" />
    </svg>
  );
}

const CATEGORIES = [
  {
    icon: HouseIcon,
    title: "Residential",
    iconWrap: "bg-cat-green-soft text-cat-green",
    badge: "bg-cat-green",
    dot: "bg-cat-green",
    locationGroups: [
      {
        city: "Noida",
        sectors: [
          "Noida Sector 63", "Noida Sector 69", "Noida Sector 70",
          "Noida Sector 71", "Noida Sector 72", "Noida Sector 112",
          "Noida Sector 116", "Noida Sector 117", "Noida Sector 121",
          "Noida Sector 122",
        ],
      },
      {
  city: "Greater Noida",
  sectors: [
    "Alpha",
    "Beta",
    "Gamma",
    "Delta",
    "Chi",
    "Xi",
    "Omicron",
    "Pi",
    "Zeta",
    "Eta",
    "Mu",
    "Nu",
    "Swarn Nagri",
    "Tech Zone IV",
    "Sector 2",
    "Sector 3",
    "Sector 4",
    "Sector 10",
    "Sector 12",
    "Sector 16",
    "UPSIDC Site B",
    "UPSIDC Site C",
  ],
},
      {
        city: "Ghaziabad",
        sectors: ["Indirapuram", "Vaishali", "Raj Nagar Extension", "Crossings Republik"],
      },
    ],
  },
  {
    icon: FactoryIcon,
    title: "Industrial",
    iconWrap: "bg-cat-orange-soft text-cat-orange",
    badge: "bg-cat-orange",
    dot: "bg-cat-orange",
    items: ["Industrial plots", "Warehouses"],
  },
  {
    icon: BuildingIcon,
    title: "Commercial",
    iconWrap: "bg-cat-blue-soft text-cat-blue",
    badge: "bg-cat-blue",
    dot: "bg-cat-blue",
    items: ["Commercial plots", "Co-working office space", "Shops"],
  },
  {
    icon: LeafIcon,
    title: "Agricultural",
    iconWrap: "bg-cat-amber-soft text-cat-amber",
    badge: "bg-cat-amber",
    dot: "bg-cat-amber",
    items: ["Agriculture Land"],
  },
  {
    icon: LeafIcon,
    title: "Free Hold Properties",
    iconWrap: "bg-cat-amber-soft text-cat-amber",
    badge: "bg-cat-amber",
    dot: "bg-cat-amber",
    items: [
      "100 sq. yd. — ₹18 Lakh — Sector 121",
      "150 sq. yd. — ₹26 Lakh — Pushta Road",
      "200 sq. yd. — ₹34 Lakh — Garhi Gol Chakkar",
      "300 sq. yd. — ₹48 Lakh — FNG Road",
    ],
  },
];

export default function CategoryGrid() {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});
  const trackRef = useRef<HTMLDivElement>(null);

  const toggle = (key: string) => {
    setOpenMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 24 : 320; // width + gap
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <Reveal className="relative">
      {/* Left arrow — vertically centered, overlaying the slider */}
      <button
        type="button"
        onClick={() => scrollByCard(-1)}
        aria-label="Previous"
        className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-md transition-colors hover:bg-black/[0.04]"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {/* Right arrow — vertically centered, overlaying the slider */}
      <button
        type="button"
        onClick={() => scrollByCard(1)}
        aria-label="Next"
        className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-md transition-colors hover:bg-black/[0.04]"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Slider track — shows 3 cards at a time on desktop */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;

          return (
            <div
              key={cat.title}
              data-card
              className="w-[85%] flex-shrink-0 snap-start rounded-xl border border-line bg-paper p-8 shadow-sm sm:w-[47%] lg:w-[calc(33.333%-16px)]"
            >
              <div className="mb-5 flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full ${cat.iconWrap}`}
                >
                  <Icon />
                </div>
                <h3
                  className={`inline-flex items-center rounded-md px-3 py-1.5 font-display text-[15px] font-bold text-white ${cat.badge}`}
                >
                  {cat.title}
                </h3>
              </div>

              {cat.locationGroups ? (
                <div className="flex flex-col gap-2">
                  {cat.locationGroups.map((group) => {
                    const key = `${cat.title}::${group.city}`;
                    const isOpen = openMap[key] ?? false;
                    return (
                      <div key={group.city}>
                        <button
                          type="button"
                          onClick={() => toggle(key)}
                          className="flex w-full items-center justify-between rounded-md border border-line px-3 py-2 text-[14.5px] font-semibold text-ink transition-colors hover:bg-black/[0.03]"
                          aria-expanded={isOpen}
                        >
                          {group.city}
                          <ChevronDown
                            className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <ul className="mt-2 mb-1 flex flex-col gap-2 pl-1">
                            {group.sectors.map((sector) => (
                              <li
                                key={sector}
                                className="flex items-start gap-2 text-[13.5px] text-ink-soft"
                              >
                                <span
                                  className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${cat.dot}`}
                                />
                                {sector}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <ul className="flex flex-col gap-2.5">
                  {cat.items!.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13.5px] text-ink-soft"
                    >
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${cat.dot}`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}