import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Copy,
  Film,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import {
  CONTACT,
  HERO_TOP_SKILLS,
  INTERESTS,
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
  PORTRAITS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  SKILL_GROUPS,
  STATS,
  type ProjectCaseStudy,
  type ProjectCategory,
  type ServiceItem,
} from '../data/portfolioData';
import { FloatingTechBackground } from './FloatingTechBackground';
import {
  AmbientMesh,
  AnimatedCounter,
  Reveal,
  TiltCard,
} from './MotionPrimitives';
import { PortraitSlot } from './PortraitSlot';
import { ProjectVisual } from './ProjectVisual';
import { SwipeRow } from './SwipeRow';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Client Projects',
  'College Projects',
];

const ServiceIcon: React.FC<{ iconKey: ServiceItem['iconKey'] }> = ({ iconKey }) => {
  const cls = 'h-5 w-5 text-[#e8a838]';
  switch (iconKey) {
    case 'globe':
      return <Globe className={cls} />;
    case 'shopping-bag':
      return <ShoppingBag className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'bot':
      return <Bot className={cls} />;
    case 'film':
      return <Film className={cls} />;
  }
};

/* ---------- 1. Bold Personal Hero with Photo Right + Dropping Tech Logos ---------- */
export const HeroSection: React.FC = () => (
  <section id="top" className="relative overflow-hidden pt-8 pb-12 md:pt-16 md:pb-20">
    <AmbientMesh variant="hero" />
    <FloatingTechBackground />

    <div className="relative z-10 mx-auto max-w-[1200px] px-4 md:px-8">
      {/* Desktop / Tablet Split — Phone composes name + portrait together */}
      <div className="grid grid-cols-12 gap-3 sm:gap-8 lg:gap-12 items-center">
        {/* Left: Identity, role, chips & CTAs */}
        <div className="col-span-7 md:col-span-7 lg:col-span-7 flex flex-col justify-center min-w-0">
          <p className="animate-hero-1 font-mono text-[10px] sm:text-xs tracking-wide text-[#e8a838] mb-2 sm:mb-4">
            Hyderabad · Full-Stack Developer
          </p>

          <h1 className="animate-hero-2 font-display text-[clamp(1.55rem,5.4vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#f4f2ec]">
            {CONTACT.name}
          </h1>

          <p className="animate-hero-3 mt-2.5 sm:mt-4 text-xs sm:text-base lg:text-lg text-[#a6a8b2] max-w-[46ch] leading-relaxed">
            Freelancer building e-commerce stores, ERP software & AI automations.
          </p>

          {/* Desktop/Tablet chips + CTAs inside left column */}
          <div className="hidden md:block">
            <div className="animate-hero-3 mt-6 flex flex-wrap gap-2">
              {HERO_TOP_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[#2a2e3c] bg-[#0e1015]/80 backdrop-blur-sm px-2.5 py-1 font-mono text-xs text-[#d8d9de] hover:border-[#e8a838]/60 hover:text-[#f8e2b0] transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="animate-hero-4 mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#e8a838] px-6 py-3 text-sm font-semibold text-[#0b0a08] hover:bg-[#f3bc56] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#2c303e] bg-[#0e0f13]/80 backdrop-blur-sm px-5 py-3 text-sm font-medium text-[#f4f2ec] hover:border-[#e8a838] hover:text-[#f8e2b0] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#e8a838]" />
                WhatsApp / Hire Me
              </a>
            </div>
          </div>
        </div>

        {/* Right: Blazer Portrait */}
        <div className="col-span-5 md:col-span-5 lg:col-span-5 animate-hero-visual">
          <div className="relative mx-auto max-w-[420px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[28px] opacity-60 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(232, 168, 56, 0.24), transparent 70%)',
              }}
            />
            <TiltCard
              maxTilt={5}
              className="group relative rounded-2xl border border-[#e8a838]/30 bg-[#0e0f13] ring-1 ring-inset ring-white/10 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.92)]"
            >
              <PortraitSlot
                src={PORTRAITS.hero.src}
                alt={PORTRAITS.hero.alt}
                aspectClass="aspect-square"
                priority
              />
            </TiltCard>
          </div>
        </div>
      </div>

      {/* Phone-only chips + CTAs composed cleanly beneath name + portrait */}
      <div className="md:hidden mt-6 space-y-5 animate-hero-3">
        <div className="flex flex-wrap gap-1.5">
          {HERO_TOP_SKILLS.map((skill) => (
            <span
              key={skill}
              className="rounded border border-[#282c3a] bg-[#0e1015]/85 px-2 py-0.5 font-mono text-[10px] text-[#d5d7de]"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <a
            href="#work"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#e8a838] px-3 py-3 text-xs font-semibold text-[#0b0a08] whitespace-nowrap"
          >
            View Projects
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#2c303e] bg-[#0e0f13]/85 px-3 py-3 text-xs font-medium text-[#f4f2ec] whitespace-nowrap"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#e8a838]" />
            Hire Me
          </a>
        </div>
      </div>

      {/* Animated Counters Row */}
      <Reveal delayMs={80} className="mt-10 md:mt-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#1d2029] bg-[#0a0b0f]/60 backdrop-blur-sm">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-5 px-3 sm:px-6 text-center sm:text-left ${
                idx % 2 === 1 ? 'border-l border-[#1d2029]' : ''
              } ${idx >= 2 ? 'border-t border-[#1d2029] lg:border-t-0 lg:border-l' : ''}`}
            >
              <p className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#f4f2ec]">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-1 text-[11px] sm:text-xs text-[#8f93a0] tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

/* ---------- 2. About Me (Uses second uploaded shirt photo) ---------- */
export const AboutSection: React.FC = () => (
  <section
    id="about"
    className="relative border-t border-[#1a1d26] bg-[#0a0b0f] py-16 md:py-24"
  >
    <div className="mx-auto max-w-[1200px] px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Shirt Portrait */}
        <Reveal className="md:col-span-5 lg:col-span-4 max-w-[280px] md:max-w-none mx-auto w-full">
          <TiltCard
            maxTilt={5}
            className="group rounded-2xl border border-[#262a37] bg-[#0e1014] ring-1 ring-inset ring-white/10 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.85)]"
          >
            <PortraitSlot
              src={PORTRAITS.about.src}
              alt={PORTRAITS.about.alt}
              aspectClass="aspect-square"
            />
          </TiltCard>
        </Reveal>

        {/* Right: Concise resume-based facts only */}
        <Reveal delayMs={80} className="md:col-span-7 lg:col-span-8 space-y-6">
          <div>
            <p className="text-xs font-mono text-[#e8a838] mb-2">About Me</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f2ec]">
              {CONTACT.name}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a6a8b2] max-w-[54ch] leading-relaxed">
              Full-stack developer and freelancer based in Hyderabad. Focused on
              shipping real client e-commerce stores, workflow automations, and
              modern web applications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#222530] bg-[#0e1014] p-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#e8a838] mb-2">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>
              <p className="font-display text-lg font-semibold text-[#f4f2ec]">
                {CONTACT.education.institution}
              </p>
              <p className="mt-1 font-mono text-xs text-[#a6a8b2] tabular-nums">
                {CONTACT.education.degree} · CGPA {CONTACT.education.cgpa}
              </p>
            </div>

            <div className="rounded-xl border border-[#222530] bg-[#0e1014] p-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#e8a838] mb-2">
                <MapPin className="h-4 w-4" />
                <span>Focus & Interests</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="rounded border border-[#242836] bg-[#13151c] px-2.5 py-1 text-[11px] text-[#d5d7de]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
            <a
              href={CONTACT.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#f4f2ec] hover:text-[#e8a838] transition-colors"
            >
              <Github className="h-4 w-4" />
              github.com/{CONTACT.githubHandle}
            </a>
            <span className="text-[#2c303e]">·</span>
            <a
              href={CONTACT.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#f4f2ec] hover:text-[#e8a838] transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn Profile
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

/* ---------- 3. Projects (Featured Client Work + College Projects, Swipeable on Phone) ---------- */
interface ProjectCardProps {
  project: ProjectCaseStudy;
  featured?: boolean;
  delayMs: number;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featured = false,
  delayMs,
  onSelectProject,
}) => {
  const isClient = project.engagement === 'Client Project';

  return (
    <div
      className="animate-card-enter flex h-full w-full min-w-0"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <TiltCard
        maxTilt={featured ? 5 : 6}
        className={`group flex w-full min-w-0 flex-col rounded-2xl border bg-[#0e0f13] ${
          isClient
            ? 'border-[#e8a838]/35 hover:border-[#e8a838]/75 shadow-[0_20px_60px_-24px_rgba(232,168,56,0.18)]'
            : 'border-[#222530] hover:border-[#3e4356]'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className="relative block w-full text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a838]"
          aria-label={`Open full case study for ${project.title}`}
        >
          <ProjectVisual
            project={project}
            aspectClass={featured ? 'aspect-[16/10]' : 'aspect-[4/3]'}
            priority={isClient}
          />
          <span
            className={`absolute top-3 left-3 inline-flex items-center rounded-md px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide backdrop-blur-md ${
              isClient
                ? 'bg-[#e8a838] text-[#0b0a08]'
                : 'border border-white/15 bg-[#070709]/80 text-[#d8d9de]'
            }`}
          >
            {isClient ? 'Client Project' : 'College Project'}
          </span>
          <span className="pointer-events-none absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#070709]/70 border border-white/10 text-[#f4f2ec] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
            <ArrowUpRight className="h-4 w-4 text-[#e8a838]" />
          </span>
        </button>

        <div className={`flex flex-1 flex-col min-w-0 ${featured ? 'p-4 sm:p-7' : 'p-4 sm:p-5'}`}>
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono min-w-0">
            <span className={isClient ? 'text-[#e8a838]' : 'text-[#8a8e9c]'}>
              {project.index} · {project.engagement}
            </span>
            <span className="truncate text-[#787c8a]">{project.timelineLabel}</span>
          </div>

          <h4
            className={`mt-2 font-display font-semibold tracking-tight text-[#f4f2ec] ${
              featured ? 'text-xl sm:text-3xl' : 'text-lg sm:text-xl'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="text-left hover:text-[#e8a838] transition-colors"
            >
              {project.title}
            </button>
          </h4>

          <p className="mt-1 text-xs sm:text-sm text-[#a6a8b2]">{project.shortLine}</p>

          <ul className="mt-3.5 space-y-1.5 text-xs text-[#c9cbd2]">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-2 min-w-0">
                <span
                  className={`h-1 w-1 rounded-full shrink-0 ${
                    isClient ? 'bg-[#e8a838]' : 'bg-[#6e7385]'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, featured ? 6 : 4).map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#232632] bg-[#13151b] px-2 py-0.5 font-mono text-[10px] text-[#b4b7c2]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Case Study + Live Demo (only where live link exists, no GitHub buttons) */}
          <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#1c1f28]">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#e8a838] hover:text-[#f3bc56] transition-colors whitespace-nowrap"
            >
              Case Study
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#2c303e] bg-[#14161e] px-2.5 py-1 text-xs font-medium text-[#f4f2ec] hover:border-[#e8a838] hover:text-[#e8a838] transition-colors whitespace-nowrap"
              >
                {project.liveLabel ?? 'Live Demo'}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </TiltCard>
    </div>
  );
};

interface WorkSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const clientProjects = useMemo(
    () => PROJECTS.filter((p) => p.category === 'Client Projects'),
    []
  );
  const collegeProjects = useMemo(
    () => PROJECTS.filter((p) => p.category === 'College Projects'),
    []
  );

  const showClient = activeCategory === 'All' || activeCategory === 'Client Projects';
  const showCollege = activeCategory === 'All' || activeCategory === 'College Projects';

  return (
    <section id="work" className="relative overflow-hidden border-t border-[#1a1d26] py-16 md:py-28">
      <AmbientMesh variant="section" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 md:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div>
              <p className="text-xs font-mono text-[#e8a838] mb-2">Projects</p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f2ec]">
                Client work first.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-[#20232e] bg-[#0d0e12]/90 p-1 backdrop-blur-sm self-start lg:self-auto"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#e8a838] text-[#0b0a08] shadow-sm'
                        : 'text-[#a6a8b2] hover:text-[#f4f2ec]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div key={activeCategory} className="space-y-14">
          {showClient && (
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#e8a838]/25 pb-3.5 mb-6">
                <h3 className="font-display text-lg sm:text-2xl font-semibold text-[#f4f2ec]">
                  Featured Client Work
                </h3>
                <span className="font-mono text-[11px] sm:text-xs text-[#e8a838] tabular-nums">
                  {clientProjects.length} Client Projects
                </span>
              </div>

              <SwipeRow
                ariaLabel="Featured client projects"
                cardWidthClass="w-[86vw] max-w-[86vw] md:max-w-none md:w-[62%] lg:w-[calc(50%-14px)]"
                gapClass="gap-4 md:gap-6 lg:gap-7"
              >
                {clientProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    featured
                    delayMs={idx * 70}
                    onSelectProject={onSelectProject}
                  />
                ))}
              </SwipeRow>
            </div>
          )}

          {showCollege && (
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#222530] pb-3.5 mb-6">
                <h3 className="font-display text-lg sm:text-2xl font-semibold text-[#f4f2ec]">
                  College Projects
                </h3>
                <span className="font-mono text-[11px] sm:text-xs text-[#8a8e9c] tabular-nums">
                  {collegeProjects.length} Academic Builds
                </span>
              </div>

              <SwipeRow
                ariaLabel="College projects"
                cardWidthClass="w-[86vw] max-w-[86vw] md:max-w-none md:w-[45%] lg:w-[31.8%]"
                gapClass="gap-4 md:gap-6"
              >
                {collegeProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    delayMs={idx * 55}
                    onSelectProject={onSelectProject}
                  />
                ))}
              </SwipeRow>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

/* ---------- 4. Skills (Dual Infinite Marquee + Swipeable Stack Cards) ---------- */
export const SkillsSection: React.FC = () => {
  const row1 = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const row2 = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[#1a1d26] bg-[#0a0b0f] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-8 pb-10">
        <Reveal>
          <p className="text-xs font-mono text-[#e8a838] mb-2">Skills</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f2ec]">
            Tech stack & tools.
          </h2>
        </Reveal>
      </div>

      {/* Dual-row scrolling marquee */}
      <div className="space-y-3 pb-12" aria-label="Scrolling technology list">
        <div className="marquee-mask overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-4">
            {row1.map((skill, idx) => (
              <div
                key={`r1-${skill}-${idx}`}
                className="flex items-center gap-4 whitespace-nowrap"
              >
                <span className="font-display text-base sm:text-lg font-medium text-[#d8d9de] hover:text-[#e8a838] transition-colors">
                  {skill}
                </span>
                <span className="text-[#e8a838]/55" aria-hidden="true">
                  /
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-mask overflow-hidden">
          <div className="animate-marquee-reverse flex w-max items-center gap-4">
            {row2.map((skill, idx) => (
              <div
                key={`r2-${skill}-${idx}`}
                className="flex items-center gap-4 whitespace-nowrap"
              >
                <span className="font-mono text-xs sm:text-sm text-[#8a8e9c] hover:text-[#f4f2ec] transition-colors">
                  {skill}
                </span>
                <span className="text-[#2e3240]" aria-hidden="true">
                  ·
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Swipeable skill group cards on phone, scrollable on tablet/laptop */}
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SwipeRow
          ariaLabel="Skill categories"
          cardWidthClass="w-[86vw] max-w-[86vw] md:max-w-none md:w-[44%] lg:w-[31.8%]"
          gapClass="gap-4"
        >
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="h-full rounded-xl border border-[#222530] bg-[#0e1014] p-5 hover:border-[#373c4d] transition-colors"
            >
              <h3 className="font-display text-sm font-semibold text-[#e8a838] mb-3">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-[#232632] bg-[#13151c] px-2.5 py-1 font-mono text-[11px] text-[#c9cbd2]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
};

/* ---------- 5. Services (Swipeable on Phone, 2-col Tablet, 5-col Laptop) ---------- */
export const ServicesSection: React.FC = () => (
  <section
    id="services"
    className="relative border-t border-[#1a1d26] py-16 md:py-24"
  >
    <div className="mx-auto max-w-[1200px] px-4 md:px-8">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-10">
          <div>
            <p className="text-xs font-mono text-[#e8a838] mb-2">Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f2ec]">
              What I build.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#8f93a0]">
            Web · E-Commerce · ERP · AI · Video
          </p>
        </div>
      </Reveal>

      <SwipeRow
        ariaLabel="Freelance services"
        cardWidthClass="w-[86vw] max-w-[86vw] md:max-w-none md:w-[38%] lg:w-[29.5%]"
        gapClass="gap-4"
      >
        {SERVICES.map((service) => (
          <TiltCard
            key={service.index}
            maxTilt={7}
            className="flex h-full w-full flex-col justify-between rounded-xl border border-[#222530] bg-[#0f1116] p-5 hover:border-[#3e4356]"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#282b37] bg-[#14171e]">
                  <ServiceIcon iconKey={service.iconKey} />
                </div>
                <span className="font-mono text-[11px] text-[#787c8a]">
                  {service.index}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-[#f4f2ec]">
                {service.title}
              </h3>
              <p className="mt-1 text-xs text-[#a6a8b2]">{service.shortLine}</p>
            </div>

            <ul className="mt-5 space-y-1.5 pt-4 border-t border-[#1d2029] text-xs text-[#c9cbd2]">
              {service.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <Check className="h-3 w-3 text-[#e8a838] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </TiltCard>
        ))}
      </SwipeRow>
    </div>
  </section>
);

/* ---------- 6. Process ---------- */
export const ProcessSection: React.FC = () => (
  <section
    id="process"
    className="border-t border-[#1a1d26] bg-[#0a0b0f] py-16 md:py-24"
  >
    <div className="mx-auto max-w-[1200px] px-4 md:px-8">
      <Reveal>
        <div className="pb-10">
          <p className="text-xs font-mono text-[#e8a838] mb-2">Process</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f2ec]">
            Four steps to ship.
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {PROCESS_STEPS.map((step, idx) => (
          <Reveal key={step.index} delayMs={idx * 65}>
            <div className="group h-full rounded-xl border border-[#222530] bg-[#0d0e12] p-4 sm:p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#e8a838]/50">
              <div className="flex items-center justify-between font-mono text-xs mb-3.5">
                <span className="text-[#e8a838]">{step.index}</span>
                <span className="text-[#787c8a]">{step.tag}</span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#f4f2ec]">
                {step.title}
              </h3>
              <ul className="mt-2.5 space-y-1 text-xs text-[#a6a8b2]">
                {step.bullets.map((b) => (
                  <li key={b}>· {b}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- 7. Contact ---------- */
export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [serviceType, setServiceType] = useState('E-Commerce Store');
  const [customService, setCustomService] = useState('');
  const [brief, setBrief] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mailStatus, setMailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [mailFeedback, setMailFeedback] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const resolvedService =
    serviceType === 'Other' && customService.trim()
      ? `Other (${customService.trim()})`
      : serviceType;

  const buildMessage = () => {
    const sender = name.trim() || 'A client';
    const reply = clientEmail.trim() ? ` (${clientEmail.trim()})` : '';
    const details = brief.trim() || 'Looking to discuss scope and timeline.';
    return `Hi Srinadh, I'm ${sender}${reply}. Service: ${resolvedService}.\n\n${details}`;
  };

  const whatsappSubmitUrl = `https://wa.me/91${CONTACT.phoneRaw}?text=${encodeURIComponent(
    buildMessage()
  )}`;
  const mailtoLink = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Project — ${resolvedService}`
  )}&body=${encodeURIComponent(buildMessage())}`;

  const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_KEY ?? '').trim();
  const hasWeb3FormsKey =
    Boolean(web3FormsKey) && web3FormsKey !== 'YOUR_WEB3FORMS_ACCESS_KEY';

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientEmail.trim()) {
      setMailStatus('error');
      setMailFeedback('Please enter your email address so I can reply.');
      return;
    }

    setMailStatus('sending');
    setMailFeedback('');

    try {
      if (hasWeb3FormsKey) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `Portfolio Inquiry — ${resolvedService}`,
            from_name: name.trim() || 'Portfolio Visitor',
            name: name.trim() || 'Portfolio Visitor',
            email: clientEmail.trim(),
            replyto: clientEmail.trim(),
            service: resolvedService,
            message: brief.trim() || 'Looking to discuss scope and timeline.',
          }),
        });

        const data = await response.json().catch(() => null);
        if (!response.ok || !data?.success) {
          throw new Error(data?.message || 'Unable to send email right now.');
        }
      } else {
        const response = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim() || 'Portfolio Visitor',
            email: clientEmail.trim(),
            _replyto: clientEmail.trim(),
            _subject: `Portfolio Inquiry — ${resolvedService}`,
            service: resolvedService,
            message: brief.trim() || 'Looking to discuss scope and timeline.',
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const data = await response.json().catch(() => null);
        if (!response.ok || (data && (data.success === false || data.success === 'false'))) {
          throw new Error(data?.message || 'Unable to send email right now.');
        }
      }

      setMailStatus('sent');
      setMailFeedback(`Sent to ${CONTACT.email}. I will reply soon.`);
      setName('');
      setClientEmail('');
      setCustomService('');
      setBrief('');
    } catch (err) {
      setMailStatus('error');
      setMailFeedback(
        err instanceof Error ? err.message : 'Could not send directly. Use your email app below.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#1e212b] bg-[#060608] pt-16 md:pt-28 pb-10"
    >
      <AmbientMesh variant="contact" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="text-xs font-mono text-[#e8a838]">Contact</p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-[#f4f2ec]">
              Let&apos;s build your next project.
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#e8a838] px-6 py-3 text-sm font-semibold text-[#0b0a08] hover:bg-[#f3bc56] transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#2c303e] bg-[#0e0f13]/80 px-5 py-3 text-sm font-medium text-[#f4f2ec] hover:border-[#e8a838] transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Mail className="h-4 w-4 text-[#e8a838]" />
                Email Me
              </a>
            </div>

            <div className="pt-5 space-y-2.5 border-t border-[#1e212b] text-sm">
              <div className="flex items-center justify-between gap-4 min-w-0">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2.5 text-[#c9cbd2] hover:text-[#f4f2ec] min-w-0 flex-1"
                >
                  <Mail className="h-4 w-4 text-[#e8a838] shrink-0" />
                  <span className="truncate">{CONTACT.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 text-xs text-[#a6a8b2] hover:text-[#e8a838] shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#e8a838]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <a
                href={`tel:+91${CONTACT.phoneRaw}`}
                className="inline-flex items-center gap-2.5 text-[#c9cbd2] hover:text-[#f4f2ec]"
              >
                <Phone className="h-4 w-4 text-[#e8a838] shrink-0" />
                <span className="font-mono tabular-nums">{CONTACT.phoneDisplay}</span>
              </a>
              <p className="inline-flex items-center gap-2.5 text-[#8f93a0]">
                <MapPin className="h-4 w-4 text-[#e8a838] shrink-0" />
                <span>{CONTACT.location}</span>
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-6">
            <form
              onSubmit={handleSendEmail}
              className="rounded-2xl border border-[#232632] bg-[#0e1014]/90 backdrop-blur-sm p-5 sm:p-6 space-y-4"
            >
              <h3 className="font-display text-lg font-semibold text-[#f4f2ec]">
                Quick Brief
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  aria-label="Your name or agency"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name or agency"
                  className="w-full rounded-lg border border-[#262a37] bg-[#08090c] px-3.5 py-2.5 text-sm text-[#f4f2ec] placeholder:text-[#666a76] focus:border-[#e8a838] focus:outline-none"
                />
                <input
                  type="email"
                  aria-label="Your email address"
                  required
                  value={clientEmail}
                  onChange={(e) => {
                    setClientEmail(e.target.value);
                    if (mailStatus !== 'idle') setMailStatus('idle');
                  }}
                  placeholder="Your email"
                  className="w-full rounded-lg border border-[#262a37] bg-[#08090c] px-3.5 py-2.5 text-sm text-[#f4f2ec] placeholder:text-[#666a76] focus:border-[#e8a838] focus:outline-none"
                />
              </div>
              <select
                aria-label="Service type"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full rounded-lg border border-[#262a37] bg-[#08090c] px-3.5 py-2.5 text-sm text-[#f4f2ec] focus:border-[#e8a838] focus:outline-none"
              >
                <option>Website</option>
                <option>E-Commerce Store</option>
                <option>ERP Software</option>
                <option>n8n & AI Voice Automation</option>
                <option>Video Editing (Captions + Voiceover)</option>
                <option>Other</option>
              </select>
              {serviceType === 'Other' && (
                <input
                  type="text"
                  aria-label="Other service details"
                  value={customService}
                  onChange={(e) => setCustomService(e.target.value)}
                  placeholder="Specify service or requirement (optional)"
                  className="w-full rounded-lg border border-[#262a37] bg-[#08090c] px-3.5 py-2.5 text-sm text-[#f4f2ec] placeholder:text-[#666a76] focus:border-[#e8a838] focus:outline-none"
                />
              )}
              <textarea
                aria-label="Project details"
                rows={3}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Short note on your project..."
                className="w-full rounded-lg border border-[#262a37] bg-[#08090c] px-3.5 py-2.5 text-sm text-[#f4f2ec] placeholder:text-[#666a76] focus:border-[#e8a838] focus:outline-none resize-none"
              />
              {mailStatus !== 'idle' && (
                <p
                  role="status"
                  className={`text-xs ${
                    mailStatus === 'sent'
                      ? 'text-[#e8a838]'
                      : mailStatus === 'error'
                        ? 'text-red-400'
                        : 'text-[#a6a8b2]'
                  }`}
                >
                  {mailStatus === 'sending' ? 'Sending email...' : mailFeedback}{' '}
                  {mailStatus === 'error' && (
                    <a
                      href={mailtoLink}
                      className="underline text-[#e8a838] hover:text-[#f3bc56]"
                    >
                      Open mail app
                    </a>
                  )}
                </p>
              )}
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappSubmitUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-lg bg-[#e8a838] px-4 py-2.5 text-sm font-semibold text-[#0b0a08] hover:bg-[#f3bc56] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send WhatsApp
                </a>
                <button
                  type="submit"
                  disabled={mailStatus === 'sending'}
                  className="inline-flex flex-1 min-w-[120px] items-center justify-center gap-2 rounded-lg border border-[#2c303e] px-4 py-2.5 text-sm font-medium text-[#f4f2ec] hover:border-[#e8a838] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Mail className="h-4 w-4 text-[#e8a838]" />
                  {mailStatus === 'sending' ? 'Sending...' : 'Send Email'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>

        <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#1c1f28] pt-7 text-xs text-[#787c8a]">
          <p>
            © {new Date().getFullYear()} {CONTACT.name} · Hyderabad
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#about" className="hover:text-[#f4f2ec] transition-colors">
              About
            </a>
            <a href="#work" className="hover:text-[#f4f2ec] transition-colors">
              Projects
            </a>
            <a
              href={CONTACT.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#f4f2ec] transition-colors"
            >
              GitHub
            </a>
            <a
              href={CONTACT.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#f4f2ec] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};
