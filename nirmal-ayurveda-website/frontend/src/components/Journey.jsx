import { motion } from "framer-motion";
import { ClipboardList, ScrollText, Hand, Truck } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import { fadeUpStagger, fadeUpItem } from "@/utils/motion";

const stepIcons = [ClipboardList, ScrollText, Hand, Truck];

export default function Journey() {
  const { t } = useLang();
  const steps = t("journey_steps");

  return (
    <section id="method" className="py-20 sm:py-24 lg:py-32" data-testid="journey-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("journey_eyebrow")}
          title={t("journey_title")}
          sub={t("journey_sub")}
        />

        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mt-16"
        >
          <div
            aria-hidden="true"
            className="gold-hairline absolute left-[12%] right-[12%] top-6 hidden h-px lg:block"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, i) => {
              const Icon = stepIcons[i % stepIcons.length];
              return (
                <motion.div
                  key={step.title}
                  variants={fadeUpItem}
                  className="group relative rounded-2xl border border-charcoal/[0.08] bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-charcoal/[0.08]"
                  data-testid={`journey-step-${i + 1}`}
                >
                  <div className="relative flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold-soft transition-colors duration-500 group-hover:bg-forest">
                      <Icon className="h-5 w-5 text-forest transition-colors duration-500 group-hover:text-gold" />
                    </span>
                    <span className="font-serif text-4xl font-medium text-gold/35 transition-colors duration-500 group-hover:text-gold/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-earth sm:text-sm">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
