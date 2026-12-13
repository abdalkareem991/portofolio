"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PortfolioProject {
  id: string;
  title: string;
  role: string;
  year: string;
  href?: string;
  description?: string;
  image?: string;
  mesh?: [string, string, string];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export interface ComponentProps {
  name: string;
  role: string;
  availabilityText: string;
  locationText: string;
  email: string;
  headline: string;
  bio: string;
  primaryCtaLabel: string;
  onPrimaryCtaClick?: () => void;
  featuredProjects: PortfolioProject[];
  socials?: SocialLink[];
  timeZone?: string;
  workLabel?: string;
  topActions?: React.ReactNode;
  cvHref?: string;
  cvLabel?: string;
  copyEmailLabel?: string;
  emailCopiedLabel?: string;
  socialsLabel?: string;
  className?: string;
}

const FALLBACK_MESH: [string, string, string][] = [
  ["hsl(0 68% 48%)", "hsl(20 67% 52%)", "hsl(350 50% 34%)"],
  ["hsl(160 53% 36%)", "hsl(48 70% 48%)", "hsl(199 55% 41%)"],
  ["hsl(14 75% 53%)", "hsl(330 54% 48%)", "hsl(262 45% 48%)"],
];

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

function meshBackground([a, b, c]: [string, string, string]) {
  return [
    `radial-gradient(at 18% 22%, ${a} 0px, transparent 55%)`,
    `radial-gradient(at 84% 18%, ${b} 0px, transparent 52%)`,
    `radial-gradient(at 55% 95%, ${c} 0px, transparent 58%)`,
  ].join(", ");
}

function useLocalTime(timeZone?: string) {
  const [text, setText] = React.useState("");
  React.useEffect(() => {
    if (!timeZone) return;
    const update = () => {
      try {
        setText(new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone, timeZoneName: "short" }).format(new Date()));
      } catch {
        setText("");
      }
    };
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return text;
}

export function Component({
  name,
  role,
  availabilityText,
  locationText,
  email,
  headline,
  bio,
  primaryCtaLabel,
  onPrimaryCtaClick,
  featuredProjects,
  socials = [],
  timeZone,
  workLabel = "Selected work",
  topActions,
  cvHref,
  cvLabel = "Download CV",
  copyEmailLabel = "Copy email",
  emailCopiedLabel = "Email copied",
  socialsLabel = "Social links",
  className,
}: ComponentProps) {
  const reduced = !!useReducedMotion();
  const time = useLocalTime(timeZone);
  const copyTimer = React.useRef<number | undefined>(undefined);
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const handleCopy = async () => {
    if (!(await copyText(email))) return;
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const rise = (delay: number) => reduced ? {} : {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  };

  const items: { word: string; isPill: boolean; trail: string }[] = [];
  headline.split(/(\[\[.+?\]\])/g).filter(Boolean).forEach((part) => {
    const isPill = part.startsWith("[[") && part.endsWith("]]" );
    const words = isPill ? [part.slice(2, -2)] : part.split(/\s+/).filter(Boolean);
    words.forEach((word) => {
      const last = items[items.length - 1];
      if (!isPill && last && /^[.,;:!?]+$/.test(word)) last.trail += word;
      else items.push({ word, isPill, trail: "" });
    });
  });

  const headlineNodes = items.map(({ word, isPill, trail }, i) => {
    const motionProps = reduced ? {} : {
      initial: { opacity: 0, y: 24, filter: "blur(6px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      transition: { duration: 0.6, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] as const },
    };
    return <React.Fragment key={i}>
      {isPill ? <span className="inline-block whitespace-nowrap"><motion.span {...motionProps} whileHover={reduced ? undefined : { rotate: -2.5, scale: 1.05 }} className="inline-block cursor-default rounded-full border border-primary/25 bg-primary/10 px-4 py-0.5 text-primary shadow-[inset_0_1px_0_0_hsl(0_0%_100%/0.4)] transition-colors hover:bg-primary hover:text-primary-foreground">{word}</motion.span>{trail}</span> : <motion.span {...motionProps} className="inline-block">{word}{trail}</motion.span>} {" "}
    </React.Fragment>;
  });

  return <section className={cn("relative isolate w-full overflow-hidden bg-background text-foreground", className)}>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.5)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.5)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      <div className="absolute left-1/2 top-0 h-72 w-[48rem] max-w-full -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
    </div>

    <div className="mx-auto flex min-h-[760px] w-full max-w-6xl flex-col px-5 py-6 sm:px-8 sm:py-8">
      <motion.header {...rise(0)} className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium shadow-sm">
            <span className="relative flex size-2"><span className="relative inline-flex size-2 rounded-full bg-emerald-500" /></span>
            {availabilityText}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground shadow-sm">
            <MapPin className="size-3.5" aria-hidden="true" />{locationText}{time && <span className="tabular-nums text-foreground">· {time}</span>}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {socials.length > 0 && <nav aria-label={socialsLabel} className="flex items-center gap-1.5">
            {socials.map((social) => <a key={social.label} href={social.href} aria-label={social.label} target="_blank" rel="noreferrer" className="grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&>svg]:size-4">{social.icon}</a>)}
          </nav>}
          {topActions}
        </div>
      </motion.header>

      <div className="flex flex-1 flex-col justify-center py-10 sm:py-14">
        <motion.p {...rise(0.05)} className="text-sm font-medium text-muted-foreground"><span className="text-foreground">{name}</span> <span aria-hidden="true">/</span> {role}</motion.p>
        <h1 className="mt-4 max-w-4xl text-[2.5rem] font-semibold leading-[1.12] tracking-tight sm:text-6xl sm:leading-[1.1]">{headlineNodes}</h1>
        <motion.p {...rise(0.45)} className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">{bio}</motion.p>
        <motion.div {...rise(0.55)} className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onPrimaryCtaClick} className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            {primaryCtaLabel}<ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
          <button type="button" onClick={handleCopy} className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="relative grid size-4 place-items-center"><AnimatePresence mode="wait" initial={false}><motion.span key={copied ? "check" : "copy"} initial={reduced ? false : { scale: 0.4, opacity: 0, rotate: -40 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={reduced ? { opacity: 0 } : { scale: 0.4, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.16 }} className="absolute">{copied ? <Check className="size-4 text-emerald-500" strokeWidth={3} aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}</motion.span></AnimatePresence></span>
            <span aria-live="polite">{copied ? emailCopiedLabel : copyEmailLabel}</span>
          </button>
          {cvHref && <a href={cvHref} download className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Download className="size-4" aria-hidden="true" />{cvLabel}</a>}
        </motion.div>
      </div>

      <motion.div {...rise(0.7)}>
        <div className="mb-3 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-muted-foreground"><span>{workLabel}</span><span className="tabular-nums">{String(featuredProjects.length).padStart(2, "0")}</span></div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {featuredProjects.map((project, i) => {
            const Card = project.href ? motion.a : motion.div;
            const mesh = project.mesh ?? FALLBACK_MESH[i % FALLBACK_MESH.length];
            return <li key={project.id}>
              <Card {...(project.href ? { href: project.href } : {})} whileHover={reduced ? undefined : { y: -8 }} transition={{ type: "spring", stiffness: 320, damping: 22 }} className="group block rounded-2xl border border-border bg-card p-2 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:shadow-black/50">
                <div className="relative h-32 overflow-hidden rounded-xl bg-muted">
                  {project.image ? <img src={project.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /> : <div aria-hidden="true" style={{ backgroundImage: meshBackground(mesh) }} className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />}
                  <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(hsl(0_0%_100%/0.2)_1px,transparent_1px)] [background-size:14px_14px] mix-blend-overlay" />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-background/85 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-foreground backdrop-blur">{project.year}</span>
                  {project.href && <span className="absolute right-2.5 top-2.5 grid size-7 translate-y-1 place-items-center rounded-full bg-background/85 text-foreground opacity-0 backdrop-blur transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"><ArrowUpRight className="size-3.5" aria-hidden="true" /></span>}
                  {project.description && <div className="absolute inset-0 flex items-center justify-center bg-background/90 p-4 text-center text-xs leading-relaxed text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">{project.description}</div>}
                </div>
                <div className="px-2 pb-2 pt-3"><p className="truncate text-sm font-semibold">{project.title}</p><p className="mt-0.5 truncate text-xs text-muted-foreground">{project.role}</p></div>
              </Card>
            </li>;
          })}
        </ul>
      </motion.div>
    </div>
  </section>;
}

export default Component;
