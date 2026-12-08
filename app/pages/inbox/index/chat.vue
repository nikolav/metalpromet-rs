<script setup lang="ts">
import { useScroll, tryOnMounted } from "@vueuse/core";
import { useObservable } from "@vueuse/rxjs";
import { z } from "zod";

import { useDocs } from "~/composables/docs/use-docs";
import { useForm } from "~/composables/forms/use-form";
import { useToggleFlag } from "~/composables/utils/use-toggle-flag";
import { useAuth } from "~/stores/use-auth.store";

// app
const { $$, $dt, $elRoot$ } = useNuxtApp();
const unameLocal = useLocalStorage($$.config("keys.UNAME_LOCAL")!, "", {
  initOnMounted: true,
});

// vars, models
const toggleMessagePopup = useToggleFlag();

// elements, refs
const elRoot = useObservable($elRoot$);
const elRootScroll = useScroll(elRoot, {
  behavior: "smooth",
});
const elRootScrollToBottom = async () => {
  await nextTick();
  // recalculate dimensions after DOM updates
  elRootScroll.measure();
  if (!$$.isPresent(elRoot.value)) return;
  elRootScroll.y.value = elRoot.value.scrollHeight;
};

// crud
const auth = useAuth();
const dd = useDocs("dev", "chats");
const form = useForm(
  "FORM:4ca60df1-c408-5cb3-b178-de549f0cb473",
  {
    name: z.string().min(1),
    content: z.string().min(1),
  },
  {
    onSubmit: async (msg) => {
      try {
        await dd.commit({
          uid: `${uid.value}`,
          name: `${msg.name}`,
          content: `${msg.content}`,
        });

        if (!dd.ps.success.value) {
          throw dd.ps.error.value;
        }

        // clear.close message @success
        toggleMessagePopup.off();
        nextTick(() => {
          form.field.content!.value = "";
        });
      } catch (error) {
        $$.onDebug({ "@error:chats:dev": error });
      } finally {
        nextTick(elRootScrollToBottom);
      }
    },
  },
);

// reactive vars, computed
const ddDateSortedDesc = computed(() =>
  $$.sortBy(dd.data.value, "[@].seconds"),
);
const uid = computed(() => auth.account?.id);

// utils
const fromNow = (node: any) =>
  $dt.dayjs.unix(Number($$.get(node, "[@].seconds"))).fromNow(true);
const ownsItem = (node: any) => uid.value === $$.get(node, "data.uid");

// effects
watchEffect(() => {
  unameLocal.value = `${form.field.name?.value ?? ""}`;
});

// lifecycle
tryOnMounted(async () => {
  // start trackong chat messages
  await dd.start();

  // init .name field
  form.field.name!.value = unameLocal.value;

  // scroll chat bottom after render
  nextTick(() => {
    setTimeout(elRootScrollToBottom, 489);
  });
});

// @@eos
</script>

<template>
  <AppBoxPageWrap class="page--inbox-chat !pb-40">
    <VDataIterator
      :items="ddDateSortedDesc"
      item-value="id"
      :items-per-page="-1"
    >
      <template #no-data>
        <pre>(nema poruka)</pre>
      </template>
      <template #default="cx">
        <AppBoxBase class="__spacer__ space-y-5">
          <VCard
            v-for="node in cx.items"
            :key="`${node.raw.id}`"
            :color="ownsItem(node.raw) ? undefined : 'surface-variant'"
            :variant="ownsItem(node.raw) ? undefined : 'flat'"
          >
            <VCardItem>
              <template v-if="ownsItem(node.raw)" #append>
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
              <VCardSubtitle
                class="text-caption font-italic opacity-50 !font-app-mono"
                >{{ fromNow(node.raw) }}</VCardSubtitle
              >
            </VCardItem>
            <VCardText class="!font-app-base">
              <p class="text-pre-wrap">
                {{ $$.get(node.raw, "data.content") }}
              </p>
            </VCardText>
            <VCardItem>
              <VCardTitle class="text-caption opacity-50 *ps-2">
                <span>{{ $$.get(node.raw, "data.name") }}</span>
              </VCardTitle>
            </VCardItem>
          </VCard>
        </AppBoxBase>
      </template>
    </VDataIterator>
    <small v-if="false">
      <pre>{{ ddDateSortedDesc }}</pre>
    </small>
    <VFab
      location="bottom end"
      rounded="circle"
      app
      size="large"
      appear
      color="surface"
      icon
      elevation="5"
      class="!-translate-x-5 !-translate-y-5"
    >
      <IconX
        icon="mdi:send"
        size="1.66rem"
        class="-rotate-45 -translate-y-[2px] translate-x-[2px]"
      />
      <VMenu
        activator="parent"
        :close-on-content-click="false"
        :offset="[16, 0]"
        v-model="toggleMessagePopup.isActive.value"
      >
        <VForm @submit.prevent="form.handle">
          <VCard :width="320" :max-height="412">
            <VCardItem class="pa-0">
              <template #prepend>
                <IconX
                  icon="mdi:chat"
                  size="1.22rem"
                  class="opacity-[.1] ms-3"
                />
              </template>
              <template #append>
                <VBtn
                  @click.stop="toggleMessagePopup.off"
                  icon
                  rounded="circle"
                  variant="plain"
                >
                  <IconX icon="$close" />
                </VBtn>
              </template>
            </VCardItem>
            <VTextField
              name="name"
              hide-details
              flat
              tile
              variant="plain"
              class="pb-2"
              placeholder="Ime"
              single-line
              v-model="form.field.name!.value"
            >
              <template #prepend-inner>
                <IconX
                  icon="mdi:account"
                  size="1.5rem"
                  class="ms-3 me-1 opacity-[.22]"
                />
              </template>
            </VTextField>
            <VTextarea
              name="content"
              hide-details
              variant="plain"
              flat
              tile
              auto-grow
              placeholder="Poruka"
              rows="4"
              v-model="form.field.content!.value"
            >
              <template #prepend-inner>
                <IconX
                  icon="mdi:feather"
                  size="1.5rem"
                  class="ms-3 me-1 opacity-[.22]"
                />
              </template>
            </VTextarea>
            <VCardActions class="justify-center pa-5">
              <VBtn
                size="large"
                variant="elevated"
                color="primary"
                @click.stop
                type="submit"
                :disabled="!form.valid.value"
                class="!normal-case ps-3 pe-5"
              >
                <template #prepend>
                  <IconX
                    icon="$complete"
                    size="1.5rem"
                    class="!opacity-[.33]"
                  />
                </template>
                <span>Pošalji</span>
              </VBtn>
            </VCardActions>
          </VCard>
        </VForm>
      </VMenu>
    </VFab>
  </AppBoxPageWrap>
</template>
<style lang="scss" scoped>
.ax {
  text-transform: none;
}
</style>
