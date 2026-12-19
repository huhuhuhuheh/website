<script setup>
import { computed, ref, watch } from 'vue'
import BracketNav from '../components/BracketNav.vue'
import ContactBoobsAnswers from '../components/ContactBoobsAnswers.vue'
import ContactIdAnswers from '../components/ContactIdAnswers.vue'
import ContactJustPlotsAnswers from '../components/ContactJustPlotsAnswers.vue'
import ContactLegalAnswer from '../components/ContactLegalAnswer.vue'
import { nav } from '../data/nav'

const whatOptions = [
  { value: '', label: 'select one...' },
  { value: 'delete', label: 'I want to delete my data from you!' },
  { value: 'legal', label: 'How do i send a legal/DMCA notice' },
  { value: 'copy', label: 'Have a copy of my data' },
  { value: 'staff', label: 'I want to be staff! how?' },
  { value: 'unban', label: 'I want to appeal my ban, it was unfair!' }
]

const fromOptions = [
  { value: '', label: 'select one...' },
  { value: 'id', label: 'id.ehis.gay' },
  { value: 'justplots', label: 'JustPlots' },
  { value: 'boobs', label: 'Boobs Sync' },
  { value: 'legal', label: 'Just a DMCA/Legal notice' }
]

const what = ref('')
const from = ref('')

const validPairs = new Set([
  'delete:id',
  'copy:id',
  'legal:id',
  'delete:justplots',
  'copy:justplots',
  'staff:justplots',
  'unban:justplots',
  'delete:boobs',
  'copy:boobs',
  'legal:legal'
])

watch(what, (value) => {
  if (!value) return
  if (value === 'staff' || value === 'unban') {
    from.value = 'justplots'
    return
  }
  if (value === 'legal' && from.value && !validPairs.has(`legal:${from.value}`)) {
    from.value = 'legal'
    return
  }
  if (from.value && !validPairs.has(`${value}:${from.value}`)) from.value = ''
})

watch(from, (value) => {
  if (!value) return
  if (value === 'legal') {
    what.value = 'legal'
    return
  }
  if (what.value && !validPairs.has(`${what.value}:${value}`)) what.value = ''
})

function isWhatDisabled(value) {
  if (!value || !from.value) return false
  return !validPairs.has(`${value}:${from.value}`)
}

function isFromDisabled(value) {
  if (!value || !what.value) return false
  return !validPairs.has(`${what.value}:${value}`)
}

const answers = {
  'delete:id': { component: ContactIdAnswers, kind: 'delete' },
  'copy:id': { component: ContactIdAnswers, kind: 'copy' },
  'legal:id': { component: ContactIdAnswers, kind: 'legal' },
  'delete:justplots': { component: ContactJustPlotsAnswers, kind: 'delete' },
  'copy:justplots': { component: ContactJustPlotsAnswers, kind: 'copy' },
  'staff:justplots': { component: ContactJustPlotsAnswers, kind: 'staff' },
  'unban:justplots': { component: ContactJustPlotsAnswers, kind: 'unban' },
  'delete:boobs': { component: ContactBoobsAnswers, kind: 'delete' },
  'copy:boobs': { component: ContactBoobsAnswers, kind: 'copy' }
}

const answer = computed(() => {
  if (!what.value || !from.value) return null
  if (from.value === 'legal') return { component: ContactLegalAnswer, kind: 'legal' }
  return answers[`${what.value}:${from.value}`] || null
})
</script>

<template>
  <section class="page contact">
    <h1>contact</h1>
    <div class="nav-center">
      <BracketNav :items="nav" />
    </div>

    <div class="panel intro">
      <p>If you want to contact for anything here's all what you can do</p>
      <p>
        If you want to be private between you and i, the best is emailing
        <a class="link" href="mailto:me@ehis.gay">me@ehis.gay</a>, however depending on your email
        client they might see it! (so be cautious!)
      </p>
      <p>
        If you are here for extension support inquieres (excluding spam) email
        <a class="link" href="mailto:extensions@ehis.gay">extensions@ehis.gay</a> instead
      </p>
      <p>
        If you are here because you found a bug in one of my mods, join the
        <a class="link" href="https://discord.gg/avDe4gAP4w" target="_blank" rel="noopener">
          support server
        </a>
        and make a thread! but please don't put private or other stuff here
      </p>
      <p>If you are here of anything else, select what you need and we will tell you the best thing</p>
      <p>
        For legal dmca/lawyer part email
        <a class="link" href="mailto:abusereports@ehis.gay">abusereports@ehis.gay</a>, if you email
        this address with a DMCA complaint, you agree to the DMCA notice from the website/Eh's New
        Tab's DMCA notice
      </p>
    </div>

    <div class="panel helper">
      <h2>what do you need?</h2>
      <div class="fields">
        <label class="field">
          <span>What:</span>
          <select v-model="what">
            <option
              v-for="item in whatOptions"
              :key="item.value"
              :value="item.value"
              :disabled="isWhatDisabled(item.value)"
            >
              {{ item.label }}
            </option>
          </select>
        </label>
        <label class="field">
          <span>from:</span>
          <select v-model="from">
            <option
              v-for="item in fromOptions"
              :key="item.value"
              :value="item.value"
              :disabled="isFromDisabled(item.value)"
            >
              {{ item.label }}
            </option>
          </select>
        </label>
      </div>

      <div v-if="answer" class="answer">
        <component :is="answer.component" :kind="answer.kind" />
      </div>
      <p v-else class="hint">pick a what and a from, and the answer will show up here</p>
    </div>
  </section>
</template>

<style scoped>
.contact {
  align-items: center;
  text-align: center;
}

.contact h1 {
  align-self: flex-start;
  text-align: left;
}

.nav-center {
  display: flex;
  justify-content: flex-start;
  align-self: stretch;
  width: 100%;
}

.panel {
  width: min(100%, 760px);
}

.intro,
.helper {
  gap: 0.6rem;
  text-align: left;
}

.link {
  color: var(--pink);
}

.fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.field {
  display: grid;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-dim);
}

select {
  width: 100%;
  padding: 0.45rem 0.55rem;
  border: 1px solid var(--border-hi);
  border-radius: 8px;
  background: var(--bg-alt);
  color: var(--text);
  font: inherit;
}

.answer {
  margin-top: 0.4rem;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--bg-alt);
  font-size: 0.78rem;
  line-height: 1.6;
}

.answer :deep(.link) {
  color: var(--pink);
}

.answer :deep(.note) {
  color: var(--pink-mid);
  font-size: 0.72rem;
}

.answer :deep(.h) {
  margin-top: 0.75rem;
  font-size: 0.78rem;
}

.answer :deep(.rules) {
  padding-left: 1.2rem;
}

.answer :deep(ol.rules) {
  list-style: decimal;
  margin-left: 1rem;
}

.answer :deep(ol.rules li) {
  padding-left: 0.25rem;
}

.answer :deep(ol.rules li::before) {
  content: none;
}

.answer :deep(ul),
.answer :deep(ol) {
  margin: 0.35rem 0;
}

.answer :deep(p) {
  margin: 0.35rem 0;
}

.hint {
  font-size: 0.72rem;
  color: var(--text-muted);
}

@media (max-width: 560px) {
  .fields {
    grid-template-columns: 1fr;
  }
}
</style>