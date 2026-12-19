<script setup>
defineProps({
  kind: {
    type: String,
    required: true
  }
})
</script>

<template>
  <template v-if="kind === 'delete'">
    <p>
      If you no longer wish to play in this server and want any of your data deleted (or you are a
      parent and your kid played this server and you want it deleted), you can ask us to wipe it per
      your rights under Article 17 of the GDPR (the right to erasure), to do so, include at least
      one of the following when writing the email so we can find you:
    </p>
    <ul class="rules">
      <li>Minecraft Java username or Java UUID, or</li>
      <li>Bedrock: Xbox gametag, or Xbox profile link whose profile provides an Xbox gametag</li>
    </ul>
    <p>
      Once it's done, an attachment will be given to your email confirming that data was deleted
      from the database, from your player's data on the server (including data from
      leaderboards), and any of your plots. Use this carefully, as you might lose all of your
      progress
    </p>
    <p>
      When your data is deleted, it is deleted from the server, but not from Minehut's network,
      where the server is hosted, if you wish to delete your data from Minehut's network too, you
      must contact them or contact GamerSafer (which owns Minehut):
    </p>
    <ul class="rules">
      <li>
        Minehut (the server service):
        <a class="link" href="mailto:support@minehut.com">support@minehut.com</a>
      </li>
      <li>
        GamerSafer (which owns Minehut):
        <a class="link" href="https://www.gamersafer.com/contact" target="_blank" rel="noopener">
          gamersafer.com/contact
        </a>
      </li>
    </ul>
    <p>
      But your data isn't deleted and that's it, those can be created again if any of those 2
      things happen:
    </p>
    <ul class="rules">
      <li>You wish (or your kid) to go back into the server</li>
      <li>
        Minehut brings you back to the server using the "Join a Random Server" in the "Find a
        Server" item
      </li>
    </ul>
    <p>
      Email abusereports@ehis.gay and tell the right you want to use per this page. We answer
      legally within one month, or very fast (usually between 2-6 days, but no estimated ETA if
      the owner can't see the emails).
    </p>
  </template>

  <template v-else-if="kind === 'copy'">
    <p>
      You can, at any moment, ask for your data and we give it to you as an attachment to your
      email address, per your right of access under Article 15 of the GDPR. when you email
      abusereports@ehis.gay
    </p>
    <p>
      Email and tell the right you want to use per this page. We answer legally within one month,
      or very fast (usually between 2-6 days, but no estimated ETA if the owner can't see the
      emails)
    </p>
  </template>

  <template v-else-if="kind === 'staff'">
    <ol class="rules">
      <li>Be in the server for <strong>14 days</strong></li>
      <li>You need to be <strong>16</strong> for being a staff and submitting the forum</li>
    </ol>
    <p>
      When you meet the above, go
      <a class="link" href="https://plots.ehis.gay/staffapply" target="_blank" rel="noopener">here</a>
    </p>
    <p class="note">
      If you are not 16 you shouldn't take this forum, if you lie about your age, you are denied
      from making new staff applications until you actually become 16 years old
    </p>
  </template>

  <template v-else-if="kind === 'unban'">
    <p>
      If you want to appeal your ban, visit the appeal page
      <a class="link" href="https://plots.ehis.gay/appeal" target="_blank" rel="noopener">here</a>, as it is the only way we can
      take a look at your decision before seeing if we can unban you or not
    </p>
    <p class="note">
      Be warned that bans from: Rule 2 (NSFW) and Rule 6/7 (server stability) will NOT be accepted
    </p>
  </template>
</template>