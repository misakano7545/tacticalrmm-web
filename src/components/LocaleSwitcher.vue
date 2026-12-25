<template>
  <q-btn-dropdown flat dense no-caps icon="translate" :label="current">
    <q-list>
      <q-item
        v-for="l in LOCALES"
        :key="l.value"
        clickable
        v-ripple
        v-close-popup
        @click="setLocale(l.value)"
      >
        <q-item-section>
          <q-item-label :class="{ 'text-weight-bold': l.value === locale }">
            {{ l.label }}
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-list>
  </q-btn-dropdown>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { LOCALES, setLocale } from "@/i18n";

const { locale } = useI18n();

const current = computed(
  () => LOCALES.find((l) => l.value === locale.value)?.label ?? locale.value,
);
</script>
