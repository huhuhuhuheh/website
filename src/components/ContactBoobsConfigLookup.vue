<script setup>
import { ref } from 'vue'

const name = ref('')
const busy = ref(false)
const status = ref('')

function dashedUuid(value) {
  const raw = value.replace(/-/g, '').toLowerCase()
  return `${raw.slice(0, 8)}-${raw.slice(8, 12)}-${raw.slice(12, 16)}-${raw.slice(16, 20)}-${raw.slice(20)}`
}

async function loadConfig() {
  if (busy.value) return
  busy.value = true
  status.value = ''

  try {
    const input = name.value.trim()
    if (!input) throw new Error('put a player name first')

    let uuid = ''
    let resolvedName = input

    if (
      /^[0-9a-f]{32}$/i.test(input) ||
      /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(input)
    ) {
      uuid = dashedUuid(input)
    } else {
      const profileResponse = await fetch(
        `https://api.mojang.com/users/profiles/minecraft/${encodeURIComponent(input)}`
      )
      if (profileResponse.status === 404) throw new Error('no mojang profile found for that name')
      if (!profileResponse.ok) throw new Error(`could not resolve name (${profileResponse.status})`)
      const profile = await profileResponse.json()
      if (!profile?.id) throw new Error('mojang did not return a uuid')
      resolvedName = profile.name || input
      uuid = dashedUuid(profile.id)
    }

    const configResponse = await fetch(
      `https://api.ehis.gay/v1/boobs?uuid=${encodeURIComponent(uuid)}`
    )
    if (configResponse.status === 404) throw new Error('no stored boobs config for that uuid')
    if (!configResponse.ok) throw new Error(`could not fetch config (${configResponse.status})`)
    const payload = await configResponse.json()
    const config = payload?.[uuid]
    if (!config) throw new Error('api did not return config values')

    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${resolvedName}-${uuid}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)

    status.value = `downloaded ${resolvedName}'s config (${uuid})`
  } catch (error) {
    status.value = error instanceof Error ? error.message : 'something went wrong'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="lookup">
    <div class="lookup-row">
      <input
        v-model="name"
        type="text"
        placeholder="player name"
        aria-label="player name"
        @keyup.enter="loadConfig"
      />
      <button type="button" :disabled="busy" @click="loadConfig">
        {{ busy ? 'loading...' : 'get config json' }}
      </button>
    </div>
    <p v-if="status" class="lookup-status" :class="{ ok: status.startsWith('downloaded') }">
      {{ status }}
    </p>
  </div>
</template>

<style scoped>
.lookup {
  display: grid;
  gap: 0.35rem;
  margin: 0.5rem 0;
}

.lookup-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

input,
button {
  min-width: 0;
  padding: 0.4rem 0.5rem;
  border: 1px solid var(--border-hi);
  border-radius: 6px;
  background: var(--bg);
  color: var(--text);
  font: inherit;
}

input {
  flex: 1 1 12rem;
}

button {
  cursor: pointer;
  color: var(--pink);
}

button:disabled {
  cursor: wait;
  opacity: 0.6;
}

.lookup-status {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  color: var(--pink-mid);
}

.lookup-status.ok {
  color: var(--green);
}
</style>