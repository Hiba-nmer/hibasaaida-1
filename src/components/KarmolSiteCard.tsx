import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { karmolSite } from "@/content/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";

const KarmolSiteCard = () => {
  const { t } = useLanguage();
  const [logoBroken, setLogoBroken] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl border border-[hsl(var(--journal-border))] bg-card/80 p-6 backdrop-blur-sm sm:p-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-28 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-[hsl(var(--journal-accent)/0.10)] blur-3xl"
      />

      <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
        <motion.div
          whileHover={{ rotateX: 8, rotateY: -8, scale: 1.03 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          style={{ transformStyle: "preserve-3d" }}
          className="mx-auto flex aspect-square w-full max-w-[240px] items-center justify-center rounded-2xl bg-gradient-to-br from-white via-white to-white/70 p-6 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.85)]"
        >
          {logoBroken ? (
            <span className="font-serif text-3xl text-foreground">Karmol</span>
          ) : (
            <img
              src={karmolSite.logo}
              alt={t(karmolSite.title)}
              loading="lazy"
              onError={() => setLogoBroken(true)}
              className="h-full w-full object-contain"
            />
          )}
        </motion.div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-[hsl(var(--journal-accent))]">
            {t(karmolSite.eyebrow)}
          </p>
          <h4 className="mt-3 text-3xl leading-tight text-foreground sm:text-4xl">
            {t(karmolSite.title)}
          </h4>
          <p className="mt-2 font-serif text-xl italic text-foreground/85">
            {t(karmolSite.tagline)}
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            {t(karmolSite.description)}
          </p>

          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {karmolSite.highlights.map((item) => (
              <li
                key={item.title.en}
                className="rounded-xl border border-[hsl(var(--journal-border))] bg-background/40 p-4 transition-colors hover:bg-background/70"
              >
                <span className="block h-1.5 w-6 rounded-full bg-[hsl(var(--journal-accent))]" />
                <p className="mt-3 font-medium text-foreground">{t(item.title)}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t(item.desc)}</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {karmolSite.sections.map((section) => (
              <span
                key={section.en}
                className="rounded-full border border-[hsl(var(--journal-border))] px-3 py-1 text-xs text-muted-foreground"
              >
                {t(section)}
              </span>
            ))}
          </div>

          <Button
            asChild
            className="mt-7 h-auto whitespace-normal bg-[hsl(var(--journal-accent))] px-7 py-3.5 text-[hsl(var(--journal-overlay))] hover:bg-[hsl(var(--journal-accent)/0.85)] hover:text-[hsl(var(--journal-overlay))]"
          >
            <a href={karmolSite.url} target="_blank" rel="noopener noreferrer">
              <span>{t(karmolSite.cta)}</span>
              <ArrowUpRight className="ms-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </motion.article>
  );
};

export default KarmolSiteCard;
