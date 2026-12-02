import { z } from "zod";
import {
  CONTROL_CHAR_PATTERN,
  getSafeFormspreeUrl,
  getSafeHttpUrl,
  getSafeMediaUrl,
} from "./utils.js";

export const FOCUS_ICON_KEYS = [
  "server",
  "monitor",
  "graduation-cap",
  "lightbulb",
  "code",
  "database",
];

export const SKILL_CATEGORY_ICON_KEYS = [
  "server",
  "monitor",
  "wrench",
  "code",
  "database",
  "terminal",
  "layers",
  "cpu",
];

export const SOCIAL_ICON_KEYS = [
  "github",
  "linkedin",
  "mail",
  "globe",
  "twitter",
  "x",
  "instagram",
];

const MAX_SHORT_TEXT = 120;
const MAX_MEDIUM_TEXT = 300;
const MAX_LONG_TEXT = 2000;
const MAX_URL_LENGTH = 500;
const MAX_SORT_ORDER = 9999;
const MAX_TECH_STACK_ITEMS = 20;
const MAX_TECH_TAG_LENGTH = 60;
const MAX_CONTACT_EMAIL = 160;

function isHttpOrHttpsUrl(value) {
  return getSafeHttpUrl(value) !== null;
}

function isSafeFormspreeUrl(value) {
  return getSafeFormspreeUrl(value) !== null;
}

function isSafeMediaUrl(value) {
  return getSafeMediaUrl(value) !== null;
}

function createSafeUrlSchema({
  requiredMessage,
  invalidMessage,
  validator,
  normalizer,
  enforceMinLength = true,
}) {
  let schema = z
    .string({ error: requiredMessage })
    .refine((value) => !CONTROL_CHAR_PATTERN.test(value), {
      message: "URL cannot contain control characters.",
    })
    .trim();

  if (enforceMinLength) {
    schema = schema.min(1, requiredMessage);
  }

  return schema
    .max(MAX_URL_LENGTH, `URL must be ${MAX_URL_LENGTH} characters or fewer.`)
    .refine(validator, { message: invalidMessage })
    .transform((value) => normalizer(value));
}

const requiredHttpUrlSchema = createSafeUrlSchema({
  requiredMessage: "URL is required.",
  invalidMessage: "URL must use http:// or https:// protocol.",
  validator: isHttpOrHttpsUrl,
  normalizer: getSafeHttpUrl,
});

const optionalHttpUrlSchema = z.preprocess(
  (value) => {
    if (value === undefined || value === null) return null;
    if (typeof value === "string" && value.trim() === "") return null;
    return value;
  },
  createSafeUrlSchema({
    requiredMessage: "URL must be text.",
    invalidMessage: "URL must use http:// or https:// protocol.",
    validator: isHttpOrHttpsUrl,
    normalizer: getSafeHttpUrl,
    enforceMinLength: false,
  }).nullable()
);

const optionalMediaUrlSchema = z.preprocess(
  (value) => {
    if (value === undefined || value === null) return null;
    if (typeof value === "string" && value.trim() === "") return null;
    return value;
  },
  createSafeUrlSchema({
    requiredMessage: "Media URL must be text.",
    invalidMessage: "Media URL must use https://, http://, or a local / path.",
    validator: isSafeMediaUrl,
    normalizer: getSafeMediaUrl,
    enforceMinLength: false,
  }).nullable()
);

const formspreeEndpointSchema = createSafeUrlSchema({
  requiredMessage: "Formspree endpoint URL is required.",
  invalidMessage: "Formspree endpoint must use https://formspree.io/.",
  validator: isSafeFormspreeUrl,
  normalizer: getSafeFormspreeUrl,
});

const optionalContactEmailSchema = z.preprocess(
  (value) => (value === null ? "" : value),
  z
    .string({ error: "Public contact email must be text." })
    .refine((value) => !CONTROL_CHAR_PATTERN.test(value), {
      message: "Public contact email cannot contain control characters.",
    })
    .trim()
    .max(
      MAX_CONTACT_EMAIL,
      `Public contact email must be ${MAX_CONTACT_EMAIL} characters or fewer.`
    )
    .refine((value) => value === "" || z.email().safeParse(value).success, {
      message: "Please enter a valid email address.",
    })
    .optional()
);

// Only parse strict integer strings so invalid text triggers validation errors instead of NaN/0 coercion.
const sortOrderSchema = z.preprocess(
  (value) => {
    if (value === undefined || value === null) return 0;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed === "") return 0;
      if (/^-?\d+$/.test(trimmed)) return Number.parseInt(trimmed, 10);
      return value;
    }
    return value;
  },
  z
    .number({ error: "Sort order must be an integer." })
    .int("Sort order must be a whole number.")
    .min(0, "Sort order cannot be negative.")
    .max(MAX_SORT_ORDER, `Sort order must be ${MAX_SORT_ORDER} or less.`)
);

const booleanInputSchema = z.preprocess((value) => {
  if (typeof value === "boolean") return value;
  if (value === "true" || value === "on" || value === "1") return true;
  if (value === "false" || value === "off" || value === "0") return false;
  return value;
}, z.boolean({ error: "Value must be true or false." }));

const techStackSchema = z.preprocess(
  (value) => {
    if (Array.isArray(value)) {
      return value
        .map((item) => (typeof item === "string" ? item.trim() : ""))
        .filter(Boolean);
    }
    if (typeof value === "string") {
      return value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }
    return value;
  },
  z
    .array(
      z
        .string()
        .trim()
        .min(1, "Technology name cannot be empty.")
        .max(
          MAX_TECH_TAG_LENGTH,
          `Technology name must be ${MAX_TECH_TAG_LENGTH} characters or fewer.`
        )
    )
    .min(1, "Add at least one technology.")
    .max(
      MAX_TECH_STACK_ITEMS,
      `Maximum ${MAX_TECH_STACK_ITEMS} technologies allowed.`
    )
);

export const uuidSchema = z.uuid("Invalid record ID.");

export const profileSchema = z.object({
  brand_handle: z
    .string({ error: "Brand handle is required." })
    .trim()
    .min(1, "Brand handle is required.")
    .max(50, "Brand handle must be 50 characters or fewer."),
  full_name: z
    .string({ error: "Full name is required." })
    .trim()
    .min(1, "Full name is required.")
    .max(MAX_SHORT_TEXT, `Full name must be ${MAX_SHORT_TEXT} characters or fewer.`),
  display_name: z
    .string({ error: "Display name is required." })
    .trim()
    .min(1, "Display name is required.")
    .max(MAX_SHORT_TEXT, `Display name must be ${MAX_SHORT_TEXT} characters or fewer.`),
  role_title: z
    .string({ error: "Role title is required." })
    .trim()
    .min(1, "Role title is required.")
    .max(MAX_SHORT_TEXT, `Role title must be ${MAX_SHORT_TEXT} characters or fewer.`),
  hero_description: z
    .string({ error: "Hero description is required." })
    .trim()
    .min(1, "Hero description is required.")
    .max(500, "Hero description must be 500 characters or fewer."),
  is_available: booleanInputSchema,
  availability_text: z
    .string({ error: "Availability text is required." })
    .trim()
    .min(1, "Availability text is required.")
    .max(MAX_SHORT_TEXT, `Availability text must be ${MAX_SHORT_TEXT} characters or fewer.`),
  hero_focus: z
    .string({ error: "Hero focus is required." })
    .trim()
    .min(1, "Hero focus is required.")
    .max(160, "Hero focus must be 160 characters or fewer."),
  hero_core_stack: z
    .string({ error: "Hero core stack is required." })
    .trim()
    .min(1, "Hero core stack is required.")
    .max(160, "Hero core stack must be 160 characters or fewer."),
  about_heading: z
    .string({ error: "About heading is required." })
    .trim()
    .min(1, "About heading is required.")
    .max(160, "About heading must be 160 characters or fewer."),
  about_bio_1: z
    .string({ error: "First bio paragraph is required." })
    .trim()
    .min(1, "First bio paragraph is required.")
    .max(MAX_LONG_TEXT, `Bio paragraph must be ${MAX_LONG_TEXT} characters or fewer.`),
  about_bio_2: z
    .string({ error: "Second bio paragraph is required." })
    .trim()
    .min(1, "Second bio paragraph is required.")
    .max(MAX_LONG_TEXT, `Bio paragraph must be ${MAX_LONG_TEXT} characters or fewer.`),
  contact_heading: z
    .string({ error: "Contact heading is required." })
    .trim()
    .min(1, "Contact heading is required.")
    .max(MAX_SHORT_TEXT, `Contact heading must be ${MAX_SHORT_TEXT} characters or fewer.`),
  contact_subheading: z
    .string({ error: "Contact subheading is required." })
    .trim()
    .min(1, "Contact subheading is required.")
    .max(MAX_MEDIUM_TEXT, `Contact subheading must be ${MAX_MEDIUM_TEXT} characters or fewer.`),
  contact_email: optionalContactEmailSchema,
  cv_url: optionalMediaUrlSchema.transform((value) => value ?? ""),
  formspree_endpoint: formspreeEndpointSchema.optional(),
});

export const focusAreaSchema = z.object({
  title: z
    .string({ error: "Title is required." })
    .trim()
    .min(1, "Title is required.")
    .max(100, "Title must be 100 characters or fewer."),
  description: z
    .string({ error: "Description is required." })
    .trim()
    .min(1, "Description is required.")
    .max(MAX_MEDIUM_TEXT, `Description must be ${MAX_MEDIUM_TEXT} characters or fewer.`),
  icon_key: z.enum(FOCUS_ICON_KEYS, {
    error: "Select a valid focus area icon.",
  }),
  sort_order: sortOrderSchema,
});

export const skillCategorySchema = z.object({
  title: z
    .string({ error: "Category title is required." })
    .trim()
    .min(1, "Category title is required.")
    .max(80, "Category title must be 80 characters or fewer."),
  icon_key: z.enum(SKILL_CATEGORY_ICON_KEYS, {
    error: "Select a valid category icon.",
  }),
  sort_order: sortOrderSchema,
});

export const skillItemSchema = z.object({
  category_id: z.uuid("Select a valid skill category."),
  name: z
    .string({ error: "Skill name is required." })
    .trim()
    .min(1, "Skill name is required.")
    .max(MAX_TECH_TAG_LENGTH, `Skill name must be ${MAX_TECH_TAG_LENGTH} characters or fewer.`),
  sort_order: sortOrderSchema,
});

export const projectSchema = z.object({
  title: z
    .string({ error: "Project title is required." })
    .trim()
    .min(1, "Project title is required.")
    .max(160, "Project title must be 160 characters or fewer."),
  project_type: z
    .string({ error: "Project type is required." })
    .trim()
    .min(1, "Project type is required.")
    .max(60, "Project type must be 60 characters or fewer."),
  role: z.preprocess(
    (value) => (value === undefined || value === null ? "" : value),
    z
      .string({ error: "Role must be text." })
      .trim()
      .max(120, "Role must be 120 characters or fewer.")
  ),
  problem: z.preprocess(
    (value) => (value === undefined || value === null ? "" : value),
    z
      .string({ error: "Problem summary must be text." })
      .trim()
      .max(600, "Problem summary must be 600 characters or fewer.")
  ),
  solution: z.preprocess(
    (value) => (value === undefined || value === null ? "" : value),
    z
      .string({ error: "Solution summary must be text." })
      .trim()
      .max(600, "Solution summary must be 600 characters or fewer.")
  ),
  description: z
    .string({ error: "Project description is required." })
    .trim()
    .min(1, "Project description is required.")
    .max(1200, "Project description must be 1200 characters or fewer."),
  tech_stack: techStackSchema,
  github_url: optionalHttpUrlSchema,
  github_backend_url: optionalHttpUrlSchema,
  github_frontend_url: optionalHttpUrlSchema,
  demo_url: optionalHttpUrlSchema,
  media_url: optionalMediaUrlSchema,
  is_published: booleanInputSchema,
  sort_order: sortOrderSchema,
});

export const socialLinkSchema = z.object({
  label: z
    .string({ error: "Label is required." })
    .trim()
    .min(1, "Label is required.")
    .max(60, "Label must be 60 characters or fewer."),
  url: requiredHttpUrlSchema,
  icon_key: z.enum(SOCIAL_ICON_KEYS, {
    error: "Select a valid social icon.",
  }),
  sort_order: sortOrderSchema,
});
