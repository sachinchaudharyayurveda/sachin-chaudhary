import { motion } from "framer-motion";
import { Quote, Clapperboard, MapPin, Timer } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import { fadeUpStagger, fadeUpItem } from "@/utils/motion";

export default function Testimonials() {
  const { t } = useLang();
  const items = t("testimonials_items");

  return (
    <section id="results" className="py-20 sm:py-24 lg:py-32" data-testid="testimonials-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("testimonials_eyebrow")}
          title={t("testimonials_title")}
          sub={t("testimonials_sub")}
        />

        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8"
        >
          {items.map((item) => (
            <motion.div
              key={item.name}
              variants={fadeUpItem}
              className="flex h-full flex-col rounded-3xl border border-charcoal/[0.08] bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/[0.07] sm:p-9"
              data-testid={`testimonial-card-${item.city}`}
            >
              <Quote className="h-7 w-7 text-gold/60" />
              <p className="mt-5 flex-1 font-serif text-lg italic leading-relaxed text-charcoal/90 sm:text-[1.2rem]">
                “{item.quote}”
              </p>
              <div className="mt-7 flex items-center gap-4 border-t border-charcoal/[0.07] pt-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest font-serif text-lg font-semibold text-ivory">
                  {item.name.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-charcoal">
                    {item.name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-earth">
                    <MapPin className="h-3 w-3 text-gold" />
                    {item.city}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="rounded-full bg-sand px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-earth">
                    {item.concern}
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-gold-soft px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-forest">
                    <Timer className="h-3 w-3 text-gold" />
                    {item.duration}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex justify-center"
        >
          <span
            className="inline-flex items-center gap-2.5 rounded-full border border-dashed border-gold/50 bg-gold-soft/60 px-5 py-2.5"
            data-testid="video-testimonials-badge"
          >
            <Clapperboard className="h-4 w-4 text-gold" />
            <span className="text-xs font-semibold tracking-wide text-forest/80">
              {t("video_badge")}
            </span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
