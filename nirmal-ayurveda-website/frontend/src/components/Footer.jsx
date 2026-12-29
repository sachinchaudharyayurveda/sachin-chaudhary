import { Truck, Phone, MapPin, MessageCircle, Leaf } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import Logo from "@/components/Logo";
import {
  WHATSAPP_NUMBER,
  WHATSAPP_DISPLAY,
  PHONE_SECOND_DISPLAY,
  PHONE_SECOND_RAW,
} from "@/data/content";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-forest text-ivory"
      data-testid="footer-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-gold/[0.07] blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs font-serif text-lg italic leading-relaxed text-ivory/75">
              {t("footer_tagline")}
            </p>
          </div>

          <div>
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <MapPin className="h-3.5 w-3.5" />
              {t("footer_address_title")}
            </h4>
            <address className="mt-5 space-y-1.5 not-italic text-sm leading-relaxed text-ivory/80">
              {t("footer_address_lines").map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
          </div>

          <div>
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <Phone className="h-3.5 w-3.5" />
              {t("footer_contact_title")}
            </h4>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2.5 rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold text-ivory transition-all duration-300 hover:bg-gold/10"
                data-testid="footer-whatsapp-link"
              >
                <MessageCircle className="h-4 w-4 text-gold" />
                {t("footer_whatsapp_label")} · {WHATSAPP_DISPLAY}
              </a>
              <a
                href={`tel:${PHONE_SECOND_RAW}`}
                className="inline-flex w-fit items-center gap-2.5 text-sm font-medium text-ivory/80 transition-colors hover:text-gold"
                data-testid="footer-phone-link"
              >
                <Phone className="h-4 w-4 text-gold/70" />
                {t("footer_call_label")} · {PHONE_SECOND_DISPLAY}
              </a>
            </div>
            <p className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-ivory/60">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" />
              {t("footer_shipping_note")}
            </p>
          </div>
        </div>

        <p className="mt-14 border-t border-ivory/10 pt-7 text-center text-xs leading-relaxed text-ivory/55">
          {t("footer_disclaimer")}
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 sm:flex-row">
          <p className="text-xs text-ivory/60">
            © {year} {t("footer_rights")}
          </p>
          <p className="flex items-center gap-2 text-xs text-ivory/50">
            <Leaf className="h-3 w-3 text-gold/60" />
            {t("brand_name")} · {t("brand_sub")}
          </p>
        </div>
      </div>
    </footer>
  );
}
