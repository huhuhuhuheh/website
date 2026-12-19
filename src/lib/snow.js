import { computed, ref } from 'vue'

const KEY = 'ehis:snow-forever'

function readOverride() {
  try {
    const value = localStorage.getItem(KEY)
    if (value === '1') return true
    if (value === '0') return false
  } catch {
  }
  return null
}

export const SnowOverride = ref(readOverride())

let instance = null
let loading = null
let token = 0

function isSnowSeason() {
  const now = new Date()
  const month = now.getMonth()
  const day = now.getDate()
  return month === 11 || (month === 0 && day >= 1 && day <= 4)
}

export const SnowActive = computed(() => SnowOverride.value ?? isSnowSeason())

function destroy() {
  if (instance) {
    instance.destroy()
    instance = null
  }
}

function loadSnowflakes() {
  if (globalThis.Snowflakes) return Promise.resolve(globalThis.Snowflakes)
  if (loading) return loading

  loading = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-ehis-snowflakes]')
    if (existing) {
      if (globalThis.Snowflakes) {
        loading = null
        resolve(globalThis.Snowflakes)
        return
      }
      existing.addEventListener('load', () => {
        loading = null
        resolve(globalThis.Snowflakes)
      }, { once: true })
      existing.addEventListener('error', () => {
        loading = null
        reject(new Error('snowflakes failed to load'))
      }, { once: true })
      return
    }

    const script = document.createElement('script')
    script.src = '/src/snowflakes.js'
    script.dataset.ehisSnowflakes = ''
    script.onload = () => {
      loading = null
      resolve(globalThis.Snowflakes)
    }
    script.onerror = () => {
      loading = null
      reject(new Error('snowflakes failed to load'))
    }
    document.head.appendChild(script)
  })

  return loading
}

async function sync() {
  const run = ++token
  if (!SnowActive.value) {
    destroy()
    return
  }

  try {
    const Snowflakes = await loadSnowflakes()
    if (run !== token || !SnowActive.value) return
    if (!Snowflakes || !Snowflakes.hasSupport() || instance) return

    instance = new Snowflakes({
      color: '#ffffff',
      count: 48,
      speed: 1.2,
      rotation: true,
      minOpacity: 0.4,
      maxOpacity: 0.9,
      minSize: 8,
      maxSize: 22,
      wind: true,
      zIndex: 8000
    })
  } catch {
  }
}

export function setSnowForever(value) {
  SnowOverride.value = Boolean(value)
  try {
    localStorage.setItem(KEY, SnowOverride.value ? '1' : '0')
  } catch {
  }
  sync()
}

export function initSnow() {
  sync()
}