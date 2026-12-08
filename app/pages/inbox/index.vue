<script setup lang="ts">
import { useDisplay } from "vuetify";
import { useDocs } from "~/composables/docs/use-docs";

import { useAuth } from "~/stores/use-auth.store";

definePageMeta({
  context: {
    title: "pages.inbox.title",
    description: "pages.inbox.description",
    appFooterHidden: true,
  },
  layout: "default",
  middleware: ["authenticated"],
  i18n: false,
});

const d = useDisplay();
const auth = useAuth();
const dd = useDocs("inquiries");
const ddChatDev = useDocs("dev", "chats");

const refToolbar = useTemplateRef("ref-3e23e643-3d06-5aaa-bd76-4093441e4f5e");
const hToolbar = computed(() => refToolbar.value?.height ?? 0);

tryOnMounted(() => {
  dd.start();
  ddChatDev.start();
});

// @@eos
</script>

<template>
  <AppBoxPageWrap class="page--inbox">
    <VNavigationDrawer v-if="false" elevation="1" floating :width="255" tile>
      <VList nav variant="flat">
        <VListItem
          v-for="item in [
            {
              icon: {
                icon: 'material-symbols:inbox',
                props: {},
              },
              label: 'Inbox',
              to: { name: 'inbox-index' },
            },
            {
              icon: {
                icon: 'mdi:chat',
                props: {},
              },
              label: 'Ćaskanje',
              to: { name: 'inbox-index-chat' },
            },
          ]"
          rounded="pill"
          link
          exact
          class="ps-4"
          :to="item.to"
        >
          <AppBoxFlex class="items-center gap-5 cursor-pointer">
            <IconX
              :icon="item.icon.icon"
              size="1.5rem"
              class="opacity-50"
              v-bind="item.icon.props"
            />
            <span>
              {{ item.label }}
            </span>
          </AppBoxFlex>
        </VListItem>
      </VList>
    </VNavigationDrawer>
    <AppBoxBase class="position-relative">
      <AppProvidesElementSize
        ref="ref-3e23e643-3d06-5aaa-bd76-4093441e4f5e"
        class="position-fixed end-0 z-[1] w-100"
      >
        <VToolbar elevation="1" class="*ps-4" color="surface-variant" flat tile>
          <VToolbarItems class="*gap-2">
            <VBtn
              variant="text"
              class="pe-8"
              :to="{ name: 'inbox-index' }"
              exact
            >
              <VBadge
                color="info"
                location="end"
                :content="$$.size(dd.data.value)"
                floating
                :offset-x="1"
              >
                <IconX
                  icon="material-symbols:mail"
                  size="1.5rem"
                  class="opacity-50 d-inline-block"
                />
              </VBadge>
            </VBtn>

            <VBtn
              variant="text"
              class="pe-8"
              :to="{ name: 'inbox-index-chat' }"
              exact
            >
              <VBadge
                color="info"
                location="end"
                :content="$$.size(ddChatDev.data.value)"
                floating
                :offset-x="1"
              >
                <IconX
                  icon="mdi:chat"
                  size="1.5rem"
                  class="opacity-50 d-inline-block"
                />
              </VBadge>
            </VBtn>
          </VToolbarItems>
          <VSpacer />
          <VCardItem>
            <template v-if="d.smAndUp.value" #prepend>
              <IconX
                icon="material-symbols:inbox"
                size="1.5rem"
                class="opacity-50"
              />
            </template>
            <VCardTitle class="font-weight-bold">
              <span>Inbox</span>
            </VCardTitle>
          </VCardItem>
          <VSpacer />
          <VToolbarItems>
            <VBtn @click.stop="auth.logout()">
              <IconX
                icon="material-symbols:logout"
                size="1.5rem"
                class="opacity-50"
              />
              <VTooltip text="Izlaz" theme="dark" />
            </VBtn>
          </VToolbarItems>
        </VToolbar>
      </AppProvidesElementSize>
      <AppBoxBase :style="{ 'padding-top': `calc(${hToolbar}px + 1em)` }">
        <VContainer max-width="70ch">
          <NuxtPage />
        </VContainer>
      </AppBoxBase>
    </AppBoxBase>
  </AppBoxPageWrap>
</template>
