"use client";

import Image from "next/image";
import React, {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Language,
  PORTFOLIO_CONTENT,
  PROFILE_CONSTANTS,
  ProjectItem,
} from "@/data/portfolio";
import { DragonLoader } from "./DragonLoader";
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  DragonEmblemIcon,
  GitHubIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
} from "./Icons";

type ExperienceFilter = "all" | "engineering" | "organization";

const STORAGE_LANG_KEY = "hilmy-portfolio-lang";
const LANG_CHANGE_EVENT = "hilmy-lang-change";

function subscribeLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    return saved === "en" || saved === "id" ? saved : "id";
  } catch {
    return "id";
  }
}

function getServerLanguageSnapshot(): Language {
  return "id";
}

export function PortfolioView() {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );
  const [showLoader, setShowLoader] = useState(true);
  const [loaderKey, setLoaderKey] = useState(0);
  const [filter, setFilter] = useState<ExperienceFilter>("all");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const content = PORTFOLIO_CONTENT[language];

  useEffect(() => {
    document.title = content.meta.title;
    document.documentElement.lang = language;
  }, [content.meta.title, language]);

  useEffect(() => {
    if (showLoader || selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showLoader, selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, nextLang);
      window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleLoaderFinish = useCallback(() => {
    setShowLoader(false);
  }, []);

  const handleReplayDragon = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setLoaderKey((prev) => prev + 1);
    setShowLoader(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONSTANTS.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE_CONSTANTS.email}`;
    }
  };

  const filteredExperience =
    filter === "all"
      ? content.experience.items
      : content.experience.items.filter((item) => item.category === filter);

  return (
    <>
      {showLoader && (
        <DragonLoader
          key={loaderKey}
          language={language}
          onLanguageChange={handleLanguageChange}
          onFinish={handleLoaderFinish}
        />
      )}

      <div
        className={`min-h-screen bg-[#FFFFFF] text-[#1D1D1F] transition-opacity duration-700 ${
          showLoader ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Apple-style Translucent Global Navigation Bar */}
        <header className="sticky top-0 z-30 border-b border-black/[0.08] bg-[#FBFBFD]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-12 max-w-[1024px] items-center justify-between px-5 sm:px-6">
            <a
              href="#top"
              className="group inline-flex items-center gap-2 text-sm font-semibold tracking-[-0.02em] text-[#1D1D1F]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1D1D1F] text-white transition-transform duration-300 group-hover:scale-105">
                <DragonEmblemIcon className="h-3.5 w-3.5" />
              </span>
              <span>Hilmy</span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 text-xs font-normal tracking-tight text-[#1D1D1F]/80 md:flex"
            >
              <a
                href="#about"
                className="transition-colors hover:text-[#1D1D1F]"
              >
                {content.nav.about}
              </a>
              <a
                href="#projects"
                className="transition-colors hover:text-[#1D1D1F]"
              >
                {content.nav.projects}
              </a>
              <a
                href="#experience"
                className="transition-colors hover:text-[#1D1D1F]"
              >
                {content.nav.experience}
              </a>
              <a
                href="#education"
                className="transition-colors hover:text-[#1D1D1F]"
              >
                {content.nav.education}
              </a>
              <a
                href="#skills"
                className="transition-colors hover:text-[#1D1D1F]"
              >
                {content.nav.skills}
              </a>
              <a
                href="#contact"
                className="transition-colors hover:text-[#1D1D1F]"
              >
                {content.nav.contact}
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReplayDragon}
                title={content.nav.replayDragon}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F]/80 transition-colors hover:border-black/20 hover:text-[#1D1D1F]"
              >
                <DragonEmblemIcon className="h-3 w-3 text-[#0071E3]" />
                <span className="hidden sm:inline">
                  {content.nav.replayDragon}
                </span>
              </button>

              <div
                className="inline-flex items-center rounded-full bg-[#E8E8ED] p-0.5 text-[11px]"
                role="group"
                aria-label="Language switcher"
              >
                {(["id", "en"] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleLanguageChange(lang)}
                    className={`rounded-full px-2.5 py-0.5 font-medium uppercase transition-all ${
                      language === lang
                        ? "bg-white text-[#1D1D1F] shadow-xs"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile horizontal quick links */}
          <div className="flex items-center gap-5 overflow-x-auto border-t border-black/[0.06] px-5 py-2 text-xs text-[#6E6E73] md:hidden">
            <a href="#about" className="shrink-0 hover:text-[#1D1D1F]">
              {content.nav.about}
            </a>
            <a href="#projects" className="shrink-0 hover:text-[#1D1D1F]">
              {content.nav.projects}
            </a>
            <a href="#experience" className="shrink-0 hover:text-[#1D1D1F]">
              {content.nav.experience}
            </a>
            <a href="#education" className="shrink-0 hover:text-[#1D1D1F]">
              {content.nav.education}
            </a>
            <a href="#skills" className="shrink-0 hover:text-[#1D1D1F]">
              {content.nav.skills}
            </a>
            <a href="#contact" className="shrink-0 hover:text-[#1D1D1F]">
              {content.nav.contact}
            </a>
          </div>
        </header>

        <main id="top">
          {/* HERO SECTION — Apple Product Launch Style */}
          <section className="bg-[#F5F5F7] pb-16 pt-12 sm:pb-24 sm:pt-16">
            <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
              <div className="flex flex-col items-center text-center">
                {/* User Portrait Framed in Apple-style Studio Squircle */}
                <div className="animate-fade-up relative">
                  <div className="relative h-36 w-36 overflow-hidden rounded-[34px] bg-white p-1.5 shadow-[0_22px_55px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.08] sm:h-44 sm:w-44 sm:rounded-[40px]">
                    <div className="relative h-full w-full overflow-hidden rounded-[28px] sm:rounded-[34px]">
                      <Image
                        src="/images/hilmy-profile.jpg"
                        alt={PROFILE_CONSTANTS.name}
                        fill
                        priority
                        sizes="(max-width: 640px) 144px, 176px"
                        className="object-cover object-[50%_15%]"
                      />
                    </div>
                  </div>
                  <span
                    className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-black/[0.08]"
                    title={content.hero.status}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#34C759]" />
                  </span>
                </div>

                {/* Apple Display Copy */}
                <p className="mt-6 text-xs font-semibold tracking-wide text-[#0071E3] uppercase sm:text-sm">
                  {content.hero.status}
                </p>

                <h1 className="mt-2.5 text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-6xl lg:text-[64px] lg:leading-[1.05]">
                  {PROFILE_CONSTANTS.name}
                </h1>

                <p className="mt-4 max-w-2xl text-lg font-normal leading-snug tracking-[-0.015em] text-[#6E6E73] sm:text-2xl">
                  {content.hero.headline}
                </p>

                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#86868B] sm:text-sm">
                  <MapPinIcon className="h-3.5 w-3.5 text-[#0071E3]" />
                  <span>{content.hero.location}</span>
                </div>

                {/* Classic Apple Dual Pill CTAs */}
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0077ED]"
                  >
                    {content.hero.ctaPrimary}
                  </a>

                  <a
                    href={PROFILE_CONSTANTS.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#0071E3] px-6 py-2.5 text-sm font-medium text-[#0066CC] transition-colors hover:bg-[#0071E3]/[0.06]"
                  >
                    <span>{content.hero.ctaSecondary}</span>
                    <ChevronRightIcon className="h-4 w-4" />
                  </a>

                  <a
                    href={PROFILE_CONSTANTS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.15] bg-white px-5 py-2.5 text-sm font-medium text-[#1D1D1F] transition-colors hover:border-black/30 hover:bg-[#FBFBFD]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>{content.hero.ctaGithub}</span>
                    <ChevronRightIcon className="h-3.5 w-3.5 text-[#6E6E73]" />
                  </a>
                </div>
              </div>

              {/* Apple Bento Highlight Strip */}
              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {content.hero.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[24px] bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.04] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <p className="text-[11px] font-semibold tracking-wider text-[#86868B] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-base font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 01 · ABOUT SECTION — Crisp White Apple Band */}
          <section
            id="about"
            className="scroll-mt-14 bg-[#FFFFFF] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
              <div className="text-center">
                <p className="font-mono text-xs font-medium tracking-widest text-[#0071E3]">
                  {content.about.index}
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl">
                  {content.about.title}
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-base text-[#6E6E73] sm:text-xl">
                  {content.about.subtitle}
                </p>
              </div>

              <div className="mx-auto mt-10 max-w-3xl">
                {/* Bio Bento Card */}
                <div className="flex flex-col justify-between rounded-[28px] bg-[#F5F5F7] p-7 ring-1 ring-black/[0.05] sm:p-10">
                  <div className="space-y-4">
                    {content.about.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-base leading-relaxed text-[#1D1D1F]/85 sm:text-[17px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-black/[0.08] pt-6">
                    <p className="text-[11px] font-semibold tracking-wider text-[#86868B] uppercase">
                      {content.about.focusTitle}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {content.about.focusItems.map((focus) => (
                        <span
                          key={focus}
                          className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-[#1D1D1F] shadow-2xs ring-1 ring-black/[0.06]"
                        >
                          {focus}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 02 · PROJECTS SECTION — Iconic Apple "Pro" Obsidian Black Band */}
          <section
            id="projects"
            className="scroll-mt-14 bg-[#000000] py-16 text-[#F5F5F7] sm:py-24"
          >
            <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
              <div className="text-center">
                <p className="font-mono text-xs font-medium tracking-widest text-[#2997FF]">
                  {content.projects.index}
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl">
                  {content.projects.title}
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-base text-[#A1A1A6] sm:text-xl">
                  {content.projects.subtitle}
                </p>
                <p className="mt-2 text-xs text-[#86868B]">
                  {content.projects.zoomHint}
                </p>
              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {content.projects.items.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col overflow-hidden rounded-[28px] bg-[#161617] ring-1 ring-white/[0.1] transition-all duration-300 hover:-translate-y-1 hover:ring-white/[0.2]"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`${project.title} — ${content.projects.zoomHint}`}
                      className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#1D1D1F] text-left focus:outline-none"
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-[11px] font-medium tracking-wide text-[#2997FF]">
                          {project.category}
                        </p>
                        <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1A6]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-white/[0.07] px-2.5 py-0.5 text-[11px] text-[#D2D2D7]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="border-t border-white/[0.08] pt-4">
                          {project.url ? (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm font-medium text-[#2997FF] hover:underline"
                            >
                              <span>{content.projects.visitLive}</span>
                              <ChevronRightIcon className="h-4 w-4" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-1 text-sm font-medium text-[#2997FF] hover:underline"
                            >
                              <span>{content.projects.previewOnly}</span>
                              <ChevronRightIcon className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 03 · EXPERIENCE SECTION — Crisp White Apple Band */}
          <section
            id="experience"
            className="scroll-mt-14 bg-[#FFFFFF] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
              <div className="flex flex-col items-center text-center">
                <p className="font-mono text-xs font-medium tracking-widest text-[#0071E3]">
                  {content.experience.index}
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl">
                  {content.experience.title}
                </h2>
                <p className="mt-3 max-w-2xl text-base text-[#6E6E73] sm:text-xl">
                  {content.experience.subtitle}
                </p>

                {/* Apple Segmented Control */}
                <div
                  className="mt-8 inline-flex rounded-full bg-[#F5F5F7] p-1 text-xs ring-1 ring-black/[0.06]"
                  role="tablist"
                  aria-label="Filter experience"
                >
                  {(
                    [
                      ["all", content.experience.filters.all],
                      ["engineering", content.experience.filters.engineering],
                      ["organization", content.experience.filters.organization],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={filter === key}
                      onClick={() => setFilter(key)}
                      className={`rounded-full px-4 py-1.5 font-medium transition-all ${
                        filter === key
                          ? "bg-white text-[#1D1D1F] shadow-xs"
                          : "text-[#6E6E73] hover:text-[#1D1D1F]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 space-y-5">
                {filteredExperience.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-[28px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04] transition-all duration-300 hover:bg-[#EFEFF2] sm:p-8"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                            {item.role}
                          </h3>
                          {item.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0071E3]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#0071E3]" />
                              {content.experience.currentBadge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-medium text-[#0066CC]">
                          {item.company}
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="text-xs font-medium text-[#1D1D1F]/80">
                          {item.period}
                        </p>
                        <p className="mt-0.5 text-xs text-[#86868B]">
                          {item.location}
                        </p>
                      </div>
                    </div>

                    {item.summary && (
                      <p className="mt-4 text-sm leading-relaxed text-[#424245]">
                        {item.summary}
                      </p>
                    )}

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((point, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#515154]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071E3]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2 pt-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#1D1D1F]/80 ring-1 ring-black/[0.06]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 04 · EDUCATION & CERTIFICATIONS — Apple Light Gray Band */}
          <section
            id="education"
            className="scroll-mt-14 bg-[#F5F5F7] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
              <div className="text-center">
                <p className="font-mono text-xs font-medium tracking-widest text-[#0071E3]">
                  {content.education.index}
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl">
                  {content.education.title}
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-base text-[#6E6E73] sm:text-xl">
                  {content.education.subtitle}
                </p>
              </div>

              <div className="mt-12 grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <p className="text-[11px] font-semibold tracking-wider text-[#86868B] uppercase">
                    {content.education.eduHeading}
                  </p>
                  {content.education.items.map((edu) => (
                    <div
                      key={edu.institution}
                      className="rounded-[28px] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.04]"
                    >
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                        <h3 className="text-lg font-semibold tracking-tight text-[#1D1D1F]">
                          {edu.institution}
                        </h3>
                        <span className="text-xs font-semibold text-[#0071E3]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-[#424245]">
                        {edu.field}
                      </p>
                      {edu.note && (
                        <p className="mt-2.5 text-xs leading-relaxed text-[#6E6E73]">
                          {edu.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <p className="text-[11px] font-semibold tracking-wider text-[#86868B] uppercase">
                    {content.education.certHeading}
                  </p>
                  <div className="rounded-[28px] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.04]">
                    <div className="space-y-5">
                      {content.education.certifications.map((cert, idx) => (
                        <div
                          key={cert.title}
                          className={
                            idx > 0 ? "border-t border-black/[0.08] pt-5" : ""
                          }
                        >
                          <span className="inline-block rounded-full bg-[#F5F5F7] px-3 py-0.5 text-[11px] font-medium text-[#6E6E73]">
                            {cert.issuer}
                          </span>
                          <h3 className="mt-2 text-sm font-semibold leading-relaxed text-[#1D1D1F]">
                            {cert.title}
                          </h3>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 05 · SKILLS & LANGUAGES — Crisp White Apple Band */}
          <section
            id="skills"
            className="scroll-mt-14 bg-[#FFFFFF] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
              <div className="text-center">
                <p className="font-mono text-xs font-medium tracking-widest text-[#0071E3]">
                  {content.skills.index}
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl">
                  {content.skills.title}
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-base text-[#6E6E73] sm:text-xl">
                  {content.skills.subtitle}
                </p>
              </div>

              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {content.skills.groups.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-[28px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04]"
                  >
                    <h3 className="text-lg font-semibold tracking-tight text-[#1D1D1F]">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">
                      {group.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#1D1D1F]/85 ring-1 ring-black/[0.05]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[28px] bg-[#F5F5F7] p-6 ring-1 ring-black/[0.04] sm:p-8">
                <div className="flex items-center gap-2">
                  <GlobeIcon className="h-4 w-4 text-[#0071E3]" />
                  <h3 className="text-sm font-semibold text-[#1D1D1F]">
                    {content.skills.languagesTitle}
                  </h3>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-3">
                  {content.skills.languages.map((lang) => (
                    <div key={lang.name}>
                      <div className="flex items-baseline justify-between">
                        <span className="text-sm font-semibold text-[#1D1D1F]">
                          {lang.name}
                        </span>
                        <span className="text-xs text-[#6E6E73]">
                          {lang.level}
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#0071E3] to-[#5E5CE6]"
                          style={{ width: `${lang.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 06 · CONTACT SECTION — Apple Light Gray Band */}
          <section
            id="contact"
            className="scroll-mt-14 bg-[#F5F5F7] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
              <div className="rounded-[32px] bg-white p-7 shadow-[0_8px_36px_rgba(0,0,0,0.05)] ring-1 ring-black/[0.05] sm:p-12">
                <div className="mx-auto max-w-2xl text-center">
                  <p className="font-mono text-xs font-medium tracking-widest text-[#0071E3]">
                    {content.contact.index}
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl">
                    {content.contact.title}
                  </h2>
                  <p className="mt-3 text-base font-medium text-[#424245] sm:text-lg">
                    {content.contact.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                    {content.contact.description}
                  </p>
                </div>

                <div className="mt-9 grid gap-4 md:grid-cols-3">
                  <div className="flex flex-col justify-between rounded-[24px] bg-[#F5F5F7] p-6">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-[#86868B] uppercase">
                        {content.contact.emailLabel}
                      </p>
                      <a
                        href={`mailto:${PROFILE_CONSTANTS.email}`}
                        className="mt-2 inline-flex items-center gap-1.5 break-all text-sm font-semibold text-[#1D1D1F] hover:text-[#0071E3] sm:text-base"
                      >
                        <MailIcon className="h-4 w-4 shrink-0 text-[#0071E3]" />
                        <span>{PROFILE_CONSTANTS.email}</span>
                      </a>
                    </div>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0077ED]"
                      >
                        {copiedEmail ? (
                          <>
                            <CheckIcon className="h-3.5 w-3.5" />
                            {content.contact.copiedFeedback}
                          </>
                        ) : (
                          <>
                            <CopyIcon className="h-3.5 w-3.5" />
                            {content.contact.copyButton}
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-[24px] bg-[#F5F5F7] p-6">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-[#86868B] uppercase">
                        {content.contact.linkedinLabel}
                      </p>
                      <p className="mt-2 break-all text-sm font-semibold text-[#1D1D1F] sm:text-base">
                        /in/hilmy-abiyyu-103388365
                      </p>
                    </div>

                    <div className="mt-5">
                      <a
                        href={PROFILE_CONSTANTS.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#333336]"
                      >
                        <span>{content.contact.linkedinCta}</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-[24px] bg-[#F5F5F7] p-6">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-[#86868B] uppercase">
                        {content.contact.githubLabel}
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D1D1F] sm:text-base">
                        <GitHubIcon className="h-4 w-4 shrink-0 text-[#1D1D1F]" />
                        <span>github.com/Hilmy20</span>
                      </p>
                    </div>

                    <div className="mt-5">
                      <a
                        href={PROFILE_CONSTANTS.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.15] bg-white px-5 py-2 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-black/30 hover:bg-[#FBFBFD]"
                      >
                        <span>{content.contact.githubCta}</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Apple-style Compact Footer */}
        <footer className="border-t border-black/[0.08] bg-[#F5F5F7] py-7">
          <div className="mx-auto flex max-w-[1024px] flex-col items-center justify-between gap-4 px-5 text-xs text-[#6E6E73] sm:flex-row sm:px-6">
            <p>
              Copyright © 2026 {PROFILE_CONSTANTS.name}. {content.footer.note}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <span>{content.footer.builtWith}</span>
              <button
                type="button"
                onClick={handleReplayDragon}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-3 py-1 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-black/20"
              >
                <DragonEmblemIcon className="h-3.5 w-3.5 text-[#0071E3]" />
                {content.footer.replayIntro}
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Apple Dark Modal for Project Lightbox */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-[28px] bg-[#161617] text-[#F5F5F7] shadow-[0_24px_70px_rgba(0,0,0,0.5)] ring-1 ring-white/15"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-6">
              <div>
                <p className="text-[11px] font-medium text-[#2997FF]">
                  {selectedProject.category}
                </p>
                <h3 className="text-sm font-semibold text-[#F5F5F7] sm:text-base">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#0071E3] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0077ED]"
                  >
                    <span>{content.projects.visitLive}</span>
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:bg-white/15"
                >
                  {content.projects.closePreview}
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#000000]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
