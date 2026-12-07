<script setup lang="ts">
import { useTheme } from "vuetify";
import { z } from "zod";

import { useForm } from "~/composables/forms/use-form";
import { useToggleFlag } from "~/composables/utils/use-toggle-flag";
import { useAuth } from "~/stores/use-auth.store";

definePageMeta({
  context: {
    title: "pages.auth.title",
    description: "pages.auth.description",
  },
  layout: "default",
  // middleware: ["auth"],
  // validate: (route) => {},
  i18n: false,
});

const { $$ } = useNuxtApp();
const auth = useAuth();
const theme = useTheme();

const togglePasswordHidden = useToggleFlag(true);
const toggleSnackbarOnAuthError = useToggleFlag();

const form = useForm(
  "71b755af-6d82-5a2e-8735-8a8a8bc4680b",
  {
    email: z.email(),
    password: z.string().min(1),
  },
  {
    onSubmit: async (creds: any) => {
      try {
        await auth.authenticate(creds);
        if (!auth.status.success) {
          throw auth.status.error;
        }
      } catch (error) {
        $$.onDebug({ "@error:auth": error });
        toggleSnackbarOnAuthError.on();
      }
    },
  },
);

const themeDark = computed(() => theme.global.current.value.dark);

// @@eos
</script>

<template>
  <AppBoxPageWrap>
    <VSpacer class="mt-10 d-none d-sm-inline-block" />
    <VCard class="mx-auto w-100 sm:max-w-[480px] max-sm:!pb-4" tile>
      <VCardItem>
        <VCardTitle class="pa-2">
          <AppBoxFlex center class="gap-4">
            <IconX
              icon="mdi:account-circle"
              size="1.75rem"
              class="opacity-[.33]"
            />
            <span> Prijava </span>
          </AppBoxFlex>
        </VCardTitle>
      </VCardItem>
      <VForm
        id="FORM-188dc468-14a7-52e1-a864-1202a351619d"
        @submit.prevent="form.handle"
      >
        <AppBoxBase class="pa-2 space-y-5">
          <VTextField
            placeholder="Email"
            hide-details
            variant="plain"
            name="email"
            type="email"
            center-affix
            v-model="form.field.email!.value"
          >
            <template #prepend-inner>
              <IconX
                icon="mdi:at"
                size="1.5rem"
                class="ms-2 me-4 opacity-[.33]"
              />
            </template>
          </VTextField>
          <VTextField
            placeholder="Lozinka"
            hide-details
            variant="plain"
            name="password"
            :type="togglePasswordHidden.isActive.value ? 'password' : 'text'"
            center-affix
            v-model="form.field.password!.value"
          >
            <template #append-inner>
              <VBtn
                @click="togglePasswordHidden"
                icon
                variant="plain"
                rounded="circle"
              >
                <IconX
                  :icon="
                    togglePasswordHidden.isActive.value
                      ? 'mdi:eye'
                      : 'mdi:eye-off'
                  "
                  size="1.5rem"
                  class="opacity-[.5]"
                />
              </VBtn>
            </template>
            <template #prepend-inner>
              <IconX
                icon="mdi:key"
                size="1.5rem"
                class="ms-2 me-4 opacity-[.33]"
              />
            </template>
          </VTextField>
        </AppBoxBase>
        <VCardActions class="justify-center justify-sm-end pa-5">
          <VBtn
            :color="themeDark ? 'surface-variant' : 'primary'"
            variant="elevated"
            size="large"
            :disabled="!form.valid.value"
            type="submit"
            class="ps-3 pe-5"
            rounded="md"
          >
            <template #prepend>
              <IconX
                icon="mdi:lock-open"
                size="1.33rem"
                class="opacity-[.22]"
              />
            </template>
            <span>OK</span>
          </VBtn>
        </VCardActions>
      </VForm>
    </VCard>
    <VSnackbar
      location="top"
      rounded="pill"
      color="error"
      v-model="toggleSnackbarOnAuthError.isActive.value"
    >
      <template #actions>
        <VBtn
          color="on-error"
          density="comfortable"
          rounded="circle"
          @click="toggleSnackbarOnAuthError.off"
          icon
          class="text-v-on-error"
        >
          <IconX icon="$close" />
        </VBtn>
      </template>
      <template #text>
        <AppBoxFlex class="gap-3 items-center">
          <IconX icon="$warning" size="1.5rem" class="!opacity-[.5]" />
          <span class="text-body-1">Pokušajte ponovo.</span>
        </AppBoxFlex>
      </template>
    </VSnackbar>
  </AppBoxPageWrap>
</template>

<style lang="scss">
#FORM-188dc468-14a7-52e1-a864-1202a351619d .v-field__append-inner {
  padding-top: 0;
}
</style>
