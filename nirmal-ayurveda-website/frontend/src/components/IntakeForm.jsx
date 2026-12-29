import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScrollText,
  MessageCircle,
  FlaskConical,
  Package,
  Send,
  Lock,
  CheckCircle2,
  Pencil,
  AlertCircle,
} from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import { IMAGES, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from "@/data/content";
import { fadeUpStagger, fadeUpItem } from "@/utils/motion";

const nextStepIcons = [MessageCircle, FlaskConical, Package];

export default function IntakeForm({ prefill }) {
  const { lang, t } = useLang();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [concerns, setConcerns] = useState([]);
  const [problemDuration, setProblemDuration] = useState(0);
  const [symptoms, setSymptoms] = useState("");
  const [durationPref, setDurationPref] = useState("vaidya");
  const [customDays, setCustomDays] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefill) setDurationPref(prefill);
  }, [prefill]);

  const prefs = t("form_prefs");
  const concernList = t("form_concerns");
  const chipTestIds = [
    "concern-chip-acidity",
    "concern-chip-joint-pain",
    "concern-chip-skin-hair",
    "concern-chip-diabetes",
    "concern-chip-fatigue",
    "concern-chip-respiratory",
    "concern-chip-other",
  ];
  const prefTestIds = {
    vaidya: "radio-duration-vaidya",
    ref15: "radio-duration-15",
    ref30: "radio-duration-30",
    custom: "radio-duration-custom",
  };

  const toggleConcern = (i) => {
    setError("");
    setConcerns((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  };

  const buildMessage = () => {
    const prefLabel = prefs.find((p) => p.v === durationPref)?.label || "";
    const lines = [
      lang === "hi"
        ? "*निर्मल आयुर्वेद — रोगी केस चार्ट*"
        : "*NIRMAL AYURVEDA — PATIENT CASE CHART*",
      "―――――――――――――――",
      `${t("form_name")}: ${name}`,
      age ? `${t("form_age")}: ${age}` : null,
      city
        ? `${t("form_city")}: ${city}${pincode ? ` — ${pincode}` : ""}`
        : null,
      concerns.length
        ? `${t("form_concern")}: ${concerns
            .map((i) => concernList[i])
            .join(", ")}`
        : null,
      `${t("form_problem_duration")}: ${t("form_durations")[problemDuration]}`,
      symptoms ? `${t("form_symptoms")}: ${symptoms}` : null,
      `${t("form_pref_title")}: ${prefLabel}`,
      durationPref === "custom" && customDays ? `  • ${customDays}` : null,
      "―――――――――――――――",
      lang === "hi"
        ? "— वेबसाइट इंटेक फॉर्म से भेजा गया। कृपया मेरा केस समीक्षा करें, वैद्य जी।"
        : "— Sent from the website intake form. Please review my case, Vaidya ji.",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent(buildMessage());
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !age.trim() || !city.trim() || concerns.length === 0) {
      setError(t("form_error"));
      return;
    }
    setError("");
    openWhatsApp();
    setSubmitted(true);
  };

  const nextSteps = t("form_next_steps");

  const summaryRows = useMemo(
    () =>
      submitted
        ? [
            [t("form_name"), name],
            [t("form_age"), age],
            [
              t("form_city"),
              city + (pincode ? ` — ${pincode}` : ""),
            ],
            [
              t("form_concern"),
              concerns.map((i) => concernList[i]).join(", "),
            ],
            [t("form_problem_duration"), t("form_durations")[problemDuration]],
            symptoms ? [t("form_symptoms"), symptoms] : null,
            [
              t("form_pref_title"),
              prefs.find((p) => p.v === durationPref)?.label +
                (durationPref === "custom" && customDays
                  ? ` — ${customDays}`
                  : ""),
            ],
          ].filter(Boolean)
        : [],
    [submitted, t, name, age, city, pincode, concerns, concernList, problemDuration, symptoms, prefs, durationPref, customDays]
  );

  const inputCls =
    "w-full rounded-xl border border-charcoal/10 bg-ivory/60 px-4 py-3 text-sm text-charcoal placeholder:text-earth/50 transition-colors duration-300 focus:border-gold/60 focus:bg-white";

  return (
    <section
      id="intake-form"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-32"
      data-testid="intake-form-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ivory via-sand/50 to-ivory"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("form_eyebrow")}
          title={t("form_title")}
          sub={t("form_sub")}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="lg:sticky lg:top-28">
              <div className="relative mb-8 overflow-hidden rounded-3xl border border-gold/25">
                <img
                  src={IMAGES.apothecaryShelf}
                  alt="Glass jars of hand-sorted Ayurvedic herbs"
                  className="h-44 w-full object-cover sm:h-52"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 font-serif text-lg italic text-ivory">
                  {t("practitioner")}
                </p>
              </div>

              <h3 className="font-serif text-xl font-semibold text-charcoal">
                {t("form_next_title")}
              </h3>
              <ul className="mt-5 space-y-4">
                {nextSteps.map((step, i) => {
                  const Icon = nextStepIcons[i % nextStepIcons.length];
                  return (
                    <li key={step} className="flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold-soft">
                        <Icon className="h-4 w-4 text-forest" />
                      </span>
                      <span className="pt-1.5 text-sm leading-relaxed text-earth">
                        {step}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-forest/25 bg-white px-6 py-3.5 text-sm font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/50"
                data-testid="intake-direct-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                {t("form_direct_cta")} · {WHATSAPP_DISPLAY}
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUpStagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-3"
          >
            <motion.div
              variants={fadeUpItem}
              className="relative rounded-3xl border border-charcoal/10 bg-white p-6 shadow-2xl shadow-charcoal/[0.06] sm:p-10"
              data-testid="patient-form-card"
            >
              <span aria-hidden="true" className="absolute left-4 top-4 h-6 w-6 rounded-tl-2xl border-l-2 border-t-2 border-gold/60" />
              <span aria-hidden="true" className="absolute right-4 top-4 h-6 w-6 rounded-tr-2xl border-r-2 border-t-2 border-gold/60" />
              <span aria-hidden="true" className="absolute bottom-4 left-4 h-6 w-6 rounded-bl-2xl border-b-2 border-l-2 border-gold/60" />
              <span aria-hidden="true" className="absolute bottom-4 right-4 h-6 w-6 rounded-br-2xl border-b-2 border-r-2 border-gold/60" />

              <div className="mb-8 flex w-fit items-center gap-2 rounded-full bg-gold-soft px-4 py-2">
                <ScrollText className="h-3.5 w-3.5 text-gold" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">
                  {t("form_badge")}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.45 }}
                    data-testid={t("confirm_testid")}
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest-light">
                        <CheckCircle2 className="h-7 w-7 text-forest" />
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-charcoal">
                          {t("confirm_title")}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-earth">
                          {t("confirm_body")}
                        </p>
                      </div>
                    </div>

                    <dl className="mt-8 divide-y divide-charcoal/[0.07] rounded-2xl border border-charcoal/[0.08] bg-ivory/50 px-5">
                      {summaryRows.map(([label, value]) => (
                        <div
                          key={label}
                          className="grid gap-1 py-3.5 sm:grid-cols-[190px_1fr] sm:gap-4"
                        >
                          <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-earth/80">
                            {label}
                          </dt>
                          <dd className="text-sm leading-relaxed text-charcoal">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <button
                        onClick={() => setSubmitted(false)}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/15 px-6 py-3.5 text-sm font-semibold text-charcoal transition-all duration-300 hover:border-charcoal/40"
                        data-testid="btn-edit-details"
                      >
                        <Pencil className="h-4 w-4" />
                        {t("confirm_edit")}
                      </button>
                      <button
                        onClick={openWhatsApp}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-ivory transition-all duration-300 hover:bg-forest-deep"
                        data-testid="btn-resend-whatsapp"
                      >
                        <MessageCircle className="h-4 w-4 text-gold" />
                        {t("confirm_resend")}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.4 }}
                    data-testid="patient-form"
                    noValidate
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal/70">
                          {t("form_name")} *
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t("form_name_ph")}
                          className={inputCls}
                          data-testid="input-patient-name"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal/70">
                          {t("form_age")} *
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="120"
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                          placeholder={t("form_age_ph")}
                          className={inputCls}
                          data-testid="input-patient-age"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal/70">
                          {t("form_city")} *
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder={t("form_city_ph")}
                          className={inputCls}
                          data-testid="input-patient-city"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal/70">
                          {t("form_pincode")}
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          value={pincode}
                          onChange={(e) =>
                            setPincode(e.target.value.replace(/\D/g, ""))
                          }
                          placeholder={t("form_pincode_ph")}
                          className={inputCls}
                          data-testid="input-patient-pincode"
                        />
                      </div>
                    </div>

                    <div className="mt-7">
                      <label className="mb-3 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal/70">
                        {t("form_concern")} *
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {concernList.map((concern, i) => {
                          const active = concerns.includes(i);
                          return (
                            <button
                              key={concern}
                              type="button"
                              onClick={() => toggleConcern(i)}
                              className={`rounded-full border px-4 py-2.5 text-[13px] font-medium transition-all duration-300 ${
                                active
                                  ? "border-forest bg-forest text-ivory shadow-md shadow-forest/20"
                                  : "border-charcoal/[0.12] bg-ivory/60 text-charcoal/75 hover:border-forest/40 hover:text-forest"
                              }`}
                              data-testid={chipTestIds[i]}
                            >
                              {concern}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-7">
                      <label className="mb-3 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal/70">
                        {t("form_problem_duration")}
                      </label>
                      <div
                        className="flex flex-wrap gap-2"
                        data-testid="select-problem-duration"
                      >
                        {t("form_durations").map((d, i) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setProblemDuration(i)}
                            className={`rounded-full border px-4 py-2.5 text-[13px] font-medium transition-all duration-300 ${
                              problemDuration === i
                                ? "border-gold bg-gold-soft text-forest shadow-sm"
                                : "border-charcoal/[0.12] bg-ivory/60 text-charcoal/70 hover:border-gold/50"
                            }`}
                            data-testid={`problem-duration-option-${i}`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal/70">
                        {t("form_symptoms")}
                      </label>
                      <textarea
                        rows={4}
                        value={symptoms}
                        onChange={(e) => setSymptoms(e.target.value)}
                        placeholder={t("form_symptoms_ph")}
                        className={`${inputCls} resize-none leading-relaxed`}
                        data-testid="textarea-symptoms"
                      />
                    </div>

                    <div className="mt-7">
                      <label className="mb-3 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal/70">
                        {t("form_pref_title")}
                      </label>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {prefs.map((pref) => {
                          const active = durationPref === pref.v;
                          return (
                            <button
                              key={pref.v}
                              type="button"
                              onClick={() => setDurationPref(pref.v)}
                              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ${
                                active
                                  ? "border-forest bg-forest-light/60 shadow-sm"
                                  : "border-charcoal/[0.1] bg-ivory/50 hover:border-forest/35"
                              }`}
                              data-testid={prefTestIds[pref.v]}
                            >
                              <span
                                className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                                  active
                                    ? "border-forest bg-forest"
                                    : "border-charcoal/25"
                                }`}
                              >
                                {active && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                                )}
                              </span>
                              <span>
                                <span className="block text-[13px] font-semibold leading-snug text-charcoal">
                                  {pref.label}
                                </span>
                                <span className="mt-0.5 block text-[11px] leading-snug text-earth/80">
                                  {pref.hint}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <AnimatePresence>
                        {durationPref === "custom" && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35 }}
                            className="overflow-hidden"
                          >
                            <input
                              type="text"
                              value={customDays}
                              onChange={(e) => setCustomDays(e.target.value)}
                              placeholder={t("form_custom_ph")}
                              className={`${inputCls} mt-3`}
                              data-testid="input-custom-days"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {error && (
                      <div
                        className="mt-5 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3"
                        data-testid="form-error"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
                        <span className="text-[13px] font-medium text-red-600">
                          {error}
                        </span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-forest py-4 text-sm font-semibold text-ivory shadow-xl shadow-forest/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep"
                      data-testid="btn-submit-intake-form"
                    >
                      <Send className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      {t("form_submit")}
                    </button>
                    <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] text-earth/80">
                      <Lock className="h-3 w-3" />
                      {t("form_note")}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
