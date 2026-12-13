import * as React from "react";
import { ArrowLeft, ArrowUpRight, Code2, Link2, Mail, Moon, Sun } from "lucide-react";
import { Component, type PortfolioProject as HeroProject, type SocialLink } from "@/components/ui/minimalist-design-engineer-portfolio-hero-with-live-status";
import { projects, type PortfolioProject, type ProjectCategory } from "@/data/projects";

type Locale = "en" | "ar";
type Theme = "light" | "dark";
type Copy = {
  navAbout: string; navProjects: string; navSkills: string; navContact: string;
  status: string; role: string; location: string; headline: string; bio: string;
  cta: string; work: string; cv: string; copyEmail: string; emailCopied: string;
  aboutLabel: string; aboutTitle: string; aboutText: string; experienceTitle: string;
  projectsLabel: string; projectsTitle: string; projectsText: string;
  all: string; mobile: string; web: string; automation: string;
  skillsLabel: string; skillsTitle: string; skillsText: string;
  expLabel: string; intern: string; technician: string; education: string;
  contactLabel: string; contactTitle: string; contactText: string;
  details: string; back: string; overview: string; technologies: string; repo: string;
  category: Record<ProjectCategory, string>;
  skills: { title: string; items: string[] }[];
};

const copy: Record<Locale, Copy> = {
  en: {
    navAbout: "About", navProjects: "Projects", navSkills: "Skills", navContact: "Contact",
    status: "Portfolio · 2026", role: "Software Engineer · Flutter Developer", location: "Amman, Jordan",
    headline: "I build [[thoughtful]] apps and workflows for everyday life.",
    bio: "I’m a Software Engineering graduate and Flutter developer. I create mobile experiences and explore web, AI, and workflow automation.",
    cta: "Explore projects", work: "Featured work", cv: "Download CV", copyEmail: "Copy email", emailCopied: "Email copied",
    aboutLabel: "A little about me", aboutTitle: "I like building things that solve problems.",
    aboutText: "A Software Engineering graduate from the World Islamic Sciences & Education University. Through internship and graduation work, I built Flutter applications, connected Supabase and REST services, and applied state management and Clean Architecture. I also build websites and explore AI and automation.",
    experienceTitle: "Experience & education", projectsLabel: "Selected work", projectsTitle: "Projects I’m proud of.",
    projectsText: "Explore the work by category. Hover over a project for a short introduction, then open it for the full story.",
    all: "All projects", mobile: "Mobile apps", web: "Web", automation: "Automation",
    skillsLabel: "Toolkit", skillsTitle: "Tools I build with confidence.", skillsText: "Technologies used in my studies, training, and projects.",
    expLabel: "My path", intern: "Flutter Developer Intern", technician: "Computer Hardware & Software Technician", education: "B.Sc. in Software Engineering",
    contactLabel: "Get in touch", contactTitle: "Have an idea? Let’s talk.", contactText: "Reach out about opportunities, projects, or technical collaboration.",
    details: "Project details", back: "Back to projects", overview: "Project overview", technologies: "Technologies used", repo: "View source on GitHub",
    category: { mobile: "Mobile app", web: "Web project", automation: "Automation" },
    skills: [
      { title: "Mobile development", items: ["Flutter", "Dart", "Provider", "Riverpod", "BLoC"] },
      { title: "Backend & data", items: ["Supabase", "REST APIs", "MySQL", "SQLite", "Authentication"] },
      { title: "Software engineering", items: ["Clean Architecture", "OOP", "Git & GitHub", "Data Structures", "Algorithms"] },
      { title: "Web, cloud & automation", items: ["JavaScript", "HTML5", "CSS3", "Python", "AWS Basics", "n8n", "Gemini"] },
    ],
  },
  ar: {
    navAbout: "نبذة عني", navProjects: "المشاريع", navSkills: "المهارات", navContact: "تواصل",
    status: "معرض أعمال · 2026", role: "مهندس برمجيات · مطور Flutter", location: "عمّان، الأردن",
    headline: "أبني تطبيقات وسير عمل [[مدروسة]] لحياتنا اليومية.",
    bio: "خريج هندسة برمجيات ومطور Flutter. أبني تجارب للموبايل وأعمل على مواقع الويب والذكاء الاصطناعي والأتمتة.",
    cta: "استكشف المشاريع", work: "أعمال مختارة", cv: "تحميل السيرة الذاتية", copyEmail: "نسخ البريد", emailCopied: "تم نسخ البريد",
    aboutLabel: "نبذة عني", aboutTitle: "أحب بناء أشياء تحل مشكلات حقيقية.",
    aboutText: "خريج هندسة البرمجيات من جامعة العلوم الإسلامية العالمية. خلال التدريب ومشروع التخرج، بنيت تطبيقات Flutter وربطت خدمات Supabase وواجهات REST وطبّقت إدارة الحالة وClean Architecture. أعمل أيضاً على مواقع الويب وأستكشف حلول الذكاء الاصطناعي والأتمتة.",
    experienceTitle: "الخبرة والتعليم", projectsLabel: "أعمال مختارة", projectsTitle: "مشاريع أفتخر بها.",
    projectsText: "تصفح الأعمال حسب المجال. مرّر المؤشر على المشروع لقراءة نبذة، ثم افتحه لمشاهدة التفاصيل.",
    all: "كل المشاريع", mobile: "تطبيقات موبايل", web: "ويب", automation: "أتمتة",
    skillsLabel: "مجموعة الأدوات", skillsTitle: "أدوات أبني بها بثقة.", skillsText: "تقنيات استخدمتها في الدراسة والتدريب والمشاريع.",
    expLabel: "المسار المهني", intern: "متدرب Flutter", technician: "فني صيانة حاسوب وبرمجيات", education: "بكالوريوس هندسة البرمجيات",
    contactLabel: "تواصل معي", contactTitle: "عندك فكرة؟ خلينا نحكي.", contactText: "يسعدني التواصل حول فرص العمل والمشاريع والتعاون التقني.",
    details: "تفاصيل المشروع", back: "العودة إلى المشاريع", overview: "نظرة عامة", technologies: "التقنيات المستخدمة", repo: "عرض الشيفرة على GitHub",
    category: { mobile: "تطبيق موبايل", web: "مشروع ويب", automation: "أتمتة" },
    skills: [
      { title: "تطوير الموبايل", items: ["Flutter", "Dart", "Provider", "Riverpod", "BLoC"] },
      { title: "الخلفية والبيانات", items: ["Supabase", "REST APIs", "MySQL", "SQLite", "Authentication"] },
      { title: "هندسة البرمجيات", items: ["Clean Architecture", "OOP", "Git & GitHub", "Data Structures", "Algorithms"] },
      { title: "ويب وسحابة وأتمتة", items: ["JavaScript", "HTML5", "CSS3", "Python", "AWS Basics", "n8n", "Gemini"] },
    ],
  },
};

const featuredIds = ["financialmind", "telegram-rag-assistant", "multi-agent-study-planner"];
const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/abdalkareem991", icon: <Code2 /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdalkareem-se", icon: <Link2 /> },
];

function readPreference<T extends string>(key: string, fallback: T, accepted: T[]): T {
  try {
    const saved = localStorage.getItem(key) as T | null;
    return saved && accepted.includes(saved) ? saved : fallback;
  } catch {
    return fallback;
  }
}

function ProjectDetail({ project, locale, text, onBack }: { project: PortfolioProject; locale: Locale; text: Copy; onBack: () => void }) {
  const details = locale === "ar" ? project.detailsAr : project.details;
  const description = locale === "ar" ? project.descriptionAr : project.description;
  const title = locale === "ar" ? project.titleAr : project.title;

  return <main className="mx-auto min-h-screen w-full max-w-6xl px-5 pb-20 pt-8 sm:px-8">
    <button onClick={onBack} className="mb-10 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <ArrowLeft className="size-4" aria-hidden="true" />{text.back}
    </button>
    <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-primary"><span className="h-px w-7 bg-primary" />{text.category[project.category]} · {text.details}</div>
    <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-start">
      <div>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">{description}</p>
        <div className="mt-6 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">{technology}</span>)}</div>
        {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110">{text.repo}<ArrowUpRight className="size-4" /></a>}
      </div>
      <div className="overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-xl shadow-black/10">
        {project.image ? <img src={project.image} alt={title} className="w-full rounded-2xl object-contain" /> : <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-gradient-to-br from-primary/35 via-card to-muted text-5xl font-semibold text-primary">{project.category === "mobile" ? "Flutter" : "n8n"}</div>}
      </div>
    </div>
    <section className="mt-14 max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[.16em] text-muted-foreground">{text.overview}</p>
      <div className="mt-4 divide-y divide-border border-y border-border">{details.map((detail, index) => <article key={detail.heading} className="grid gap-3 py-6 sm:grid-cols-[44px_1fr]">
        <span className="font-serif text-lg italic text-primary">{String(index + 1).padStart(2, "0")}</span>
        <div><h2 className="text-lg font-semibold">{detail.heading}</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">{detail.text}</p></div>
      </article>)}</div>
    </section>
  </main>;
}

function App() {
  const [locale, setLocale] = React.useState<Locale>(() => readPreference("portfolio-language-v2", "en", ["en", "ar"]));
  const [theme, setTheme] = React.useState<Theme>(() => readPreference("portfolio-theme", "dark", ["light", "dark"]));
  const [category, setCategory] = React.useState<ProjectCategory | "all">("all");
  const [selectedId, setSelectedId] = React.useState(() => new URLSearchParams(window.location.search).get("project"));
  const text = copy[locale];
  const selectedProject = projects.find((project) => project.id === selectedId);

  React.useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.locale = locale;
    try { localStorage.setItem("portfolio-language-v2", locale); } catch { /* storage may be disabled */ }
  }, [locale]);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try { localStorage.setItem("portfolio-theme", theme); } catch { /* storage may be disabled */ }
  }, [theme]);

  React.useEffect(() => {
    const onPopState = () => setSelectedId(new URLSearchParams(window.location.search).get("project"));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openProject = (id: string) => {
    const next = new URL(window.location.href);
    next.searchParams.set("project", id);
    window.history.pushState({}, "", next);
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToProjects = () => {
    const next = new URL(window.location.href);
    next.searchParams.delete("project");
    next.hash = "projects";
    window.history.pushState({}, "", next);
    setSelectedId(null);
    window.setTimeout(() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const toggleLocale = () => setLocale((value) => value === "en" ? "ar" : "en");
  const topActions = <div className="flex items-center gap-1.5">
    <nav className="hidden items-center gap-4 px-2 text-xs text-muted-foreground md:flex" aria-label="Main sections">
      <a href="#about" className="transition hover:text-foreground">{text.navAbout}</a>
      <a href="#projects" className="transition hover:text-foreground">{text.navProjects}</a>
      <a href="#contact" className="transition hover:text-foreground">{text.navContact}</a>
    </nav>
    <button onClick={toggleLocale} aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"} className="grid h-9 min-w-10 place-items-center rounded-full border border-border bg-card px-2 text-xs font-semibold shadow-sm transition hover:bg-accent">{locale === "en" ? "عربي" : "EN"}</button>
    <button onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} className="grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition hover:bg-accent hover:text-foreground">{theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}</button>
  </div>;

  if (selectedProject) return <ProjectDetail project={selectedProject} locale={locale} text={text} onBack={backToProjects} />;

  const featured: HeroProject[] = featuredIds.map((id) => projects.find((project) => project.id === id)!).filter(Boolean).map((project) => ({
    id: project.id,
    title: locale === "ar" ? project.titleAr : project.title,
    role: locale === "ar" ? project.roleAr : project.role,
    year: project.year,
    href: `?project=${project.id}`,
    description: locale === "ar" ? project.descriptionAr : project.description,
    image: project.image,
    mesh: project.mesh,
  }));
  const visibleProjects = projects.filter((project) => category === "all" || project.category === category);

  return <>
    <Component
      name="Abdalkareem Yousef Alarjan"
      role={text.role}
      availabilityText={text.status}
      locationText={text.location}
      timeZone="Asia/Amman"
      email="abdalkareemalerjan@gmail.com"
      headline={text.headline}
      bio={text.bio}
      primaryCtaLabel={text.cta}
      onPrimaryCtaClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
      featuredProjects={featured}
      socials={socialLinks}
      topActions={topActions}
      cvHref="/assets/Abdalkareem_Yousef_Alarjan_CV.pdf"
      cvLabel={text.cv}
      copyEmailLabel={text.copyEmail}
      emailCopiedLabel={text.emailCopied}
      socialsLabel={locale === "ar" ? "روابط التواصل" : "Social links"}
      workLabel={text.work}
      className="portfolio-hero"
    />

    <main className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <section id="about" className="scroll-mt-8 border-t border-border py-20 sm:py-24">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <div><p className="section-label">{text.aboutLabel}</p><h2 className="section-title mt-4">{text.aboutTitle}</h2></div>
          <p className="max-w-2xl text-base leading-8 text-muted-foreground">{text.aboutText}</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 border-t border-border pt-6 text-sm sm:grid-cols-4">
          {["Flutter · Dart", "Supabase · REST APIs", "5+ years technical support", "Amman · Jordan"].map((fact) => <div key={fact} className="rounded-xl border border-border bg-card px-4 py-3 text-muted-foreground">{fact}</div>)}
        </div>
      </section>

      <section id="projects" className="scroll-mt-8 border-t border-border py-20 sm:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="section-label">{text.projectsLabel}</p><h2 className="section-title mt-4">{text.projectsTitle}</h2></div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">{text.projectsText}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={locale === "ar" ? "تصفية المشاريع" : "Filter projects"}>
          {(["all", "mobile", "web", "automation"] as const).map((item) => {
            const label = item === "all" ? text.all : text[item];
            return <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full border px-4 py-2 text-sm transition ${category === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>{label}</button>;
          })}
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} locale={locale} text={text} onOpen={() => openProject(project.id)} />)}
        </div>
      </section>

      <section id="skills" className="scroll-mt-8 border-t border-border py-20 sm:py-24">
        <p className="section-label">{text.skillsLabel}</p><h2 className="section-title mt-4">{text.skillsTitle}</h2><p className="mt-4 text-sm text-muted-foreground">{text.skillsText}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {text.skills.map((group, index) => <article key={group.title} className="rounded-2xl border border-border bg-card p-5">
            <div className="text-xs font-semibold tracking-widest text-primary">0{index + 1}</div><h3 className="mt-3 text-lg font-semibold">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">{group.items.map((skill) => <span key={skill} className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">{skill}</span>)}</div>
          </article>)}
        </div>
      </section>

      <section id="experience" className="scroll-mt-8 border-t border-border py-20 sm:py-24">
        <p className="section-label">{text.expLabel}</p><h2 className="section-title mt-4">{text.experienceTitle}</h2>
        <div className="mt-8 divide-y divide-border border-y border-border">
          <TimelineItem date={locale === "ar" ? "مارس — يونيو 2026 · 280 ساعة" : "Mar — Jun 2026 · 280 hours"} title={text.intern} detail="Al-Raja International (The Hope Tech) · Amman" body={locale === "ar" ? "تطوير ميزات Flutter والتدرب على إدارة الحالة وواجهات API وخدمات Supabase والمصادقة والتخزين المحلي." : "Developed Flutter features and practiced state management, API and Supabase integration, authentication, and local storage."} />
          <TimelineItem date={locale === "ar" ? "يوليو 2018 — يناير 2024" : "Jul 2018 — Jan 2024"} title={text.technician} detail="Special Star Company · Amman" body={locale === "ar" ? "تشخيص أعطال الحاسوب والبرمجيات وإجراء الصيانة للمساعدة في الحفاظ على موثوقية الأجهزة." : "Diagnosed hardware and software issues and performed maintenance to help keep computers reliable."} />
          <TimelineItem date={locale === "ar" ? "مارس 2023 — سبتمبر 2026" : "Mar 2023 — Sep 2026"} title={text.education} detail={locale === "ar" ? "جامعة العلوم الإسلامية العالمية · عمّان" : "The World Islamic Sciences & Education University · Amman"} body="" />
        </div>
      </section>

      <section id="contact" className="scroll-mt-8 border-t border-border py-20 sm:py-24">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <div><p className="section-label">{text.contactLabel}</p><h2 className="section-title mt-4">{text.contactTitle}</h2><p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">{text.contactText}</p></div>
          <div className="divide-y divide-border border-y border-border">
            <ContactLink href="tel:+962789461222" icon={<ArrowUpRight className="size-4" />} label={locale === "ar" ? "الهاتف" : "Phone"} value="+962 7 8946 1222" />
            <ContactLink href="mailto:abdalkareemalerjan@gmail.com" icon={<Mail className="size-4" />} label="Email" value="abdalkareemalerjan@gmail.com" />
            <ContactLink href="https://github.com/abdalkareem991" icon={<Code2 className="size-4" />} label="GitHub" value="abdalkareem991" external />
            <ContactLink href="https://www.linkedin.com/in/abdalkareem-se" icon={<Link2 className="size-4" />} label="LinkedIn" value="abdalkareem-se" external />
          </div>
        </div>
      </section>
    </main>
    <footer className="border-t border-border px-5 py-7 text-center text-xs text-muted-foreground sm:px-8">© 2026 Abdalkareem Yousef Alarjan · Amman, Jordan</footer>
  </>;
}

function ProjectCard({ project, locale, text, onOpen }: { project: PortfolioProject; locale: Locale; text: Copy; onOpen: () => void }) {
  const title = locale === "ar" ? project.titleAr : project.title;
  const description = locale === "ar" ? project.descriptionAr : project.description;
  return <button onClick={onOpen} className="group text-start rounded-2xl border border-border bg-card p-2 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:shadow-black/40">
    <div className="relative aspect-[1.7] overflow-hidden rounded-xl bg-muted">
      {project.image ? <img src={project.image} alt={title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <div style={{ backgroundImage: `radial-gradient(at 18% 22%, ${project.mesh?.[0] ?? "hsl(0 60% 45%)"} 0px, transparent 55%), radial-gradient(at 84% 18%, ${project.mesh?.[1] ?? "hsl(18 60% 48%)"} 0px, transparent 52%), radial-gradient(at 55% 95%, ${project.mesh?.[2] ?? "hsl(350 48% 30%)"} 0px, transparent 58%)` }} className="absolute inset-0 transition duration-500 group-hover:scale-105" />}
      <span className="absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 text-xs font-semibold backdrop-blur">{project.year}</span>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90 p-5 text-center text-sm leading-6 text-foreground opacity-0 backdrop-blur-sm transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span>{description}</span><strong className="mt-3 inline-flex items-center gap-1 text-xs text-primary">{text.details}<ArrowUpRight className="size-3.5" /></strong>
      </div>
    </div>
    <div className="px-2 pb-2 pt-3"><div className="flex items-center justify-between gap-3"><h3 className="truncate text-sm font-semibold">{title}</h3><ArrowUpRight className="size-4 shrink-0 text-primary" /></div><p className="mt-1 truncate text-xs text-muted-foreground">{locale === "ar" ? project.roleAr : project.role}</p></div>
  </button>;
}

function TimelineItem({ date, title, detail, body }: { date: string; title: string; detail: string; body: string }) {
  return <article className="grid gap-2 py-6 sm:grid-cols-[210px_1fr] sm:gap-6"><p className="text-xs text-muted-foreground">{date}</p><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-xs text-primary">{detail}</p>{body && <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{body}</p>}</div></article>;
}

function ContactLink({ href, icon, label, value, external = false }: { href: string; icon: React.ReactNode; label: string; value: string; external?: boolean }) {
  return <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className="flex items-center gap-4 py-4 transition hover:text-primary">
    <span className="grid size-10 place-items-center rounded-full border border-border bg-card text-primary">{icon}</span><span><small className="block text-[10px] uppercase tracking-widest text-muted-foreground">{label}</small><strong className="mt-1 block text-sm font-medium" dir="ltr">{value}</strong></span><ArrowUpRight className="ms-auto size-4 text-muted-foreground" />
  </a>;
}

export default App;
