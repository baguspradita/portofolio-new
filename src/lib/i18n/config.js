export const DEFAULT_LOCALE = "id";
export const SUPPORTED_LOCALES = ["id", "en"];
export const SITE_URL = "https://www.baguspradita.web.id";

export function normalizeLocale(locale) {
  if (typeof locale === "string" && locale.trim().toLowerCase() === "en") {
    return "en";
  }
  return DEFAULT_LOCALE;
}

function splitPathParts(rawPath) {
  if (typeof rawPath !== "string") {
    return { pathname: "/", suffix: "" };
  }

  const trimmed = rawPath.trim();
  if (!trimmed) {
    return { pathname: "/", suffix: "" };
  }

  const match = trimmed.match(/^([^?#]*)(.*)$/);
  const rawPathname = match ? match[1] : trimmed;
  const suffix = match ? match[2] : "";
  const withLeading = rawPathname.startsWith("/") ? rawPathname : `/${rawPathname}`;
  const collapsed = withLeading.replace(/\/+/g, "/");

  return {
    pathname: collapsed || "/",
    suffix,
  };
}

export function stripLocalePrefix(pathname = "/") {
  const { pathname: normalized, suffix } = splitPathParts(pathname);
  const stripped = normalized.replace(/^\/en(?=\/|$)/i, "");
  const cleanPathname = stripped
    ? stripped.startsWith("/")
      ? stripped
      : `/${stripped}`
    : "/";
  return `${cleanPathname}${suffix}`;
}

export function localizePath(path = "/", locale = DEFAULT_LOCALE) {
  const targetLocale = normalizeLocale(locale);
  const unprefixed = stripLocalePrefix(path);
  const { pathname, suffix } = splitPathParts(unprefixed);
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";

  if (targetLocale === "en") {
    const prefixed = cleanPath === "/" ? "/en" : `/en${cleanPath}`;
    return `${prefixed}${suffix}`;
  }

  return `${cleanPath}${suffix}`;
}

export function switchLocalePath(pathname = "/", targetLocale = DEFAULT_LOCALE) {
  return localizePath(stripLocalePrefix(pathname), targetLocale);
}

function toTrailingSlashUrl(localizedPath) {
  const { pathname } = splitPathParts(localizedPath);
  const cleanWithSlash =
    pathname === "/" ? "/" : `${pathname.replace(/\/+$/, "")}/`;
  return `${SITE_URL}${cleanWithSlash}`;
}

export function getLocaleAlternates(path = "/", currentLocale = DEFAULT_LOCALE) {
  const basePath = stripLocalePrefix(path);
  const idUrl = toTrailingSlashUrl(localizePath(basePath, "id"));
  const enUrl = toTrailingSlashUrl(localizePath(basePath, "en"));
  const activeLocale = normalizeLocale(currentLocale);

  return {
    canonical: activeLocale === "en" ? enUrl : idUrl,
    languages: {
      id: idUrl,
      en: enUrl,
      "x-default": idUrl,
    },
  };
}