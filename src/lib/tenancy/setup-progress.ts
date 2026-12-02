import "server-only";
import { logger } from "@/lib/logger";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Which first-launch steps a university has done (the overview's "Start here" list). Each check
 * reads through RLS as the signed-in administrator; a check that fails or is not readable counts
 * as not done, so the list never claims more than it can see.
 */
export type SetupStep =
  | "settings/branding"
  | "members"
  | "departments"
  | "knowledge"
  | "assistant";

const log = logger.child({ module: "tenancy.setup_progress" });

export async function getSetupProgress(
  tenantId: string,
): Promise<Record<SetupStep, boolean>> {
  const supabase = await createSupabaseServerClient();
  const count = async (
    query: PromiseLike<{ count: number | null; error: unknown }>,
    name: string,
  ) => {
    const { count: n, error } = await query;
    if (error) log.warn("setup_progress_check_failed", { check: name });
    return n ?? 0;
  };
  const [branding, members, departments, documents, assistant] =
    await Promise.all([
      supabase
        .from("tenant_branding")
        .select("published_at")
        .eq("tenant_id", tenantId)
        .maybeSingle(),
      count(
        supabase
          .from("tenant_memberships")
          .select("id", { count: "exact", head: true })
          .eq("tenant_id", tenantId)
          .eq("status", "active"),
        "members",
      ),
      count(
        supabase
          .from("departments")
          .select("id", { count: "exact", head: true })
          .eq("tenant_id", tenantId),
        "departments",
      ),
      count(
        supabase
          .from("knowledge_documents")
          .select("id", { count: "exact", head: true })
          .eq("tenant_id", tenantId)
          .is("course_id", null)
          .not("published_at", "is", null)
          .is("archived_at", null),
        "knowledge",
      ),
      supabase
        .from("assistant_settings")
        .select("enabled")
        .eq("tenant_id", tenantId)
        .maybeSingle(),
    ]);
  return {
    "settings/branding": Boolean(branding.data?.published_at),
    members: members > 1,
    departments: departments > 0,
    knowledge: documents > 0,
    assistant: Boolean(assistant.data?.enabled),
  };
}
