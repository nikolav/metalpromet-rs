<script setup lang="ts">
const props = defineProps<{
  propsLeft?: any;
  propsRight?: any;
}>();

// @@eos
</script>

<template>
  <AppBoxBase
    class="component--AppGridColsAutoFull grid grid-rows-1 grid-cols-[auto_1fr]"
  >
    <AppBoxBase v-bind="props.propsLeft">
      <slot name="left" />
    </AppBoxBase>
    <AppBoxBase v-bind="props.propsRight">
      <slot name="right" />
    </AppBoxBase>
  </AppBoxBase>
</template>
