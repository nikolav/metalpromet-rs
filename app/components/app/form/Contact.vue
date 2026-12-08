<script setup lang="ts">
import { useDisplay } from "vuetify";
import { z } from "zod";

import { useDocs } from "~/composables/docs/use-docs";
import { useForm } from "~/composables/forms/use-form";
import { useToggleFlag } from "~/composables/utils/use-toggle-flag";

defineEmits<{
  close: [];
}>();

const { $$ } = useNuxtApp();
const d = useDisplay();
const ddInquiries = useDocs("inquiries");

const compact = (data: any) =>
  $$.transform(
    data,
    (res, value, field) => {
      if ($$.isPresent(value)) {
        res[field] = value;
      }
      return res;
    },
    <any>{},
  );

const toggleSnackbar = useToggleFlag();
const form = useForm(
  "FORM:602904dc-da98-532f-866b-e1b37290c5ea",
  {
    name: z.string().nonempty(),
    body: z.string().nonempty(),
    email: z.nullish(z.email()),
    phone: z.nullish(z.string()),
  },
  {
    onSubmit: async (data) => {
      const dd = compact(data);
      $$.onDebug({ "form:data": dd });
      try {
        if ($$.isEmpty(dd)) throw "data:empty";
        await ddInquiries.commit(dd);
      } catch (error) {
        $$.onDebug({ "form:submit:error": error });
      } finally {
        if (!ddInquiries.ps.success.value) return;
        toggleSnackbar.on();
        form.clear();
      }
    },
  },
);

// @@eos
</script>

<template>
  <AppSheetSectionRoot
    class="component--AppFormContact"
    title="Kontakt"
    subtitle="Pošaljite upit"
    tile
    :props-item="{ class: 'pt-4 pb-5' }"
    :props-title="{ class: 'text-h4' }"
  >
    <template #icon>
      <IconX icon="mdi:feather" size="2.5rem" class="opacity-[.2]" />
    </template>
    <template #default>
      <VSnackbar
        v-model="toggleSnackbar.isActive.value"
        location="top"
        color="success"
        :timeout="8901"
        rounded="pill"
        :content-props="{
          class: 'px-2',
        }"
      >
        <AppBoxFlex center class="gap-4">
          <IconX icon="$complete" size="2rem" />
          <AppBoxBase
            class="text-body-2 max-w-[44ch] text-center font-app-base"
          >
            <p class="text-body-1">
              <strong>Vaša poruka je uspešno poslata.</strong>
            </p>
            <p>Očekujte odgovor od našeg tima uskoro.</p>
            <p>Hvala.</p>
          </AppBoxBase>
        </AppBoxFlex>
        <template #actions>
          <VBtn
            rounded="pill"
            size="large"
            variant="tonal"
            class="px-5"
            color="on-success"
            @click="toggleSnackbar.off"
          >
            ok
          </VBtn>
        </template>
      </VSnackbar>

      <AppBoxContainerCentered fluid>
        <VCardItem class="*pa-0">
          <template #prepend>
            <AppBtnPager
              @click="$emit('close')"
              prev
              variant="text"
              :props-icon="{
                size: '2rem',
              }"
            />
          </template>
          <template #append v-if="!d.mobile.value">
            <AppBtnClose @click="$emit('close')" variant="text" />
          </template>
        </VCardItem>

        <VAlert
          type="info"
          tile
          :prominent="!d.mobile.value"
          color="surface-variant"
        >
          <template #text>
            <p class="indent-4">
              Pošaljite nam upit i saznajte kako Metal-Promet može unaprediti
              vaš projekat. Specijalizovani smo za izradu industrijskih jedinica
              i opreme po meri i vašim tehničkim zahtevima, uz kompletnu ponudu
              ograda, kapija, nadstrešnica, stepeništa i uslužnog
              plastificiranja metala.
            </p>
          </template>
        </VAlert>

        <VForm
          id="FORM-00a06a3c-c117-5fb7-8503-c6c7f75cc38f"
          class="app-container-reset pa-0 ma-0"
          @submit.prevent="form.handle"
        >
          <VContainer fluid class="pa-0 ma-0">
            <VRow no-gutters>
              <VCol sm="4"
                ><VTextField
                  placeholder="* Ime / Firma"
                  type="text"
                  variant="solo-filled"
                  single-line
                  clearable
                  tile
                  flat
                  hide-details
                  center-affix
                  v-model="form.field.name!.value"
                >
                  <template #prepend-inner>
                    <IconX
                      icon="mdi:account"
                      size="1.5rem"
                      class="opacity-20"
                    />
                  </template> </VTextField
              ></VCol>
              <VCol sm="4"
                ><VTextField
                  placeholder="Telefon"
                  type="phone"
                  variant="solo-filled"
                  single-line
                  clearable
                  tile
                  flat
                  hide-details
                  center-affix
                  v-model="form.field.phone!.value"
                >
                  <template #prepend-inner>
                    <IconX icon="mdi:phone" size="1.5rem" class="opacity-20" />
                  </template> </VTextField
              ></VCol>
              <VCol sm="4"
                ><VTextField
                  placeholder="Email"
                  type="email"
                  variant="solo-filled"
                  single-line
                  clearable
                  tile
                  flat
                  hide-details
                  center-affix
                  v-model="form.field.email!.value"
                >
                  <template #prepend-inner>
                    <IconX icon="mdi:at" size="1.5rem" class="opacity-20" />
                  </template> </VTextField
              ></VCol>
            </VRow>
          </VContainer>

          <VTextarea
            auto-grow
            clearable
            tile
            flat
            hide-details
            variant="solo-filled"
            placeholder="* Upit..."
            v-model="form.field.body!.value"
          >
            <template #prepend-inner>
              <IconX icon="$edit" size="1.5rem" class="opacity-20" />
            </template>
          </VTextarea>

          <VCardActions
            class="pa-8"
            :class="{
              'justify-center !gap-16': !d.mobile.value,
              'flex-col items-center !gap-5 pb-12': d.mobile.value,
            }"
          >
            <VBtn
              variant="plain"
              type="button"
              @click="form.clear"
              :class="{ 'order-last': d.mobile.value }"
            >
              <template #prepend>
                <IconX icon="$close" size="1.22rem" />
              </template>
              Poništi
            </VBtn>
            <VBtn
              class="px-5"
              size="x-large"
              variant="elevated"
              type="submit"
              :disabled="!form.valid.value"
            >
              <template #prepend>
                <IconX
                  icon="mdi:send"
                  size="1.5rem"
                  class="-rotate-45 -translate-y-[2px]"
                />
              </template>
              Pošalji
            </VBtn>
          </VCardActions>
        </VForm>
      </AppBoxContainerCentered>
    </template>
  </AppSheetSectionRoot>
</template>
<style lang="scss">
#FORM-00a06a3c-c117-5fb7-8503-c6c7f75cc38f .v-field__input {
  padding-inline-start: 1.22rem;
}
</style>
