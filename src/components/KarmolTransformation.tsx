import { useState } from "react";
import { motion } from "framer-motion";
import beforeAsset from "@/assets/karmol-instagram-before.png.asset.json";
import afterAsset from "@/assets/karmol-instagram-after.png.asset.json";
import { assetUrl } from "@/lib/assets";
import { karmolTransformation as k } from "@/content/portfolio";
import { useLanguage } from "@/context/LanguageContext";

const panels = [
  { key: "before", src: assetUrl(beforeAsset), label: k.before },
  { key: "after", src: assetUrl(afterAsset), label: k.after },
] as const;

const KarmolTransformation = () => {
  const { t } = useLanguage();
  const [active, setActive] = useState<"before" | "after">("after");

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="rounded-2xl border border-[hsl(var(--journal-border))] bg-card/60 p-6 backdrop-blur-sm sm:p-10"
    >
      <p className="text-xs font-medium uppercase tracking-[0.28em] text-[hsl(var(--journal-accent))]">{t(k.eyebrow)}</p>
      <h4 className="mt-3 text-2xl leading-tight text-foreground sm:text-3xl">{t(k.title)}</h4>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{t(k.caption)}</p>

      <div role="tablist" className="mt-8 flex gap-2 rounded-full border border-[hsl(var(--journal-border))] p-1 md:hidden">
        {panels.map((p) => (
          <button
            key={p.key}
            role="tab"
            aria-selected={active === p.key}
            onClick={() => setActive(p.key)}
            className={`flex-1 rounded-full py-2 text-sm transition-colors ${active === p.key ? "bg-[hsl(var(--journal-accent))] text-[hsl(var(--journal-overlay))]" : "text-muted-foreground"}`}
          >
            {t(p.label)}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 md:mt-10 md:grid-cols-2">
        {panels.map((p) => (
          <motion.figure
            key={p.key}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className={`${active === p.key ? "block" : "hidden"} md:block`}
          >
            <figcaption className="mb-3 text-center">
              <span className={`inline-block rounded-full px-4 py-1 text-xs font-semibold uppercase ${p.key === "after" ? "bg-[hsl(var(--journal-accent))] text-[hsl(var(--journal-overlay))]" : "border border-border text-muted-foreground"}`}>
                {t(p.label)}
              </span>
            </figcaption>
            <img
              src={p.src}
              alt={`${t(k.title)} — ${t(p.label)}`}
              loading="lazy"
              className="w-full rounded-xl shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]"
            />
          </motion.figure>
        ))}
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {k.metrics.map((m) => (
          <li key={m.label.en} className="rounded-xl border border-[hsl(var(--journal-border))] bg-background/40 p-4">
            <p className="text-sm text-muted-foreground">{t(m.label)}</p>
            <p className="mt-2 text-xl font-semibold text-foreground" dir="ltr">{m.from} → {m.to}</p>
            <span className="mt-2 inline-block rounded-full bg-[hsl(var(--journal-accent)/0.15)] px-2.5 py-0.5 text-xs text-[hsl(var(--journal-accent))]" dir="ltr">{m.growth}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs italic text-muted-foreground/80">{t(k.note)}</p>
    </motion.div>
  );
};

export default KarmolTransformation;
