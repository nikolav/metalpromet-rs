<script setup lang="ts">
// <AppUtilVuetifyConfig />
definePageMeta({
  context: {
    title: "pages.demo.title",
    description: "pages.demo.description",
  },
  layout: "default",
  // middleware: ["auth"],
  // validate: (route) => {},
  i18n: false,
});

// @@eos
</script>

<template>
  <AppBoxPageWrap class="page--demo">
    <h2 class="text-center">strana:demo 🚧</h2>
    <AppDemoIconsVuetifyBuiltins />
  </AppBoxPageWrap>
</template>
