import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const ADMIN_EMAIL = 'noelljacobb@gmail.com'
export const supabase = url && key ? createClient(url, key, { auth: { flowType: 'pkce' } }) : null

export const isSafeUrl = (u: string) => /^(https:\/\/|mailto:)/i.test(u)
