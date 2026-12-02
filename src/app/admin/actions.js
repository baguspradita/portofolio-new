"use server";

import { revalidatePath } from "next/cache";
import {
  createClient,
  getSupabaseConfig,
  requireAdmin,
} from "@/lib/supabase/server";
import {
  focusAreaSchema,
  profileSchema,
  projectSchema,
  skillCategorySchema,
  skillItemSchema,
  socialLinkSchema,
  uuidSchema,
} from "@/lib/validators";

const PROFILE_FIELDS = [
  "brand_handle",
  "full_name",
  "display_name",
  "role_title",
  "hero_description",
  "is_available",
  "availability_text",
  "hero_focus",
  "hero_core_stack",
  "about_heading",
  "about_bio_1",
  "about_bio_2",
  "contact_heading",
  "contact_subheading",
  "contact_email",
  "cv_url",
  "formspree_endpoint",
];

const FOCUS_AREA_FIELDS = ["title", "description", "icon_key", "sort_order"];
const SKILL_CATEGORY_FIELDS = ["title", "icon_key", "sort_order"];
const SKILL_ITEM_FIELDS = ["category_id", "name", "sort_order"];
const PROJECT_FIELDS = [
  "title",
  "project_type",
  "role",
  "problem",
  "solution",
  "description",
  "tech_stack",
  "github_url",
  "github_backend_url",
  "github_frontend_url",
  "demo_url",
  "media_url",
  "is_published",
  "sort_order",
];
const SOCIAL_LINK_FIELDS = ["label", "url", "icon_key", "sort_order"];

function resolvePayloadArg(firstArg, secondArg) {
  return secondArg !== undefined ? secondArg : firstArg;
}

function pickRawFields(source, keys) {
  if (!source) {
    return {};
  }

  const raw = {};
  if (typeof FormData !== "undefined" && source instanceof FormData) {
    for (const key of keys) {
      if (source.has(key)) {
        raw[key] = source.get(key);
      }
    }
    return raw;
  }

  if (typeof source === "object") {
    for (const key of keys) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        raw[key] = source[key];
      }
    }
  }

  return raw;
}

function extractRawId(source) {
  if (!source) {
    return undefined;
  }

  if (typeof source === "string") {
    return source;
  }

  if (typeof FormData !== "undefined" && source instanceof FormData) {
    return source.has("id") ? source.get("id") : undefined;
  }

  if (typeof source === "object") {
    return source.id;
  }

  return undefined;
}

function parseOptionalRecordId(source) {
  const rawId = extractRawId(source);
  if (rawId === undefined || rawId === null) {
    return { ok: true, id: null };
  }

  if (typeof rawId === "string" && rawId.trim() === "") {
    return { ok: true, id: null };
  }

  const parsed = uuidSchema.safeParse(rawId);
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message || "Invalid record ID.",
    };
  }

  return { ok: true, id: parsed.data };
}

function validationFailure(zodError) {
  const flattened = zodError.flatten();
  return {
    ok: false,
    message:
      zodError.issues[0]?.message || "Please review the highlighted fields.",
    fieldErrors: flattened.fieldErrors,
  };
}

function mapDatabaseError(error, fallbackMessage, overrides = {}) {
  const code = error?.code;
  if (code && overrides[code]) {
    return overrides[code];
  }

  if (code === "23505") {
    return "A record with this value already exists.";
  }

  if (code === "23503") {
    return "The referenced parent item no longer exists.";
  }

  if (code === "42501") {
    return "You do not have permission to perform this action.";
  }

  return fallbackMessage;
}

function handleUnexpectedError(error, fallbackMessage) {
  if (error?.message === "Unauthorized") {
    return {
      ok: false,
      message: "Authentication required. Please sign in again.",
    };
  }

  return {
    ok: false,
    message: fallbackMessage,
  };
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin", "layout");
}

async function executeUpsert({
  supabase,
  payload,
  table,
  fields,
  schema,
  label,
}) {
  const idCheck = parseOptionalRecordId(payload);
  if (!idCheck.ok) {
    return { ok: false, message: idCheck.message };
  }

  const raw = pickRawFields(payload, fields);
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return validationFailure(parsed.error);
  }

  const lowerLabel = label.toLowerCase();

  if (idCheck.id) {
    const { data, error } = await supabase
      .from(table)
      .update(parsed.data)
      .eq("id", idCheck.id)
      .select("id")
      .maybeSingle();

    if (error) {
      return {
        ok: false,
        message: mapDatabaseError(
          error,
          `Unable to update ${lowerLabel}. Please try again.`
        ),
      };
    }

    if (!data) {
      return { ok: false, message: `${label} not found.` };
    }

    revalidateAll();
    return { ok: true, message: `${label} updated.` };
  }

  const { error } = await supabase.from(table).insert(parsed.data);

  if (error) {
    return {
      ok: false,
      message: mapDatabaseError(
        error,
        `Unable to add ${lowerLabel}. Please try again.`
      ),
    };
  }

  revalidateAll();
  return { ok: true, message: `${label} added.` };
}

async function executeDelete({
  supabase,
  payload,
  table,
  label,
  pastVerb = "deleted",
  actionVerb = "delete",
}) {
  const parsedId = uuidSchema.safeParse(extractRawId(payload));
  if (!parsedId.success) {
    return {
      ok: false,
      message: parsedId.error.issues[0]?.message || "Invalid record ID.",
    };
  }

  const lowerLabel = label.toLowerCase();
  const { data, error } = await supabase
    .from(table)
    .delete()
    .eq("id", parsedId.data)
    .select("id")
    .maybeSingle();

  if (error) {
    return {
      ok: false,
      message: mapDatabaseError(
        error,
        `Unable to ${actionVerb} ${lowerLabel}. Please try again.`
      ),
    };
  }

  if (!data) {
    return { ok: false, message: `${label} not found.` };
  }

  revalidateAll();
  return { ok: true, message: `${label} ${pastVerb}.` };
}

export async function saveProfileAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    const payload = resolvePayloadArg(firstArg, secondArg);
    const raw = pickRawFields(payload, PROFILE_FIELDS);
    const parsed = profileSchema.safeParse(raw);

    if (!parsed.success) {
      return validationFailure(parsed.error);
    }

    const { error } = await supabase
      .from("site_profile")
      .upsert({ id: 1, ...parsed.data }, { onConflict: "id" });

    if (error) {
      return {
        ok: false,
        message: mapDatabaseError(
          error,
          "Unable to save profile settings. Please try again."
        ),
      };
    }

    revalidateAll();
    return { ok: true, message: "Profile settings saved." };
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to save profile settings. Please try again."
    );
  }
}

export async function upsertFocusAreaAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    return await executeUpsert({
      supabase,
      payload: resolvePayloadArg(firstArg, secondArg),
      table: "focus_areas",
      fields: FOCUS_AREA_FIELDS,
      schema: focusAreaSchema,
      label: "Focus area",
    });
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to save focus area. Please try again."
    );
  }
}

export async function deleteFocusAreaAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    return await executeDelete({
      supabase,
      payload: resolvePayloadArg(firstArg, secondArg),
      table: "focus_areas",
      label: "Focus area",
    });
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to delete focus area. Please try again."
    );
  }
}

export async function upsertSkillCategoryAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    return await executeUpsert({
      supabase,
      payload: resolvePayloadArg(firstArg, secondArg),
      table: "skill_categories",
      fields: SKILL_CATEGORY_FIELDS,
      schema: skillCategorySchema,
      label: "Skill category",
    });
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to save skill category. Please try again."
    );
  }
}

export async function deleteSkillCategoryAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    return await executeDelete({
      supabase,
      payload: resolvePayloadArg(firstArg, secondArg),
      table: "skill_categories",
      label: "Skill category",
    });
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to delete skill category. Please try again."
    );
  }
}

export async function addSkillAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    const payload = resolvePayloadArg(firstArg, secondArg);
    const raw = pickRawFields(payload, SKILL_ITEM_FIELDS);
    const parsed = skillItemSchema.safeParse(raw);

    if (!parsed.success) {
      return validationFailure(parsed.error);
    }

    const { error } = await supabase.from("skills").insert(parsed.data);

    if (error) {
      return {
        ok: false,
        message: mapDatabaseError(
          error,
          "Unable to add skill. Please try again.",
          {
            23505: "This skill already exists in the selected category.",
          }
        ),
      };
    }

    revalidateAll();
    return { ok: true, message: "Skill added." };
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to add skill. Please try again."
    );
  }
}

export async function deleteSkillAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    return await executeDelete({
      supabase,
      payload: resolvePayloadArg(firstArg, secondArg),
      table: "skills",
      label: "Skill",
      pastVerb: "removed",
      actionVerb: "remove",
    });
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to remove skill. Please try again."
    );
  }
}

export async function upsertProjectAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    return await executeUpsert({
      supabase,
      payload: resolvePayloadArg(firstArg, secondArg),
      table: "projects",
      fields: PROJECT_FIELDS,
      schema: projectSchema,
      label: "Project",
    });
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to save project. Please try again."
    );
  }
}

export async function deleteProjectAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    return await executeDelete({
      supabase,
      payload: resolvePayloadArg(firstArg, secondArg),
      table: "projects",
      label: "Project",
    });
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to delete project. Please try again."
    );
  }
}

export async function upsertSocialLinkAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    return await executeUpsert({
      supabase,
      payload: resolvePayloadArg(firstArg, secondArg),
      table: "social_links",
      fields: SOCIAL_LINK_FIELDS,
      schema: socialLinkSchema,
      label: "Social link",
    });
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to save social link. Please try again."
    );
  }
}

export async function deleteSocialLinkAction(firstArg, secondArg) {
  try {
    const { supabase } = await requireAdmin();
    return await executeDelete({
      supabase,
      payload: resolvePayloadArg(firstArg, secondArg),
      table: "social_links",
      label: "Social link",
    });
  } catch (error) {
    return handleUnexpectedError(
      error,
      "Unable to delete social link. Please try again."
    );
  }
}

export async function signOutAction() {
  try {
    const { isConfigured } = getSupabaseConfig();
    if (!isConfigured) {
      revalidateAll();
      return { ok: true, message: "Signed out." };
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      return {
        ok: false,
        message: "Unable to sign out right now. Please try again.",
      };
    }

    revalidateAll();
    return { ok: true, message: "Signed out." };
  } catch {
    return {
      ok: false,
      message: "Unable to sign out right now. Please try again.",
    };
  }
}