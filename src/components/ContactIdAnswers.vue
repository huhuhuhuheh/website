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
      <strong>erasure:</strong> you can at any time, by visiting
      <a class="link" href="https://id.ehis.gay/dashboard?section=account" target="_blank" rel="noopener">here</a>, delete your account
      and everything on it, with no way to recover this data after it's gone, per your right to
      erasure under
      <a class="link" href="https://gdpr-info.eu/art-17-gdpr/" target="_blank" rel="noopener">Article 17 of the GDPR</a>,
      by clicking "Delete my account" under Delete account. you can as well make a backup of your
      stuff before it gets deleted, and you can also just ask us to delete it for you
    </p>
    <p>
      <strong>how to use these rights:</strong> email abusereports@ehis.gay and say which one you want
      to use. we answer legally within one month, or much faster (usually a couple days, if the owner
      can see the inbox)
    </p>
  </template>

  <template v-else-if="kind === 'copy'">
    <p>
      <strong>copy of your data:</strong> you can at any time, by visiting
      <a class="link" href="https://id.ehis.gay/dashboard?section=account" target="_blank" rel="noopener">here</a>, request your account
      details by yourself (under Data) per your right of access under
      <a class="link" href="https://gdpr-info.eu/art-15-gdpr/" target="_blank" rel="noopener">Article 15 of the GDPR</a>,
      by clicking "Download my data", and it is easy as that. if you don't have access to your
      dashboard we can send it to your email (but careful, if you're on some corporate email, their
      snoopy little scanners can peek at the content before you even do, though the download
      redacts the juicy bits)
    </p>
    <p>
      <strong>how to use these rights:</strong> email abusereports@ehis.gay and say which one you want
      to use. we answer legally within one month, or much faster (usually a couple days, if the owner
      can see the inbox)
    </p>
  </template>

  <template v-else-if="kind === 'legal'">
    <p class="note">
      legal note: we can only disable the login for the app. the actual website or app itself
      stays up, we don't control that
    </p>
    <p>
      when you email abusereports@ehis.gay, please make use of one of the two below, depending on
      what's going on:
    </p>
    <h2 class="h">DMCA:</h2>
    <ul class="rules">
      <li>
        the app contains or steals code, text, art or other material from your property and uses
        id.ehis.gay as its login gate
      </li>
      <li>the app redistributes your copyrighted work as if it were its own</li>
      <li>
        the app uses your copyrighted work as its logo, the image you see next to it on the
        id.ehis.gay login and consent pages
      </li>
      <li>
        the app's name or description on id.ehis.gay misrepresents or rips off your copyrighted
        material
      </li>
    </ul>
    <h2 class="h">Trademarks:</h2>
    <ul class="rules">
      <li>
        the app contains or uses your trademark's logo without proper credit, and in most cases
        (optionally) the login at id.ehis.gay uses that logo as well
      </li>
      <li>the id.ehis.gay login page uses your name or mark for that app</li>
      <li>the app's name is your trademark (or confusingly similar to it) without permission</li>
      <li>
        the app pretends to be official or endorsed by you (false affiliation), using your brand
        to pull people in
      </li>
    </ul>
    <h2 class="h">what to include:</h2>
    <p>when you email abusereports@ehis.gay, include the following:</p>
    <ul class="rules">
      <li>your complaint / business name (the holder's name)</li>
      <li>an email for us to reach you, in case of a dispute</li>
      <li>a reason for disabling the app, in a short paragraph (this gets shown to the app owner)</li>
      <li>
        for a DMCA, a good-faith belief that it's actually a copyright violation (and for a
        trademark, that it's actually a trademark violation)
      </li>
    </ul>
    <p>
      and one thing: don't file a DMCA notice for a trademark issue (or the other way around),
      pick the one that actually applies, it makes everyone's life easier.
    </p>
    <h2 class="h">what happens next:</h2>
    <p>
      when we get your email and verify it, we disable the app and let its owner know, the owner
      can dispute it at any time, and if they do, you get an email (if you provided an email in
      case of a dispute) with a link to resolve the matter yourself, where you pick to either let
      the app stay up or take it to legal action.
    </p>
    <p>
      by the way: we are NOT your lawyers and this is not legal advice, if this is going to be a
      serious thing, get an actual attorney.
    </p>
  </template>
</template>