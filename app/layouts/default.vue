<script setup lang="ts">
import { useDisplay } from "vuetify";

const { $$ } = useNuxtApp();
const route = useRoute();
const d = useDisplay();

const showFooter = computed(
  () => true !== $$.get(route.meta, "context.appFooterHidden"),
);

// @@eos
</script>
<template>
  <AppBoxLayoutWrap class="layout--default">
    <AppNavAppBar :location="d.smAndUp.value ? 'top' : 'bottom'" />
    <VMain>
      <slot />
      <AppFooterMain v-if="showFooter" />
    </VMain>
  </AppBoxLayoutWrap>
</template>
