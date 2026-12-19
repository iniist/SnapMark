import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
/** Cloud-Speichern ist abgeschaltet. Nur mit VITE_ENABLE_CLOUD=true wieder an. */
const cloudEnabled = import.meta.env.VITE_ENABLE_CLOUD === 'true'

/**
 * Standard ist der reine Lokal-Modus: Bearbeiten und Exportieren funktionieren,
 * es gibt keine Anmeldung und kein Speichern in der Cloud.
 */
export const supabase: SupabaseClient | null =
  cloudEnabled && url && anonKey ? createClient(url, anonKey) : null

export const isSupabaseConfigured = supabase !== null

/** Wirft einen verständlichen Fehler, wenn Supabase nicht konfiguriert ist. */
export function requireSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      'Supabase ist nicht konfiguriert. Bitte VITE_SUPABASE_URL und VITE_SUPABASE_ANON_KEY setzen.',
    )
  }
  return supabase
}
