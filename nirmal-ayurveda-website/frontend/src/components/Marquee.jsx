import Marquee from "react-fast-marquee";
import { Flower2 } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

export default function MarqueeStrip() {
  const { t } = useLang();
  const items = t("marquee_items");

  return (
    <div
      className="relative border-y border-charcoal/[0.06] bg-sand py-5"
      data-testid="marquee-strip"
    >
      <Marquee speed={34} gradient gradientColor="#F0EAE0" gradientWidth={140}>
        {items.map((item) => (
          <span
            key={item}
            className="mx-10 flex items-center gap-10 whitespace-nowrap"
          >
            <span className="font-serif text-lg italic tracking-wide text-forest/75">
              {item}
            </span>
            <Flower2 className="h-4 w-4 text-gold" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
