<script setup lang="ts">
const props = defineProps<{
  propsTop?: any;
  propsBottom?: any;
}>();

// @@eos
</script>

<template>
  <AppBoxBase
    class="component--AppGridRowsAutoFull grid grid-cols-1 rows-auto-fill gap-0"
  >
    <AppBoxBase v-bind="props.propsTop">
      <slot name="top" />
    </AppBoxBase>
    <AppBoxBase v-bind="props.propsBottom">
      <slot />
    </AppBoxBase>
  </AppBoxBase>
</template>

<style lang="scss" scoped>
.rows-auto-fill {
  grid-template-rows: auto 1fr;
}
</style>
