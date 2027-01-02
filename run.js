// The 5K plan: two runs a week, built back from race day. Every run is a list of steps the guide can play.
// Level -1: brand new, built like Couch to 5K. Level 0: under 3K without stopping. 1: about 3K. 2: 5K or more.
const MIN = 60
const SAY = { walk: 'Walk', easy: 'Easy running', brisk: 'Fast', race: 'Race pace', tempo: 'Steady and strong', hard: 'As fast as you can keep up', stride: 'Quick and light', rest: 'Easy jog or walk' }
export const EFFORT = { walk: 'A brisk walk', easy: 'You can chat in full sentences', brisk: 'Hard, but not a sprint', race: 'You can only say a few words', tempo: 'Just past comfortable. Short sentences only', hard: 'The fastest you can hold to the end', stride: 'Fast and relaxed for 20 seconds', rest: 'Slow right down and get your breath back' }
const st = (e, s, o = {}) => ({ e, n: SAY[e], ...(s ? { s } : {}), ...o })
const warm = (L) => L ? [st('walk', 2 * MIN, { n: 'Warm-up walk' }), st('easy', 6 * MIN, { n: 'Warm-up jog' })] : [st('walk', 5 * MIN, { n: 'Warm-up walk' }), st('easy', 2 * MIN, { n: 'Warm-up jog' })]
const cool = (L) => [st('easy', (L ? 4 : 2) * MIN, { n: 'Cool-down jog' }), st('walk', 2 * MIN, { n: 'Cool-down walk' })]
const reps = (n, e, s, r) => Array.from({ length: n }, (_, i) => [st(e, s, { i: i + 1, of: n }), ...(i < n - 1 ? [st('rest', r)] : [])]).flat()
const few = (L, n) => L ? n : Math.max(3, Math.round(n * .7))
const mins = (s) => s >= 60 ? `${s / 60} min` : `${s} sec`
const set = (L, n, e, s, r, why, name = e === 'race' ? 'Race pace' : 'Speed') => ({ name: `${name}: ${few(L, n)} × ${mins(s)}`, why, steps: [...warm(L), ...reps(few(L, n), e, s, r), ...cool(L)] })
const steady = (L, n, m, why) => { const k = L ? m : Math.round(m * .65); return { name: n > 1 ? `Steady: ${n} × ${k} min` : `Steady: ${k} min`, why, steps: [...warm(L), ...reps(n, 'tempo', k * MIN, 2 * MIN), ...cool(L)] } }
const strides = (L) => ({ name: 'Easy with quick bursts', why: 'A lighter week. The bursts keep your legs quick without tiring them.', steps: [st('walk', 3 * MIN, { n: 'Warm-up walk' }), st('easy', (L ? 15 : 9) * MIN), ...reps(4, 'stride', 20, 70), st('walk', 3 * MIN, { n: 'Cool-down walk' })] })
const test = (L) => { const km = L ? 3 : 2; return { name: `${km}K time check`, why: 'Your halfway check. Your paces update from how this goes.', steps: [...warm(L), st('hard', 0, { m: km * 1000, test: km }), ...cool(L)] } }
const FAST = [0,
  (L) => set(L, 6, 'brisk', 60, 90, 'A first taste of speed, in short bits with plenty of recovery.'),
  (L) => set(L, 8, 'brisk', 60, 90, 'The same as last week with a little more of it.'),
  (L) => set(L, 5, 'brisk', 120, 120, 'Longer efforts teach you to hold a faster pace.'), strides,
  (L) => set(L, 4, 'brisk', 180, 120, 'Three minutes is long enough to really build fitness.'),
  (L) => steady(L, 2, 6, 'This builds the pace you can hold without fading.'),
  (L) => set(L, 5, 'race', 180, 90, 'Your first go at race pace. Learn how it feels.'), test,
  (L) => set(L, 4, 'race', 240, 120, 'Most of a 5K at race pace, with breathers.'),
  (L) => steady(L, 1, 15, 'The big one. If you can hold this, you’re ready for race day.'),
  (L) => set(L, 5, 'race', 120, 90, 'A little less this week, so your legs freshen up.'),
  (L) => set(L, 4, 'race', 60, 90, 'Short and sharp. Finish feeling like you could do more.')]
const LONG = { 1: [0, 3, 3.5, 4, 3, 4, 4.5, 5, 4, 5, 5.5, 4], 2: [0, 5, 5, 5.5, 4.5, 6, 6, 6.5, 5, 7, 7.5, 5] }
const MIXED = [0, [2, 8], [3, 6], [4, 5], [3, 5], [5, 5], [6, 4], [8, 3], [5, 4], [10, 3], [14, 2], [10, 2]]
const easyKm = (km, why, name) => ({ name: name || `Easy ${km}K`, k: km, why, steps: [st('walk', 3 * MIN, { n: 'Warm-up walk' }), st('easy', 0, { m: km * 1000, n: 'Easy running' }), st('walk', 3 * MIN, { n: 'Cool-down walk' })] })
const long = (L, w) => {
  const light = [4, 8, 11].includes(w), why = light ? 'Shorter this week, so your body can catch up.' : 'Running slowly for longer is what gets you round 5K comfortably. Slow is right.'
  if (L) return easyKm(LONG[L][w], why); const [r, n] = MIXED[w]
  return { name: `Run ${r} min, walk 1 min`, why: light ? why : 'The walks let you run for longer overall. They get rarer each week.', steps: [st('walk', 4 * MIN, { n: 'Warm-up walk' }), ...Array.from({ length: n }, (_, i) => [st('easy', r * MIN, { i: i + 1, of: n }), ...(i < n - 1 ? [st('walk', MIN)] : [])]).flat(), st('walk', 4 * MIN, { n: 'Cool-down walk' })] }
}
const race = (L) => ({ name: '5K race', why: 'Race day. Start slower than you want to, then build.', steps: [st(L ? 'easy' : 'walk', 0, { m: 1000, e: 'race', n: 'First K: hold back', plus: 15 }), st('race', 0, { m: 3000, n: 'Middle 3K: settle in' }), st('hard', 0, { m: 1000, n: 'Last K: give it all' })] })
// Brand new: one step for each run she's done, not for each week that goes by. [times, run minutes, walk minutes, one more run after]
export const LADDER = [[8, 1, 1.5], [8, 1, 1.5], [6, 1.5, 2], [6, 1.5, 2], [5, 2, 2], [6, 2, 2], [4, 3, 2], [5, 3, 2], [3, 5, 3], [3, 5, 2], [2, 8, 3], [2, 8, 2], [3, 6, 2], [2, 10, 3], [2, 10, 2], [2, 12, 3], [2, 12, 2], [1, 20, 3, 5], [2, 15, 2], [1, 25, 2, 8]]
const half = (n) => `${Math.floor(n) || ''}${n % 1 ? '½' : ''}`, WALK = 5000 / 60, JOG = 6500 / 60
// Every run has a set distance. The walk at the end carries on until she gets there.
const before = ([n, a, b, c]) => 5 * WALK + n * a * JOG + (n - 1) * b * WALK + (c ? b * WALK + c * JOG : 0), goalM = (x) => Math.ceil((before(x) + 300) / 500) * 500
const TO = LADDER.reduce((o, x) => [...o, Math.max(o.at(-1) || 0, goalM(x))], [])
const mixed = ([n, a, b, c], to) => { const of = n + (c ? 1 : 0), run = (m, i) => st('easy', m * MIN, { n: 'Gentle run', ...(of > 1 ? { i, of } : {}) }); return { k: to / 1000, name: c ? `Run ${a} min, walk ${half(b)} min, run ${c} min` : `Run ${half(a)} min, walk ${half(b)} min`, steps: [st('walk', 5 * MIN, { n: 'Warm-up walk' }), ...Array.from({ length: n }, (_, j) => [run(a, j + 1), ...(j < of - 1 ? [st('walk', b * MIN)] : [])]).flat(), ...(c ? [run(c, of)] : []), st('walk', 0, { n: 'Cool-down walk', to })] } }
export const rung = (i) => {
  const j = Math.max(0, Math.min(LADDER.length - 1, i)), up = j && TO[j] > TO[j - 1]
  return { ...mixed(LADDER[j], TO[j]), why: !j ? `You’ll walk more than half of this ${TO[0] / 1000}K. Run for 1 minute at a time, and go slowly.` : up ? 'Half a K further than the one before. Keep it slow enough to chat.' : LADDER[j].join() === LADDER[j - 1].join() ? 'The same as the one before, so your body can get used to it.' : 'The same distance, with longer runs or shorter walks. If you can’t chat, slow down.' }
}
const walkRace = { k: 5, name: 'Run most of it, with short walks', why: 'Run for a bit under a K, walk for a minute, and repeat. Lots of people do their first 5K this way.', steps: Array.from({ length: 5 }, (_, j) => [st('easy', 0, { ...(j < 4 ? { m: 920, n: 'Gentle run' } : { to: 5000, n: 'Run to the finish' }), i: j + 1, of: 5 }), ...(j < 4 ? [st('walk', MIN)] : [])]).flat() }
/** One run. kind: fast, long, mid, race or own. w is the plan week, 1 to 12. */
export function runFor(kind, L, w, pc, km, step = 0) {
  const r = kind === 'race' ? (L > 0 ? race(L) : walkRace) : L < 0 && kind !== 'own' ? (kind === 'last' ? { ...mixed([2, 5, 2], 2000), why: 'Short and easy, so your legs are fresh for race day.' } : rung(step)) : kind === 'fast' ? FAST[w](L) : kind === 'long' ? long(L, Math.min(11, w)) : easyKm(km || 3, 'An easy one. Just go out and enjoy it.', kind === 'own' ? `Run ${km}K` : '')
  const at = { walk: L < 0 ? 720 : 660, easy: L < 0 ? 554 : 480, brisk: 400, race: 420, tempo: 435, hard: 400, stride: 380, rest: 600 }, pace = (e) => pc?.[e] || at[e]
let m = 0, s = 0; for (const x of r.steps) { const d = x.to ? Math.max(0, x.to - m) : x.m || x.s / pace(x.e) * 1000; m += d; s += x.s || d / 1000 * pace(x.e) }
  return { ...r, kind, w, km: kind === 'race' ? 5 : kind === 'own' ? km : r.k || Math.max(1, Math.round(m / 500) / 2), mins: Math.round(s / 60), mix: r.steps.filter((x) => x.e === 'easy').length > 1 && r.steps.some((x) => x.e === 'walk' && !/-/.test(x.n)) || L < 0 && kind !== 'own' }
}
/** Seconds per K for each effort, from her fitness now and the time she wants. Null if there's nothing to go on. */
export function paces(now, goal) {
  if (!now && !goal) return null
  const cur = (now || goal * 1.06) / 5, far = goal && now && goal < now * .9, want = goal ? Math.max(goal / 5, cur * .93) : cur, r5 = (x) => Math.round(x / 5) * 5
  return { easy: r5(cur + 75), tempo: r5(cur + 12), race: r5(want), brisk: r5(Math.min(want, cur) - 5), hard: r5(want - 5), far }
}
/** Works out a 5K time from another distance. */
export const as5k = (km, secs) => Math.round(secs * (5 / km) ** 1.06)
export const metres = (a, b) => { const R = 6371000, r = Math.PI / 180, x = (b.lat - a.lat) * r, y = (b.lon - a.lon) * r, h = Math.sin(x / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(y / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)) }
