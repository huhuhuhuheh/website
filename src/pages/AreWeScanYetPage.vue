<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import BracketNav from '../components/BracketNav.vue'
import { nav } from '../data/nav'

const verdict = ref('...')
const closest = ref('')
const score = ref(0)
const signals = ref([])

function dntLabel(raw) {
  if (raw === undefined || raw === null) return 'Not set / not exposed'
  const v = String(raw)
  if (v === '1') return 'On'
  if (v === '0') return 'Off'
  if (v === 'unspecified') return 'Not set'
  return `Unusual value (${v})`
}

function gpcLabel(raw) {
  if (raw === undefined) return 'Not supported / not exposed'
  if (raw === true) return 'On'
  if (raw === false) return 'Off / not set'
  return `Unusual value (${String(raw)})`
}

function uaName(ua) {
  if (!ua) return 'not exposed'
  const mobile = /Android|iPhone|iPad|Mobile/i.test(ua)
  let browser = 'Unknown browser'
  let version = ''

  const edge = ua.match(/EdgA?\/([\d.]+)/)
  const chrome = ua.match(/(?:Chrome|CriOS)\/([\d.]+)/)
  const firefox = ua.match(/(?:Firefox|FxiOS)\/([\d.]+)/)
  const safari = ua.match(/Version\/([\d.]+).*Safari/)

  if (edge) { browser = 'Edge'; version = edge[1] }
  else if (firefox) { browser = 'Firefox'; version = firefox[1] }
  else if (chrome && !/OPR\//.test(ua)) { browser = 'Chrome'; version = chrome[1] }
  else if (safari && !chrome) { browser = 'Safari'; version = safari[1] }

  let os = 'Unknown OS'
  if (/Windows NT/.test(ua)) os = 'Windows'
  else if (/Android/.test(ua)) os = 'Android'
  else if (/iPhone|iPad|iPod/.test(ua)) os = 'iOS'
  else if (/Mac OS X|Macintosh/.test(ua)) os = 'macOS'
  else if (/Linux/.test(ua)) os = 'Linux'

  const major = version.split('.')[0]
  return `${browser}${major ? ' ' + major : ''} on ${os}${mobile ? ' (mobile)' : ''}`
}

function netLabel(signal) {
  if (signal === 'anonymized-network') return 'Possible anonymized network signal'
  if (signal === 'unknown') return 'Unknown / not enough signal'
  if (signal === 'no-signal') return 'No strong signal'
  return "Can't tell"
}

async function checkNetwork() {
  try {
    const res = await fetch('/api/arewescanyet', { headers: { accept: 'application/json' } })
    if (!res.ok) throw new Error('bad')
    const data = await res.json()
    const row = signals.value.find((x) => x.k === 'Network signal')
    if (row) row.v = netLabel(data?.signal)
  } catch {
    const row = signals.value.find((x) => x.k === 'Network signal')
    if (row) row.v = "Can't tell (check failed)"
  }
}

function scan() {
  let s = 0
  const ua = navigator.userAgent || ''
  const navg = navigator
  const langs = Array.isArray(navg.languages) ? navg.languages : []
  const touch = typeof navg.maxTouchPoints === 'number' ? navg.maxTouchPoints : 0
  const mobileUa = /Android|iPhone|iPad|Mobile/i.test(ua)

  if (navg.webdriver) s += 4
  if (!langs.length) s += 2
  if (!navg.language) s += 1
  if (!navg.platform) s += 1
  if (ua.length < 20) s += 2
  if (/HeadlessChrome|Headless|Puppeteer|Playwright/i.test(ua)) s += 5
  if (window.outerWidth === 0 || window.outerHeight === 0) s += 2
  if (navg.plugins && navg.plugins.length === 0 && !mobileUa) s += 1
  if (mobileUa && touch === 0) s += 2
  if (!mobileUa && touch > 1) s += 1
  if (typeof Notification === 'undefined' && !/Firefox/i.test(ua)) s += 1

  score.value = s

  if (s >= 7) {
    verdict.value = 'Bot'
    closest.value = "The closest match we can get: Your bot spoofing isn't working as intended."
  } else if (s >= 5) {
    verdict.value = 'Bot'
    closest.value = 'The closest match we can get: that is nice, but that browser costume is flimsy'
  } else if (s >= 3) {
    verdict.value = 'Bot-ish'
    closest.value = 'The closest match we can get: bot, but your spoof almost works'
  } else if (s >= 1) {
    verdict.value = 'Human-ish'
    closest.value = 'The closest match we can get: probably human, just a little weird around the edges'
  } else {
    verdict.value = 'Human'
    closest.value = 'The closest match we can get: suspiciously normal person'
  }

  signals.value = [
    { k: 'Browser', v: uaName(ua) },
    { k: 'User-Agent', v: ua ? 'present' : 'missing' },
    { k: 'WebDriver flag', v: navg.webdriver ? 'yes' : navg.webdriver === false ? 'no' : 'not exposed' },
    { k: 'Languages', v: langs.length ? `${langs.length} reported` : 'none reported' },
    { k: 'Platform', v: navg.platform ? 'present' : 'missing' },
    { k: 'Touch points', v: String(touch) },
    { k: 'Cookies enabled', v: navg.cookieEnabled ? 'yes' : 'no / not reported' },
    { k: 'Do Not Track', v: dntLabel(navg.doNotTrack ?? window.doNotTrack ?? navg.msDoNotTrack) },
    { k: 'Global Privacy Control', v: gpcLabel(navg.globalPrivacyControl) },
    { k: 'Window size', v: window.outerWidth && window.outerHeight ? 'looks normal' : 'weird/missing' },
    { k: 'Network signal', v: 'Checking...' }
  ]

  checkNetwork()
}

onMounted(scan)
</script>

<template>
  <section class="page">
    <h1>are we scan yet</h1>
    <BracketNav :items="nav" />

    <p>This is just a testing page to see if you are well tracked, or bots to test their little spoofing</p>
    <p class="notes">This is handled on your browser locally and we swear we are not doing anything weird about it, see <RouterLink to="/legal/arewescanyet/privacy">here</RouterLink> for the privacy</p>

    <div class="panel result">
      <p class="eyebrow">We think you're a...</p>
      <p class="verdict" :class="{ bot: verdict === 'Bot', maybe: verdict === 'Bot-ish', human: verdict === 'Human' }">
        {{ verdict }}
      </p>
      <p class="closest">{{ closest }}</p>
      <button class="again" type="button" @click="scan">[ scan again ]</button>
    </div>

    <div class="panel">
      <h2>signals your browser hands out anyways</h2>
      <ul class="signals">
        <li v-for="s in signals" :key="s.k">
          <span class="k">{{ s.k }}</span>
          <span class="v">{{ s.v }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.result {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.5rem;
}

.eyebrow {
  font-size: 1rem;
  color: var(--text-muted);
  margin: 0;
}

.verdict {
  font-family: var(--font-mono);
  font-size: clamp(2.2rem, 9vw, 5rem);
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 0;
  color: var(--text);
  overflow-wrap: anywhere;
}

.verdict.human {
  color: #a8f0b8;
}

.verdict.maybe {
  color: #ffd37a;
}

.verdict.bot {
  color: var(--pink);
}

.closest,
.meta {
  margin: 0;
  max-width: 46ch;
}

.closest {
  color: var(--text);
}

.meta {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
}

.again {
  align-self: center;
  margin-top: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text);
  padding: 0.45rem 0.85rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--bg);
  cursor: pointer;
}

.again:hover,
.again:focus-visible {
  border-color: var(--pink-mid);
  color: var(--pink);
  outline: none;
}

.signals {
  list-style: none;
  margin: 0.75rem 0 0;
  padding: 0;
  display: grid;
  gap: 0;
}

.signals li {
  display: grid;
  grid-template-columns: minmax(0, 12rem) minmax(0, 1fr);
  gap: 0.75rem;
  padding: 0.55rem 0;
  padding-left: 0;
  border-bottom: 1px dashed var(--border);
  font-size: 0.82rem;
}

.signals li::before {
  content: none;
}

.signals li:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.k {
  color: var(--text-muted);
  min-width: 0;
}

.v {
  font-family: var(--font-mono);
  color: var(--text);
  min-width: 0;
  overflow-wrap: anywhere;
}

@media (max-width: 640px) {
  .signals li {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.2rem;
  }
}
</style>