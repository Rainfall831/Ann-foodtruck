import type { DataRepositories } from "@/repositories/interfaces";
import { localRepositories } from "@/repositories/local";

/**
 * Data source switch.
 * Env stub for future Supabase wiring:
 *   NEXT_PUBLIC_DATA_SOURCE=local|supabase
 *   NEXT_PUBLIC_SUPABASE_URL=
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY=
 *   SUPABASE_SERVICE_ROLE_KEY=  (server only)
 */
const dataSource = process.env.NEXT_PUBLIC_DATA_SOURCE ?? "local";

export function getRepositories(): DataRepositories {
  if (dataSource === "supabase") {
    // STUB: return supabaseRepositories once implemented.
    // throw new Error("Supabase repositories are not implemented yet.");
    return localRepositories;
  }
  return localRepositories;
}

export type { DataRepositories } from "@/repositories/interfaces";
