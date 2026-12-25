<!--
Copyright (c) 2023-present Amidaware Inc.
This file is subject to the EE License Agreement.
For details, see: https://license.tacticalrmm.com/ee
-->

<template>
  <q-dialog ref="dialogRef" @hide="onDialogHide">
    <q-card style="width: 400px">
      <q-bar>{{ $t("{0} {1} Report", [download ? "Download" : "Run", capitalize(type)]) }}<q-space />
        <q-btn v-close-popup dense flat icon="close">
          <q-tooltip class="bg-white text-primary">{{ $t("Close") }}</q-tooltip>
        </q-btn>
      </q-bar>

      <q-card-section v-if="reportTemplates.length === 0">{{ $t("There are no report templates that depend on {0}. You must select a dependency in the Report Template of type {1} using the dependencies dropdown.", [capitalize(type), type]) }}</q-card-section>
      <div v-else>
        <q-card-section>
          <tactical-dropdown
            v-model="reportTemplate"
            :options="reportTemplateOptions"
            :label="$t('Report Template')"
            outlined
            mapOptions
            filterable
          />
        </q-card-section>

        <q-card-section>
          <q-option-group
            v-model="reportFormat"
            :options="reportFormatOptions"
            inline
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn v-close-popup dense flat :label="$t('Cancel')" />
          <q-btn
            :loading="isLoading"
            :disable="!reportTemplate"
            dense
            flat
            :label="$t('Run Report')"
            color="primary"
            @click="submit"
          />
        </q-card-actions>
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
// composition imports
import { ref, computed, onBeforeMount } from "vue";
import { useDialogPluginComponent } from "quasar";
import { capitalize } from "@/utils/format";
import { useSharedReportTemplates } from "../api/reporting";
import { notifyError } from "@/utils/notify";

// ui imports
import TacticalDropdown from "@/components/ui/TacticalDropdown.vue";

// types
import { type ReportFormat } from "../types/reporting";
import { t } from "@/i18n";

// emits
defineEmits([...useDialogPluginComponent.emits]);

// props
const props = defineProps<{
  id: string | number;
  type: "client" | "site" | "agent";
  download: boolean;
}>();

// quasar dialog setup
const { dialogRef, onDialogHide, onDialogOK } = useDialogPluginComponent();

const {
  reportTemplates,
  isLoading,
  getReportTemplates,
  openReport,
  downloadReport,
} = useSharedReportTemplates;

// run report logic
const reportTemplate = ref<number | null>(null);
const reportFormat = ref<ReportFormat>("pdf");

const reportTemplateOptions = computed(() =>
  reportTemplates.value.map((template) => ({
    label: template.name,
    value: template.id,
  })),
);

const selectedTemplate = computed(() => {
  return reportTemplates.value.find(
    (template) => template.id === reportTemplate.value,
  );
});

const reportFormatOptions = computed(() => {
  if (selectedTemplate.value) {
    if (selectedTemplate.value.type !== "plaintext")
      return [
        { label: "PDF", value: "pdf" },
        { label: "HTML", value: "html" },
      ];
    else
      return [
        { label: "PDF", value: "pdf" },
        { label: t("Text"), value: "plaintext" },
      ];
  } else return [];
});

async function submit() {
  if (reportTemplate.value === null) {
    notifyError(t("Report Template is required."));
    return;
  }

  if (selectedTemplate.value && selectedTemplate.value.depends_on) {
    if (!props.download)
      openReport(
        reportTemplate.value,
        reportFormat.value,
        selectedTemplate.value.depends_on,
        {
          [props.type]: props.id,
        },
      );
    else
      downloadReport(selectedTemplate.value, reportFormat.value, {
        [props.type]: props.id,
      });
  }

  onDialogOK();
}

onBeforeMount(() => getReportTemplates([props.type]));
</script>
