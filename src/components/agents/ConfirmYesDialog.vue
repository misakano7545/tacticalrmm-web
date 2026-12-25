<template>
  <q-dialog ref="dialogRef" @hide="onDialogHide" persistent>
    <q-card class="q-dialog-plugin" style="min-width: 25vw; max-width: 70vw">
      <q-card-section class="text-h6">{{ title }}</q-card-section>

      <q-card-section>{{ $t("Please type") }}<span class="text-negative text-h5">{{ $t("yes") }}</span>{{ $t("in the box below to confirm {0} of", [actionVerb]) }}<span class="text-negative text-h5">{{ hostname }}</span
        >.
      </q-card-section>

      <q-card-section>
        <q-input
          v-model="model"
          autofocus
          :label="$t('Type yes to confirm')"
          :rules="[(val) => (val || '').toLowerCase() === 'yes']"
        />
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat :label="$t('Cancel')" @click="onDialogCancel" />
        <q-btn
          :color="okColor"
          :label="okLabel"
          :disable="(model || '').toLowerCase() !== 'yes'"
          @click="onDialogOK()"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref } from "vue";
import { useDialogPluginComponent } from "quasar";
import { t } from "@/i18n";

defineProps({
  hostname: { type: String, required: true },
  actionVerb: { type: String, required: true },
  title: { type: String, default: t("Confirm action") },
  okLabel: { type: String, default: "Confirm" },
  okColor: { type: String, default: "negative" },
});

defineEmits([...useDialogPluginComponent.emits]);

const model = ref("");

const { dialogRef, onDialogHide, onDialogOK, onDialogCancel } =
  useDialogPluginComponent();
</script>
