<script setup lang="ts">
import { tryOnMounted } from "@vueuse/core";
import { useDisplay } from "vuetify";

import { useDocs } from "~/composables/docs/use-docs";

const { $$, $dt } = useNuxtApp();
const d = useDisplay();

const dd = useDocs("inquiries");
const dataSortedDateDesc = computed(() =>
  $$.sortBy(dd.data.value, "[@].seconds").reverse(),
);

const fromNow = (node: any) =>
  $dt.dayjs.unix(Number($$.get(node, "[@].seconds"))).fromNow(true);

tryOnMounted(() => {
  dd.start();
});

// @@eos
</script>

<template>
  <AppBoxPageWrap class="page--inbox-index !pb-24">
    <VDataIterator
      :items="dataSortedDateDesc"
      :items-per-page="-1"
      item-value="id"
    >
      <template #no-data>
        <pre>(nema poruka)</pre>
      </template>
      <template #default="cx">
        <AppBoxBase class="__spacer__ space-y-5">
          <VCard v-for="node in cx.items" :key="`${node.raw.id}`">
            <VCardItem>
              <template #append>
                <VBtn
                  icon
                  rounded="circle"
                  size="small"
                  variant="plain"
                  color="error"
                >
                  <IconX icon="mdi:delete" size="1.22rem" class="opacity-50" />
                  <VMenu
                    location="center"
                    activator="parent"
                    close-on-content-click
                    scroll-strategy="close"
                  >
                    <VBtn
                      color="error"
                      size="x-large"
                      @click="dd.rm(node.raw.id)"
                    >
                      <template #prepend>
                        <IconX
                          icon="mdi:delete-empty"
                          size="1.5rem"
                          class="opacity-50 -scale-x-100"
                        />
                      </template>
                      <span class="ms-n1">Obriši?</span>
                    </VBtn>
                  </VMenu>
                </VBtn>
              </template>
              <VCardSubtitle class="text-caption font-italic opacity-50">{{
                fromNow(node.raw)
              }}</VCardSubtitle>
              <VCardTitle class="font-weight-bold">
                {{ $$.get(node.raw, "data.name") }}
              </VCardTitle>
            </VCardItem>
            <VCardText class="text-body-2 pt-2">
              <p class="text-pre-wrap">{{ $$.get(node.raw, "data.body") }}</p>
            </VCardText>
            <VCardActions
              v-if="
                $$.some([
                  $$.get(node.raw, 'data.phone'),
                  $$.get(node.raw, 'data.email'),
                ])
              "
              class="pa-5"
              :class="{ 'd-flex flex-col !items-start !gap-4': d.mobile.value }"
            >
              <VChip
                v-if="$$.get(node.raw, 'data.phone')"
                link
                color="success"
                size="large"
                elevation="1"
                :href="`tel:${$$.get(node.raw, 'data.phone')}`"
                @click.stop
              >
                <template #prepend>
                  <IconX icon="mdi:phone" size="1.33rem" />
                </template>
                <span class="ps-1">{{ $$.get(node.raw, "data.phone") }}</span>
              </VChip>
              <VChip
                v-if="$$.get(node.raw, 'data.email')"
                link
                color="success"
                size="large"
                elevation="1"
                :href="`mailto:${$$.get(node.raw, 'data.email')}`"
                @click.stop
              >
                <template #prepend>
                  <IconX icon="mdi:at" size="1.33rem" />
                </template>
                <span class="ps-1">{{ $$.get(node.raw, "data.email") }}</span>
              </VChip>
            </VCardActions>
          </VCard>
        </AppBoxBase>
      </template>
    </VDataIterator>
    <small v-if="false">
      <pre>{{ dd.data.value }}</pre>
    </small>
  </AppBoxPageWrap>
</template>
