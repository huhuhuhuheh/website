<script setup>
import ContactBoobsConfigLookup from './ContactBoobsConfigLookup.vue'

defineProps({
  kind: {
    type: String,
    required: true
  }
})
</script>

<template>
  <template v-if="kind === 'delete' || kind === 'legal'">
    <p>
      Use the <strong>Booba Sync</strong> key in game to open the sync screen and click on
      <strong>Opt-out</strong> to open the page and click on <strong>Delete my config</strong>,
      if the page doesn't load click the <strong>want to opt-out here?</strong> button
    </p>
  </template>

  <template v-else-if="kind === 'copy'">
    <p>
      If the UUID is the same, the configuration will be recovered, however if you have lost access
      to your account you can fetch your previous name by its UUID using the format:
      <a
        class="link"
        href="https://api.ehis.gay/v1/boobs?uuid=%3Cuuid%3E"
        target="_blank"
        rel="noopener"
      >
        https://api.ehis.gay/v1/boobs?uuid=&lt;uuid&gt;
      </a>
    </p>
    <p>
      The v1 JSON response is keyed by UUID, like
      <code>{"&lt;uuid&gt;": {"bust_size": ..., "voice_pitch": ...}}</code>. Copy only the JSON
      object inside that UUID key into
      <code>config\FemaleGenderMod\local_overrides\&lt;uuid&gt;.json</code>. That file stores anything
      past the mod's limits and loads them on reboot, so the values persist. If a config is within
      the normal values, the whole file is deleted instead
    </p>
    <p>
      Or if you don't want to do that, then put your previous player name here so we will save it to
      the new configuration for your new name
    </p>
    <ContactBoobsConfigLookup />
  </template>
</template>