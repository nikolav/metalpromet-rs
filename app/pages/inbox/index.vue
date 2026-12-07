<script setup lang="ts">
import { useAuth } from "~/stores/use-auth.store";

definePageMeta({
  context: {
    title: "pages.inbox.title",
    description: "pages.inbox.description",
  },
  layout: "default",
  // middleware: ["authenticated"],
  i18n: false,
});

const auth = useAuth();

// @@eos
</script>

<template>
  <AppBoxPageWrap class="page--inbox">
    <h2>page:inbox</h2>
    <VBtn @click="auth.logout()">logout</VBtn>
    <VBtn
      @click="
        auth.authenticate({
          email: 'admin@nikolav.rs',
          password: 'admin@nikolav.rs',
        })
      "
      >login</VBtn
    >
    <small>
      <pre>[{{ auth.isAuth }}]</pre>
    </small>
  </AppBoxPageWrap>
</template>
