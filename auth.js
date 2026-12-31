// Login, backup, photos and steps, using Supabase.
import { SUPABASE_URL, SUPABASE_KEY } from './config.js'
const URL0 = SUPABASE_URL.trim().replace(/\/(rest\/v1)?\/?$/, ''), KEY = SUPABASE_KEY.trim(), SK = 'fitness-club-login'
if (!/^https:\/\/|^http:\/\/localhost/.test(URL0) || !KEY || KEY.startsWith('sb_secret_')) throw new Error('Supabase is not set up yet')
export const stepsUrl = `${URL0}/rest/v1/rpc/send_steps`, publicKey = KEY
let ses = null
try { ses = JSON.parse(localStorage.getItem(SK)) } catch { /* not logged in */ }
const keepSes = (s) => { ses = s; try { s ? localStorage.setItem(SK, JSON.stringify(s)) : localStorage.removeItem(SK) } catch { /* private browsing */ } }
const fail = (status, message) => Object.assign(new Error(message || 'Something went wrong'), { status })
async function call(path, { method = 'POST', body, token } = {}) {
  const r = await fetch(`${URL0}/auth/v1/${path}`, { method, headers: { apikey: KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: body && JSON.stringify(body) })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw fail(r.status, `${j.error_code || ''} ${j.msg || j.error_description || j.message || ''}`)
  return j
}
const take = (j) => { keepSes({ at: j.access_token, rt: j.refresh_token, exp: Date.now() + (Number(j.expires_in) || 3600) * 1000, user: j.user ? { id: j.user.id, email: j.user.email } : ses?.user }); return ses.user }
const home = () => encodeURIComponent(location.origin + location.pathname)
let renewing = null
async function token(force) {
  if (!ses) throw fail(401)
  if (!force && ses.exp - Date.now() > 60000) return ses.at
  await (renewing ??= call('token?grant_type=refresh_token', { body: { refresh_token: ses.rt } }).then(take, (e) => { if (e.status >= 400 && e.status < 500 && e.status !== 429) keepSes(null); throw e }).finally(() => { renewing = null }))
  return ses.at
}
export async function signup(email, password) {
  const j = await call(`signup?redirect_to=${home()}`, { body: { email, password } })
  if (j.access_token) return take(j)
  if ((j.user || j).identities?.length === 0) throw fail(422, 'already registered')
  return null
}
export const login = async (email, password) => take(await call('token?grant_type=password', { body: { email, password } }))
export async function logout() { const t = ses?.at; keepSes(null); if (t) await call('logout?scope=local', { token: t }) }
export const getUser = async () => ses?.user || null
export const requestPasswordRecovery = (email) => call(`recover?redirect_to=${home()}`, { body: { email } })
export const updateUser = async (o) => call('user', { method: 'PUT', body: o, token: await token() })
export async function handleAuthCallback() {
  const h = new URLSearchParams(location.hash.slice(1)); if (!h.get('access_token')) throw fail(400, h.get('error_description'))
  const at = h.get('access_token'), user = await call('user', { method: 'GET', token: at })
  take({ access_token: at, refresh_token: h.get('refresh_token'), expires_in: h.get('expires_in'), user })
  return { type: h.get('type'), user: ses.user }
}
// One request to the database or photo store, renewing the login if it has run out.
async function db(path, { method = 'GET', body, headers } = {}) {
  const go = async (force) => fetch(`${URL0}/${path}`, { method, cache: 'no-store', body, headers: { apikey: KEY, Authorization: `Bearer ${await token(force)}`, ...headers } })
  try { let r = await go(); if (r.status === 401) r = await go(true); return r } catch (e) { if (e.status === 401 || e.status === 400 || e.status === 403) return new Response('{}', { status: 401 }); throw e }
}
const json = { 'Content-Type': 'application/json' }
const rpc = (name, body = {}) => db(`rest/v1/rpc/${name}`, { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body), headers: json })
// The app asks for these four things; this turns each one into the right Supabase request.
export async function api(path, o = {}) {
  const m = o.method || 'GET'
  if (path === '/api/state' && m === 'GET') { const r = await db('rest/v1/app_state?select=rev,data'); if (!r.ok) return r; const [x] = await r.json(); return Response.json(x || { rev: null, data: null }) }
  if (path === '/api/state') { const { rev, data } = JSON.parse(o.body), r = await rpc('save_state', { p_rev: rev, p_data: data }); if (!r.ok) return r; const j = await r.json(); return Response.json(j, { status: j.saved ? 200 : 409 }) }
  if (path === '/api/steps' && m === 'PUT') { const r = await rpc('new_step_link'); return r.ok ? Response.json({ key: await r.json() }) : r }
  if (path === '/api/steps') { const r = await db('rest/v1/step_days?select=day,n,sent_at&order=day.desc&limit=7'); if (!r.ok) return r; const L = await r.json(); return Response.json({ steps: Object.fromEntries(L.map((x) => [x.day, x.n])), last: Math.max(0, ...L.map((x) => Date.parse(x.sent_at))) }) }
  if (path === '/api/food') return db('functions/v1/look-at-food', { method: 'POST', body: o.body, headers: json })
  const id = path.split('/').pop(), file = `${ses?.user?.id}/${id}.jpg`
  if (m === 'GET') return db(`storage/v1/object/authenticated/photos/${file}`)
  return db(`storage/v1/object/photos/${file}`, { method: m === 'PUT' ? 'POST' : 'DELETE', body: o.body, headers: m === 'PUT' ? { 'Content-Type': 'image/jpeg', 'x-upsert': 'true' } : {} })
}
