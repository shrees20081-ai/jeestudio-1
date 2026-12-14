import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { apiUrl } from './utils/apiUrl';

export interface PublicSupabaseRuntimeConfig {
  supabaseUrl: string;
  supabaseAnonKey: string;
  supabaseConfigured: boolean;
}

declare global {
  interface Window {
    __JEESTUDIO_PUBLIC_CONFIG__?: PublicSupabaseRuntimeConfig;
  }
}

let cachedClient: SupabaseClient | null = null;
let cachedConfigKey = '';
let pendingInitPromise: Promise<SupabaseClient | null> | null = null;

function readSyncPublicConfig(): PublicSupabaseRuntimeConfig {
  const envUrl = String(import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const envAnon = String(import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
  if (envUrl && envAnon) {
    return {
      supabaseUrl: envUrl,
      supabaseAnonKey: envAnon,
      supabaseConfigured: true,
    };
  }

  if (typeof window !== 'undefined' && window.__JEESTUDIO_PUBLIC_CONFIG__) {
    const winCfg = window.__JEESTUDIO_PUBLIC_CONFIG__;
    if (winCfg.supabaseUrl && winCfg.supabaseAnonKey) {
      return {
        supabaseUrl: winCfg.supabaseUrl.trim().replace(/\/+$/, ''),
        supabaseAnonKey: winCfg.supabaseAnonKey.trim(),
        supabaseConfigured: true,
      };
    }
  }

  return {
    supabaseUrl: '',
    supabaseAnonKey: '',
    supabaseConfigured: false,
  };
}

function getOrCreateClientFromConfig(cfg: PublicSupabaseRuntimeConfig): SupabaseClient | null {
  if (!cfg.supabaseConfigured || !cfg.supabaseUrl || !cfg.supabaseAnonKey) {
    return null;
  }
  const key = `${cfg.supabaseUrl}::${cfg.supabaseAnonKey}`;
  if (cachedClient && cachedConfigKey === key) {
    return cachedClient;
  }
  cachedClient = createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
    auth: {
      detectSessionInUrl: true,
      persistSession: true,
      autoRefreshToken: true,
    },
  });
  cachedConfigKey = key;
  return cachedClient;
}

export function getSupabaseClientSync(): SupabaseClient | null {
  if (cachedClient) return cachedClient;
  return getOrCreateClientFromConfig(readSyncPublicConfig());
}

export async function ensureSupabaseClient(): Promise<SupabaseClient | null> {
  const syncClient = getSupabaseClientSync();
  if (syncClient) return syncClient;

  if (pendingInitPromise) return pendingInitPromise;

  pendingInitPromise = (async () => {
    try {
      const resp = await fetch(apiUrl('/api/public-config'));
      if (!resp.ok) return null;
      const cfg = (await resp.json()) as PublicSupabaseRuntimeConfig;
      if (typeof window !== 'undefined' && cfg?.supabaseConfigured) {
        window.__JEESTUDIO_PUBLIC_CONFIG__ = cfg;
      }
      return getOrCreateClientFromConfig(cfg);
    } catch {
      return null;
    } finally {
      pendingInitPromise = null;
    }
  })();

  return pendingInitPromise;
}
