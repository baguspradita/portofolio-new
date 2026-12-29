"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import LanguageToggle from "@/components/LanguageToggle";
import ThemeToggle from "@/components/ThemeToggle";
import {
  EditorialProgressBar,
  HairlineSpinner,
} from "@/components/ui/LoadingIndicator";
import {
  DEFAULT_LOCALE,
  SITE_URL,
  localizePath,
  normalizeLocale,
} from "@/lib/i18n/config";
import {
  getPublishedProjects,
  resolveDemoLink,
  resolveRepoLinks,
} from "@/lib/projects";
import {
  CONTROL_CHAR_PATTERN,
  cn,
  formatTemplate,
  getSafeHttpUrl,
  getSafeMediaUrl,
  isVideoMediaUrl,
} from "@/lib/utils";
import { ArrowLeft, Printer } from "lucide-react";

const CURATED_PROJECT_SLUGS = [
  "simagang-sleman",
  "e-retribusi-diskominfo-sleman",
  "e-stunting-diskominfo-sleman",
  "muhi-library",
];
const MAX_CURATED_PROJECTS = 4;
const MAX_HIGHLIGHTS_PER_PROJECT = 3;
const PRINT_IMAGE_WAIT_TIMEOUT_MS = 4000;
const PRINT_COOLDOWN_MS = 250;
const BASIC_EMAIL_PATTERN = /^[^\s@<>?]+@[^\s@<>?]+\.[^\s@<>?]+$/;
const PORTFOLIO_ROUTE_PATTERN =
  /^\/(?:$|projects(?:\/|$)|experience(?:\/|$)|contact(?:\/|$)|portfolio-pdf(?:\/|$))/i;
const DOCUMENT_LINK_CLASS =
  "inline-flex items-center min-h-[44px] lg:min-h-0 print:min-h-0 py-1 lg:py-0 print:py-0 max-w-full min-w-0 [overflow-wrap:anywhere] text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-xs";
const PRESET_BUTTON_BASE_CLASS =
  "min-h-[44px] lg:min-h-9 px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px]";
const PRESET_BUTTON_ACTIVE_CLASS =
  "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-[color-mix(in_oklab,var(--primary),black_18%)] dark:hover:bg-primary/90 dark:active:bg-[color-mix(in_oklab,var(--primary),white_15%)] focus-visible:outline-primary-foreground";
const PRESET_BUTTON_INACTIVE_CLASS =
  "bg-white text-zinc-700 hover:bg-zinc-50 active:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:active:bg-zinc-600 focus-visible:outline-ring";

function toAbsolutePortfolioUrl(path = "", locale = DEFAULT_LOCALE) {
  const activeLocale = normalizeLocale(locale);
  const rootUrl = activeLocale === "en" ? `${SITE_URL}/en/` : SITE_URL;

  if (typeof path !== "string") {
    return rootUrl;
  }

  const trimmed = path.trim();
  if (!trimmed || trimmed === "/") {
    return rootUrl;
  }

  const safeExternal = getSafeHttpUrl(trimmed);
  if (safeExternal) {
    return safeExternal;
  }

  const safeRelative = getSafeMediaUrl(trimmed);
  if (safeRelative && safeRelative.startsWith("/")) {
    const pathWithoutQuery = safeRelative.split(/[?#]/)[0];
    const hasFileExtension = /\.[a-z0-9]+$/i.test(pathWithoutQuery);
    if (!hasFileExtension && PORTFOLIO_ROUTE_PATTERN.test(pathWithoutQuery)) {
      const hadTrailingSlash = pathWithoutQuery.endsWith("/");
      const localized = localizePath(safeRelative, activeLocale);
      const match = localized.match(/^([^?#]*)(.*)$/);
      const localizedPathname = match ? match[1] : localized;
      const suffix = match ? match[2] : "";
      if (localizedPathname === "/") {
        return rootUrl;
      }
      const finalPath =
        hadTrailingSlash && !localizedPathname.endsWith("/")
          ? `${localizedPathname}/`
          : localizedPathname;
      return `${SITE_URL}${finalPath}${suffix}`;
    }
    return `${SITE_URL}${safeRelative}`;
  }

  return rootUrl;
}

function formatDisplayUrl(url) {
  if (typeof url !== "string") {
    return "";
  }
  return url
    .trim()
    .replace(/^https?:\/\/(www\.)?/i, "")
    .replace(/\.git$/i, "")
    .replace(/\/+$/, "");
}

function getSafeEmail(profile) {
  if (typeof profile?.contact_email !== "string") {
    return "";
  }
  const trimmed = profile.contact_email.trim();
  if (
    !trimmed ||
    CONTROL_CHAR_PATTERN.test(trimmed) ||
    !BASIC_EMAIL_PATTERN.test(trimmed)
  ) {
    return "";
  }
  return trimmed;
}

function selectProjectsByPreset(publishedProjects, preset) {
  if (preset === "all") {
    return publishedProjects;
  }

  const projectsBySlug = new Map();
  for (const project of publishedProjects) {
    if (typeof project?.slug === "string" && project.slug.trim()) {
      projectsBySlug.set(project.slug.trim().toLowerCase(), project);
    }
  }

  const selected = [];
  const selectedSlugs = new Set();

  for (const slug of CURATED_PROJECT_SLUGS) {
    const match = projectsBySlug.get(slug);
    if (match) {
      selected.push(match);
      selectedSlugs.add(slug);
    }
  }

  if (selected.length < MAX_CURATED_PROJECTS) {
    for (const project of publishedProjects) {
      if (selected.length >= MAX_CURATED_PROJECTS) {
        break;
      }
      const slug =
        typeof project?.slug === "string" ? project.slug.trim().toLowerCase() : "";
      if (slug && selectedSlugs.has(slug)) {
        continue;
      }
      selected.push(project);
      if (slug) {
        selectedSlugs.add(slug);
      }
    }
  }

  return selected;
}

function getSafeSocialItems(socialLinks, profileFallback) {
  const list = Array.isArray(socialLinks) ? socialLinks : [];
  return list
    .map((item) => {
      const safeUrl = getSafeHttpUrl(item?.url);
      if (!safeUrl) {
        return null;
      }
      return {
        label: item?.label || profileFallback,
        href: safeUrl,
        display: formatDisplayUrl(safeUrl),
      };
    })
    .filter(Boolean);
}

function waitForPendingImages(images, timeoutMs) {
  if (images.length === 0) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let settled = false;
    let remaining = images.length;
    const cleanups = [];

    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      for (const cleanup of cleanups) {
        cleanup();
      }
      resolve();
    };

    const timeoutId = setTimeout(finish, timeoutMs);

    for (const img of images) {
      if (img.complete) {
        remaining -= 1;
        continue;
      }

      const handleDone = () => {
        cleanup();
        remaining -= 1;
        if (remaining <= 0) {
          finish();
        }
      };

      const cleanup = () => {
        img.removeEventListener("load", handleDone);
        img.removeEventListener("error", handleDone);
      };

      img.addEventListener("load", handleDone, { once: true });
      img.addEventListener("error", handleDone, { once: true });
      cleanups.push(cleanup);
    }

    if (remaining <= 0) {
      finish();
    }
  });
}

function PrintThumbnail({ mediaUrl, alt, loadingText, errorText }) {
  const [status, setStatus] = useState("loading");
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete) return;

    const timer = setTimeout(() => {
      const currentImg = imgRef.current;
      if (!currentImg || !currentImg.complete) return;
      setStatus(currentImg.naturalWidth > 0 ? "loaded" : "error");
    }, 0);

    return () => clearTimeout(timer);
  }, [mediaUrl]);

  return (
    <div className="w-40 sm:w-44 print:w-44 aspect-[16/10] shrink-0 rounded border border-zinc-200 bg-zinc-50 overflow-hidden relative">
      {status !== "error" && (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "print:hidden absolute inset-0 z-10 flex items-center justify-center bg-zinc-50 transition-opacity duration-300 ease-out motion-reduce:transition-none",
            status === "loading"
              ? "opacity-100"
              : "opacity-0 pointer-events-none"
          )}
        >
          <EditorialProgressBar
            active={status === "loading"}
            className="w-16"
            barClassName="bg-primary"
            trackClassName="bg-primary/15"
          />
          <span className="sr-only">
            {status === "loading" ? loadingText : ""}
          </span>
        </div>
      )}

      {status === "error" ? (
        <div className="print:hidden absolute inset-0 flex items-center justify-center bg-zinc-50 p-2 text-center">
          <span className="text-xs font-medium leading-snug text-zinc-600">
            {errorText}
          </span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={mediaUrl}
          alt={alt}
          width={640}
          height={400}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={cn(
            "h-full w-full object-cover object-top transition-opacity duration-300 ease-out motion-reduce:transition-none print:transition-none print:opacity-100",
            status === "loaded" ? "opacity-100" : "opacity-0"
          )}
        />
      )}
    </div>
  );
}

function PrintSectionHeading({ index, title, countLabel, rightSlot }) {
  return (
    <div className="print-keep-with-next break-after-avoid flex flex-wrap items-baseline justify-between gap-2">
      <div className="flex items-baseline gap-2 min-w-0">
        <span className="font-mono text-xs print:text-[10.5px] font-semibold text-primary shrink-0">
          {index}
        </span>
        <h2 className="text-lg print:text-[13.5px] font-bold tracking-tight text-zinc-900">
          {title}
        </h2>
        {countLabel && (
          <span className="font-sans text-xs print:text-[10px] text-zinc-600">
            {countLabel}
          </span>
        )}
      </div>
      {rightSlot && <div className="min-w-0 max-w-full">{rightSlot}</div>}
    </div>
  );
}

function ProjectPrintCard({
  project,
  indexLabel,
  includeScreenshots,
  locale,
  pdfUi,
  fallbackLabels,
  fallbackCodeLabel,
}) {
  const slug = typeof project?.slug === "string" ? project.slug.trim() : "";
  const caseStudyUrl = slug
    ? toAbsolutePortfolioUrl(`/projects/${slug}/`, locale)
    : null;
  const projectType =
    typeof project?.project_type === "string" ? project.project_type.trim() : "";
  const role = typeof project?.role === "string" ? project.role.trim() : "";
  const metaLine = [indexLabel, projectType, role].filter(Boolean).join(" · ");
  const problem =
    typeof project?.problem === "string" ? project.problem.trim() : "";
  const solution =
    typeof project?.solution === "string" ? project.solution.trim() : "";
  const description =
    typeof project?.description === "string" ? project.description.trim() : "";
  const highlights = Array.isArray(project?.highlights)
    ? project.highlights.slice(0, MAX_HIGHLIGHTS_PER_PROJECT)
    : [];
  const techStack = Array.isArray(project?.tech_stack) ? project.tech_stack : [];
  const repoLinks = resolveRepoLinks(project, fallbackLabels ?? locale);
  const demoLink = resolveDemoLink(project, fallbackLabels ?? locale);
  const mediaUrl = getSafeMediaUrl(project?.media_url);
  const showThumbnail = Boolean(
    includeScreenshots && mediaUrl && !isVideoMediaUrl(mediaUrl)
  );

  return (
    <article className="border border-zinc-200 rounded-md p-4 print:p-3.5 break-inside-avoid print-avoid-break">
      <header className="flex flex-col sm:flex-row print:flex-row sm:items-start print:items-start sm:justify-between print:justify-between gap-1.5 sm:gap-3 print:gap-3 pb-2 print:pb-1.5 border-b border-zinc-200/80">
        <div className="min-w-0">
          <p className="font-mono text-xs print:text-[10px] font-medium text-primary">
            {metaLine}
          </p>
          <h3 className="text-base print:text-[12.5px] font-semibold leading-snug text-zinc-900 mt-0.5">
            {project?.title}
          </h3>
        </div>
        {caseStudyUrl && (
          <a
            href={caseStudyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${DOCUMENT_LINK_CLASS} self-start sm:self-auto print:self-auto font-sans text-xs print:text-[10px] font-medium whitespace-nowrap shrink-0`}
          >
            {pdfUi.openCaseStudy}
          </a>
        )}
      </header>

      <div
        className={
          showThumbnail
            ? "mt-2.5 print:mt-2 flex flex-col sm:flex-row print:flex-row gap-3 items-start"
            : "mt-2.5 print:mt-2"
        }
      >
        {showThumbnail && (
          <PrintThumbnail
            key={mediaUrl}
            mediaUrl={mediaUrl}
            alt={formatTemplate(pdfUi.screenshotAltTemplate, {
              title: project?.title ?? pdfUi.screenshotFallbackTitle,
            })}
            loadingText={pdfUi.screenshotLoading}
            errorText={pdfUi.screenshotError}
          />
        )}
        <div className="min-w-0 flex-1 space-y-1.5 print:space-y-1 text-xs sm:text-sm print:text-[10.5px] leading-relaxed print:leading-[1.42] text-zinc-700">
          {problem && (
            <p>
              <strong className="font-sans font-semibold text-zinc-900">
                {pdfUi.problemLabel}
              </strong>{" "}
              {problem}
            </p>
          )}
          {solution && (
            <p>
              <strong className="font-sans font-semibold text-zinc-900">
                {pdfUi.solutionLabel}
              </strong>{" "}
              {solution}
            </p>
          )}
          {!problem && !solution && description && <p>{description}</p>}
        </div>
      </div>

      {highlights.length > 0 && (
        <ul className="mt-2 print:mt-1.5 space-y-1 print:space-y-0.5 text-sm sm:text-[0.8125rem] print:text-[10px] leading-relaxed print:leading-[1.38] text-zinc-700 list-disc pl-4 marker:text-primary">
          {highlights.map((item, idx) => (
            <li key={`${idx}-${item}`}>{item}</li>
          ))}
        </ul>
      )}

      {(techStack.length > 0 || repoLinks.length > 0 || demoLink) && (
        <footer className="mt-2.5 print:mt-2 pt-2 print:pt-1.5 border-t border-zinc-200/80 flex flex-col gap-1.5 print:gap-1">
          {techStack.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {techStack.map((tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  className="px-2 py-1 print:px-1.5 print:py-0.5 rounded-[3px] border border-zinc-200 bg-zinc-50 font-mono text-xs print:text-[9.5px] text-zinc-800 leading-none"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
          {(repoLinks.length > 0 || demoLink) && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-y-0.5 print:gap-y-0.5 font-sans text-xs print:text-[9.5px]">
              {repoLinks.map((repo) => {
                const isDefaultCodeLabel =
                  !repo.label ||
                  repo.label === fallbackCodeLabel ||
                  repo.label === "Code" ||
                  repo.label === "Kode";
                const labelPrefix = isDefaultCodeLabel
                  ? pdfUi.githubPrefix
                  : `${pdfUi.githubPrefix} (${repo.label})`;
                return (
                  <a
                    key={`${repo.label}-${repo.url}`}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={DOCUMENT_LINK_CLASS}
                  >
                    <span>
                      {labelPrefix}: {formatDisplayUrl(repo.url)}
                    </span>
                  </a>
                );
              })}
              {demoLink && (
                <a
                  href={demoLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={DOCUMENT_LINK_CLASS}
                >
                  <span>
                    {demoLink.label}: {formatDisplayUrl(demoLink.url)}
                  </span>
                </a>
              )}
            </div>
          )}
        </footer>
      )}
    </article>
  );
}

export default function PortfolioPrintView({
  profile,
  skillCategories,
  projects,
  workExperiences,
  educationHistory,
  awardsAndCertifications,
  socialLinks,
  locale = DEFAULT_LOCALE,
  ui,
  langToggleUi,
  themeToggleUi,
  fallbackLabels,
}) {
  const [preset, setPreset] = useState("curated");
  const [includeScreenshots, setIncludeScreenshots] = useState(true);
  const [isPreparingPrint, setIsPreparingPrint] = useState(false);
  const isPrintingRef = useRef(false);
  const isMountedRef = useRef(true);
  const sheetMainRef = useRef(null);
  const printCooldownTimerRef = useRef(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (printCooldownTimerRef.current) {
        clearTimeout(printCooldownTimerRef.current);
        printCooldownTimerRef.current = null;
      }
    };
  }, []);

  const activeLocale = normalizeLocale(locale);
  const pdfUi = ui ?? {};
  const printSettings = pdfUi.printSettings ?? {};
  const sectionsUi = pdfUi.sections ?? {};
  const fallbackCodeLabel =
    fallbackLabels?.code ?? (activeLocale === "id" ? "Kode" : "Code");

  const activeProfile = profile ?? {};
  const fullName = activeProfile?.full_name || "";
  const roleTitle = activeProfile?.role_title || "";
  const location = activeProfile?.location || "";
  const isAvailable = Boolean(activeProfile?.is_available);
  const availabilityText =
    activeProfile?.availability_text || pdfUi.defaultAvailability || "";
  const aboutBio1 = activeProfile?.about_bio_1 || "";
  const contactEmail = getSafeEmail(activeProfile);
  const safeSocialItems = getSafeSocialItems(socialLinks, pdfUi.profileFallback);

  const rawCategories = Array.isArray(skillCategories) ? skillCategories : [];
  const categoriesList = [...rawCategories].sort(
    (a, b) => (a?.sort_order ?? 0) - (b?.sort_order ?? 0)
  );
  const publishedProjects = getPublishedProjects(projects);
  const visibleProjects = selectProjectsByPreset(publishedProjects, preset);
  const workList = Array.isArray(workExperiences) ? workExperiences : [];
  const educationList = Array.isArray(educationHistory)
    ? educationHistory
    : [];
  const certList = Array.isArray(awardsAndCertifications)
    ? awardsAndCertifications
    : [];

  const homePath = localizePath("/", activeLocale);
  const portfolioHomeUrl = toAbsolutePortfolioUrl("/", activeLocale);
  const portfolioDisplayHost = formatDisplayUrl(portfolioHomeUrl);
  const catalogUrl = toAbsolutePortfolioUrl("/projects/", activeLocale);

  const handlePrint = async () => {
    if (isPrintingRef.current) return;
    isPrintingRef.current = true;

    try {
      const pendingImages = sheetMainRef.current
        ? Array.from(sheetMainRef.current.querySelectorAll("img")).filter(
            (img) =>
              !img.complete && window.getComputedStyle(img).display !== "none"
          )
        : [];

      if (pendingImages.length > 0) {
        setIsPreparingPrint(true);
        await waitForPendingImages(pendingImages, PRINT_IMAGE_WAIT_TIMEOUT_MS);
      }

      if (!isMountedRef.current) return;
      window.print();
    } finally {
      if (isMountedRef.current) {
        setIsPreparingPrint(false);
      }
      if (printCooldownTimerRef.current) {
        clearTimeout(printCooldownTimerRef.current);
      }
      printCooldownTimerRef.current = setTimeout(() => {
        printCooldownTimerRef.current = null;
        isPrintingRef.current = false;
      }, PRINT_COOLDOWN_MS);
    }
  };

  return (
    <div className="portfolio-print-root min-h-screen bg-zinc-100 dark:bg-zinc-950 print:min-h-0 print:bg-white">
      <header className="md:sticky md:top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/95 dark:text-zinc-100 print:hidden">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-2.5 sm:py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <nav aria-label={pdfUi.breadcrumbAriaLabel} className="shrink-0">
                <Link
                  href={homePath}
                  className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-9 px-2.5 py-1.5 rounded-md border border-zinc-500 bg-white text-xs font-medium text-zinc-800 hover:bg-zinc-50 hover:text-primary active:bg-zinc-100 dark:border-zinc-400 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700 dark:hover:text-zinc-100 dark:active:bg-zinc-600 dark:active:text-zinc-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{pdfUi.backToPortfolio}</span>
                </Link>
              </nav>
              <span className="text-sm font-semibold tracking-tight truncate">
                {pdfUi.toolbarTitle}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <LanguageToggle
                locale={activeLocale}
                variant="pdf"
                ui={langToggleUi}
              />

              <ThemeToggle
                locale={activeLocale}
                ui={themeToggleUi}
                className="min-h-[44px] min-w-[44px] lg:min-h-9 lg:min-w-9 border border-zinc-500 dark:border-zinc-500 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />

              <div
                role="group"
                aria-label={pdfUi.presetGroupAriaLabel}
                className="inline-flex rounded-md border border-zinc-500 dark:border-zinc-400 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setPreset("curated")}
                  aria-pressed={preset === "curated"}
                  className={`${PRESET_BUTTON_BASE_CLASS} ${
                    preset === "curated"
                      ? PRESET_BUTTON_ACTIVE_CLASS
                      : PRESET_BUTTON_INACTIVE_CLASS
                  }`}
                >
                  {pdfUi.presetCurated}
                </button>
                <button
                  type="button"
                  onClick={() => setPreset("all")}
                  aria-pressed={preset === "all"}
                  className={`${PRESET_BUTTON_BASE_CLASS} border-l border-zinc-500 dark:border-zinc-400 ${
                    preset === "all"
                      ? PRESET_BUTTON_ACTIVE_CLASS
                      : PRESET_BUTTON_INACTIVE_CLASS
                  }`}
                >
                  {formatTemplate(pdfUi.presetAllTemplate, {
                    count: publishedProjects.length,
                  })}
                </button>
              </div>

              <label className="inline-flex items-center gap-2 min-h-[44px] lg:min-h-9 px-3 py-1.5 rounded-md border border-zinc-500 bg-white text-xs font-medium text-zinc-800 cursor-pointer hover:bg-zinc-100 active:bg-zinc-200 dark:border-zinc-400 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700 dark:active:bg-zinc-600 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring select-none">
                <input
                  type="checkbox"
                  checked={includeScreenshots}
                  onChange={(event) =>
                    setIncludeScreenshots(event.target.checked)
                  }
                  className="h-4 w-4 accent-primary rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                />
                <span>{pdfUi.includeScreenshots}</span>
              </label>

              <button
                type="button"
                onClick={handlePrint}
                disabled={isPreparingPrint}
                aria-busy={isPreparingPrint}
                className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-9 px-3.5 py-1.5 rounded-md bg-primary hover:bg-primary/90 active:bg-[color-mix(in_oklab,var(--primary),black_18%)] dark:hover:bg-primary/90 dark:active:bg-[color-mix(in_oklab,var(--primary),white_15%)] disabled:opacity-70 disabled:hover:bg-primary dark:disabled:hover:bg-primary disabled:cursor-not-allowed text-primary-foreground text-xs font-semibold transition-[background-color,color,opacity] duration-200 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {isPreparingPrint ? (
                  <HairlineSpinner
                    className="h-3.5 w-3.5 shrink-0"
                    active={isPreparingPrint}
                  />
                ) : (
                  <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {isPreparingPrint ? pdfUi.preparingPrint : pdfUi.printButton}
                </span>
              </button>
            </div>
          </div>

          <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-300 leading-snug">
            {printSettings.destinationLabel}{" "}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              {printSettings.destinationValue}
            </strong>{" "}
            · {printSettings.paperLabel}{" "}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              {printSettings.paperValue}
            </strong>{" "}
            · {printSettings.marginsLabel}{" "}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              {printSettings.marginsDefault}
            </strong>{" "}
            {printSettings.orLabel}{" "}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              {printSettings.marginsNone}
            </strong>{" "}
            ·{" "}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              {printSettings.backgroundGraphics}
            </strong>{" "}
            {printSettings.enabledSuffix}
          </p>
        </div>
      </header>

      <div className="py-6 px-3 sm:px-6 print:p-0 print:m-0">
        <div className="portfolio-print-sheet mx-auto max-w-[210mm] bg-white text-zinc-900 border border-zinc-300 shadow-sm px-5 py-6 sm:px-8 sm:py-8 md:px-[13mm] md:py-[11mm] print:max-w-none print:w-full print:border-0 print:shadow-none print:p-0">
          <main id="main-content" ref={sheetMainRef}>
            <section className="pb-4 border-b border-zinc-200 break-inside-avoid print-avoid-break">
              <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_300px] print:grid-cols-12 gap-4 items-start">
                <div className="print:col-span-7 min-w-0 space-y-1.5">
                  <h1 className="text-2xl sm:text-[1.625rem] print:text-[22px] font-bold tracking-tight leading-tight text-zinc-900">
                    {fullName}
                  </h1>
                  <p className="text-sm sm:text-base print:text-[12.5px] font-semibold text-primary">
                    {roleTitle}
                  </p>
                  <p className="font-sans text-xs print:text-[10px] text-zinc-600 flex flex-col items-start gap-0.5 print:flex-row print:items-center print:gap-x-2">
                    {location && <span>{location}</span>}
                    {location && availabilityText && (
                      <span aria-hidden="true" className="hidden print:inline">
                        ·
                      </span>
                    )}
                    {availabilityText && (
                      <span className="inline-flex items-center gap-1.5 text-zinc-800">
                        <span
                          className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                            isAvailable ? "bg-emerald-600" : "bg-zinc-500"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{availabilityText}</span>
                      </span>
                    )}
                  </p>
                </div>

                <div className="print:col-span-5 min-w-0 border-l-2 border-primary pl-3.5">
                  <dl className="space-y-1 sm:space-y-1.5 print:space-y-1.5 text-xs print:text-[10.5px]">
                    <div className="grid grid-cols-[64px_1fr] print:grid-cols-[56px_1fr] gap-2 items-baseline">
                      <dt className="font-sans text-xs print:text-[9.5px] font-medium text-zinc-600">
                        {pdfUi.portfolioLabel}
                      </dt>
                      <dd className="min-w-0">
                        <a
                          href={portfolioHomeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${DOCUMENT_LINK_CLASS} font-sans text-xs print:text-[10px] font-medium`}
                        >
                          {portfolioDisplayHost}
                        </a>
                      </dd>
                    </div>
                    {safeSocialItems.map((social) => (
                      <div
                        key={`${social.label}-${social.href}`}
                        className="grid grid-cols-[64px_1fr] print:grid-cols-[56px_1fr] gap-2 items-baseline"
                      >
                        <dt className="font-sans text-xs print:text-[9.5px] font-medium text-zinc-600">
                          {social.label}
                        </dt>
                        <dd className="min-w-0">
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${DOCUMENT_LINK_CLASS} font-sans text-xs print:text-[10px] font-medium`}
                          >
                            {social.display}
                          </a>
                        </dd>
                      </div>
                    ))}
                    {contactEmail && (
                      <div className="grid grid-cols-[64px_1fr] print:grid-cols-[56px_1fr] gap-2 items-baseline">
                        <dt className="font-sans text-xs print:text-[9.5px] font-medium text-zinc-600">
                          {pdfUi.emailLabel}
                        </dt>
                        <dd className="min-w-0">
                          <a
                            href={`mailto:${contactEmail}`}
                            className={`${DOCUMENT_LINK_CLASS} font-sans text-xs print:text-[10px] font-medium`}
                          >
                            {contactEmail}
                          </a>
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>
              {aboutBio1 && (
                <p className="mt-3.5 pt-3 border-t border-zinc-200/80 print:mt-2.5 print:pt-2.5 text-sm print:text-[11px] leading-relaxed print:leading-[1.5] text-zinc-700 text-left md:text-justify print:text-justify hyphens-auto">
                  {aboutBio1}
                </p>
              )}
            </section>

            <section className="py-4 print:py-3.5 border-b border-zinc-200 break-inside-avoid print-avoid-break">
              <PrintSectionHeading
                index="01"
                title={sectionsUi.technicalStack}
              />
              <dl className="mt-2.5 print:mt-2 divide-y divide-zinc-200/80 border-y border-zinc-200/80">
                {categoriesList.map((category, idx) => {
                  const skills = Array.isArray(category?.skills)
                    ? [...category.skills].sort(
                        (a, b) => (a?.sort_order ?? 0) - (b?.sort_order ?? 0)
                      )
                    : [];
                  return (
                    <div
                      key={category?.id ?? `${category?.title ?? "cat"}-${idx}`}
                      className="py-2 print:py-1.5 grid grid-cols-1 sm:grid-cols-12 print:grid-cols-12 gap-1 sm:gap-3 print:gap-3 items-baseline"
                    >
                      <dt className="sm:col-span-3 md:col-span-2 print:col-span-2 font-sans text-xs sm:text-sm print:text-[10.5px] font-semibold text-zinc-900">
                        {category?.title}
                      </dt>
                      <dd className="sm:col-span-9 md:col-span-10 print:col-span-10 min-w-0 font-sans text-xs sm:text-sm print:text-[10px] leading-relaxed text-zinc-700">
                        {skills.map((skill) => skill?.name).filter(Boolean).join(" · ")}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>

            <section className="py-4 print:py-3.5 border-b border-zinc-200">
              <PrintSectionHeading
                index="02"
                title={sectionsUi.workExperience}
              />
              <div className="mt-2.5 divide-y divide-zinc-200 border-y border-zinc-200">
                {workList.map((work, idx) => {
                  const summaryList = Array.isArray(work?.summary)
                    ? work.summary
                    : [];
                  const tags = Array.isArray(work?.tags) ? work.tags : [];
                  return (
                    <article
                      key={work?.id ?? `work-${idx}`}
                      className="py-3 print:py-2.5 break-inside-avoid print-avoid-break"
                    >
                      <div className="flex flex-col sm:flex-row print:flex-row sm:items-start print:items-start sm:justify-between print:justify-between gap-1 sm:gap-4 print:gap-4">
                        <div className="min-w-0">
                          <h3 className="text-base print:text-[12px] font-semibold text-zinc-900 leading-snug">
                            {work?.role}
                          </h3>
                          <p className="text-xs sm:text-sm print:text-[11px] font-medium text-primary">
                            {work?.organization}
                          </p>
                        </div>
                        {(work?.period || work?.location) && (
                          <div className="font-sans text-xs print:text-[9.5px] text-zinc-600 sm:text-right print:text-right shrink-0">
                            {work?.period && <p>{work.period}</p>}
                            {work?.location && <p>{work.location}</p>}
                          </div>
                        )}
                      </div>

                      {summaryList.length > 0 && (
                        <ul className="mt-2 print:mt-1.5 space-y-1.5 print:space-y-1 text-xs sm:text-sm print:text-[10.5px] leading-relaxed print:leading-[1.45] text-zinc-700 list-disc pl-4 marker:text-primary">
                          {summaryList.map((bullet, bIdx) => (
                            <li key={`${bIdx}-${bullet}`}>{bullet}</li>
                          ))}
                        </ul>
                      )}

                      {tags.length > 0 && (
                        <div className="mt-2.5 print:mt-2 flex flex-wrap gap-1">
                          {tags.map((tag, tIdx) => (
                            <span
                              key={`${tag}-${tIdx}`}
                              className="px-2 py-1 print:px-1.5 print:py-0.5 rounded-[3px] border border-zinc-200 bg-zinc-50 font-mono text-xs print:text-[9.5px] text-zinc-700 leading-none"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="py-4 print:py-3 border-b border-zinc-200">
              <PrintSectionHeading
                index="03"
                title={sectionsUi.selectedProjects}
                countLabel={
                  preset === "curated"
                    ? formatTemplate(pdfUi.curatedCountTemplate, {
                        visible: visibleProjects.length,
                        total: publishedProjects.length,
                      })
                    : formatTemplate(pdfUi.allCountTemplate, {
                        total: visibleProjects.length,
                      })
                }
                rightSlot={
                  <a
                    href={catalogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${DOCUMENT_LINK_CLASS} font-sans text-xs print:text-[10px] font-medium`}
                  >
                    <span>
                      {pdfUi.fullCatalogLabel} {catalogUrl}
                    </span>
                  </a>
                }
              />

              {visibleProjects.length === 0 ? (
                <div className="mt-2.5 border border-zinc-200 rounded-md p-4">
                  <p className="text-sm print:text-[11px] font-semibold text-zinc-900">
                    {preset !== "all" && publishedProjects.length > 0
                      ? pdfUi.emptyCuratedTitle
                      : pdfUi.emptyPublishedTitle}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm print:text-[10.5px] text-zinc-700 leading-relaxed">
                    {preset !== "all" && publishedProjects.length > 0
                      ? formatTemplate(pdfUi.emptyCuratedBodyTemplate, {
                          count: publishedProjects.length,
                        })
                      : pdfUi.emptyPublishedBody}
                  </p>
                  {preset !== "all" && publishedProjects.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setPreset("all")}
                      className="mt-3 inline-flex items-center min-h-[44px] lg:min-h-9 px-3 py-1.5 rounded-md border border-zinc-500 bg-white text-xs font-medium text-zinc-800 hover:bg-zinc-50 hover:text-primary active:bg-zinc-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring print:hidden"
                    >
                      {formatTemplate(pdfUi.presetAllTemplate, {
                        count: publishedProjects.length,
                      })}
                    </button>
                  ) : (
                    <Link
                      href={homePath}
                      className="mt-3 inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-9 px-3 py-1.5 rounded-md border border-zinc-500 bg-white text-xs font-medium text-zinc-800 hover:bg-zinc-50 hover:text-primary active:bg-zinc-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring print:hidden"
                    >
                      <ArrowLeft
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{pdfUi.returnToHome}</span>
                    </Link>
                  )}
                </div>
              ) : (
                <div className="mt-2.5 print:mt-2 space-y-3 print:space-y-2.5">
                  {visibleProjects.map((project, idx) => (
                    <ProjectPrintCard
                      key={project?.id ?? project?.slug ?? `project-${idx}`}
                      project={project}
                      indexLabel={String(idx + 1).padStart(2, "0")}
                      includeScreenshots={includeScreenshots}
                      locale={activeLocale}
                      pdfUi={pdfUi}
                      fallbackLabels={fallbackLabels}
                      fallbackCodeLabel={fallbackCodeLabel}
                    />
                  ))}
                </div>
              )}
            </section>

            <section className="py-4 print:py-3 break-inside-avoid print-avoid-break">
              <PrintSectionHeading
                index="04"
                title={sectionsUi.educationAndCertifications}
              />
              <div className="mt-2.5 print:mt-2 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-4 print:gap-3.5 items-start">
                <div className="min-w-0 space-y-2 print:space-y-1.5">
                  <h3 className="font-sans text-[0.9375rem] print:text-[10.5px] font-semibold text-zinc-900">
                    {sectionsUi.educationSubheading}
                  </h3>
                  <div className="divide-y divide-zinc-200 border-y border-zinc-200">
                    {educationList.map((edu, idx) => (
                      <article
                        key={edu?.id ?? `edu-${idx}`}
                        className="py-2.5 print:py-2 break-inside-avoid print-avoid-break space-y-0.5"
                      >
                        <h4 className="text-sm print:text-[11px] font-semibold text-zinc-900 leading-snug">
                          {edu?.degree}
                        </h4>
                        <p className="text-xs print:text-[10px] font-medium text-primary">
                          {edu?.institution}
                        </p>
                        {(edu?.period || edu?.location) && (
                          <p className="font-sans text-xs print:text-[9.5px] text-zinc-600">
                            {[edu?.period, edu?.location]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                        {edu?.details && (
                          <p className="text-sm sm:text-[0.8125rem] print:text-[10px] leading-relaxed print:leading-[1.38] text-zinc-700 pt-0.5">
                            {edu.details}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 space-y-2 print:space-y-1.5">
                  <h3 className="font-sans text-[0.9375rem] print:text-[10.5px] font-semibold text-zinc-900">
                    {sectionsUi.certificationsSubheading}
                  </h3>
                  <div className="divide-y divide-zinc-200 border-y border-zinc-200">
                    {certList.map((cert, idx) => {
                      const safeCertUrl = getSafeMediaUrl(cert?.certificate_url);
                      const absoluteCertUrl = safeCertUrl
                        ? toAbsolutePortfolioUrl(safeCertUrl, activeLocale)
                        : null;
                      return (
                        <article
                          key={cert?.id ?? `cert-${idx}`}
                          className="py-2.5 print:py-2 break-inside-avoid print-avoid-break space-y-0.5"
                        >
                          <h4 className="text-sm print:text-[11px] font-semibold text-zinc-900 leading-snug">
                            {cert?.title}
                          </h4>
                          <p className="text-xs print:text-[10px] font-medium text-primary">
                            {[cert?.issuer, cert?.period]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                          {cert?.credential_id && (
                            <p className="font-mono text-xs print:text-[9.5px] text-zinc-600">
                              {cert.credential_id}
                            </p>
                          )}
                          {cert?.description && (
                            <p className="text-sm sm:text-[0.8125rem] print:text-[10px] leading-relaxed print:leading-[1.38] text-zinc-700 pt-0.5">
                              {cert.description}
                            </p>
                          )}
                          {absoluteCertUrl && (
                            <p className="pt-0.5">
                              <a
                                href={absoluteCertUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${DOCUMENT_LINK_CLASS} font-sans text-xs print:text-[9.5px] font-medium`}
                              >
                                {pdfUi.verifyCertificate}
                              </a>
                            </p>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </main>

          <footer className="mt-2 print:mt-1.5 pt-2.5 print:pt-2 border-t border-zinc-200 flex flex-col sm:flex-row print:flex-row sm:items-center print:items-center sm:justify-between print:justify-between gap-2 sm:gap-4 print:gap-4 text-xs print:text-[9.5px] font-sans text-zinc-600 break-inside-avoid print-avoid-break">
            <span className="sm:whitespace-nowrap print:whitespace-nowrap">
              {fullName}
            </span>
            <div className="min-w-0 flex flex-wrap items-center gap-x-1.5 sm:justify-end print:justify-end">
              <span className="font-sans text-zinc-600">
                {pdfUi.fullPortfolioFooter}
              </span>
              <a
                href={portfolioHomeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${DOCUMENT_LINK_CLASS} font-sans sm:whitespace-nowrap print:whitespace-nowrap`}
              >
                {portfolioHomeUrl}
              </a>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
